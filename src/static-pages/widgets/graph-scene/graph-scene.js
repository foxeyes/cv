import { createGraph, seededRandom } from './graph.js';
import { createRenderer } from './renderer.js';
import { LiveGraph } from './live-graph.js';

let turnSpeed = 0.00012;
let tiltBase = 0.38;
let tiltSwing = 0.12;
let signalCount = 8;
let signalSpeed = 0.0004;
let maxPixelRatio = 2;
// Pointer parallax: radians at the edge of the widget, and the easing time constant in ms.
let pointerTurn = 0.45;
let pointerTilt = 0.3;
let pointerEasing = 260;
let signalPickAttempts = 12;
let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Computed colors arrive as `rgb(r, g, b)` or `color(srgb r g b)`.
 * @param {String} value
 * @returns {[Number, Number, Number]}
 */
function parseColor(value) {
  let [r, g, b] = (value.match(/[\d.]+/g) ?? []).map(Number);
  let divisor = value.startsWith('color(') ? 1 : 255;
  return [
    (r ?? 0) / divisor,
    (g ?? 0) / divisor,
    (b ?? 0) / divisor,
  ];
}

/**
 * @param {Number} value
 * @param {Number} limit
 * @returns {Number}
 */
function clamp(value, limit) {
  return Math.max(-limit, Math.min(limit, value));
}

/**
 * Decorative rotating 3D graph drawn with WebGL in the current text color.
 * It leans toward the pointer and highlights nodes near it; nodes fade out and back in over time.
 * It pauses off screen and in hidden tabs, and stays still for reduced motion.
 */
export class GraphScene extends HTMLElement {
  #random = seededRandom(7);
  #graph = new LiveGraph(createGraph(), this.#random);
  /** Signals travel between two nodes; they follow node pairs because edges change over time. */
  #signals = Array.from({
    length: signalCount,
  }, () => ({
    from: 0,
    to: 0,
    progress: 0,
  }));
  #signalPositions = new Float32Array(signalCount * 3);
  /** @type {{ x: Number, y: Number } | null} client coordinates, null when the pointer is outside the page */
  #pointerClient = null;
  #pointer = {
    x: 0,
    y: 0,
    presence: 0,
  };
  /** @type {HTMLCanvasElement} */
  #canvas;
  /** @type {ReturnType<typeof createRenderer>} */
  #renderer = null;
  #frame = 0;
  #lastTime = 0;
  #visible = false;
  /** @type {ResizeObserver} */
  #resizeObserver;
  /** @type {IntersectionObserver} */
  #intersectionObserver;

  connectedCallback() {
    this.setAttribute('aria-hidden', 'true');
    this.#canvas = document.createElement('canvas');
    this.append(this.#canvas);
    this.#canvas.addEventListener('webglcontextlost', this.#onContextLost);
    this.#canvas.addEventListener('webglcontextrestored', this.#onContextRestored);
    this.#signals.forEach((signal) => this.#restartSignal(signal));
    this.#renderer = createRenderer(this.#canvas, this.#graph, signalCount);
    if (!this.#renderer) {
      return;
    }
    this.#resizeObserver = new ResizeObserver(() => this.#resize());
    this.#resizeObserver.observe(this);
    this.#intersectionObserver = new IntersectionObserver(([entry]) => {
      this.#visible = entry.isIntersecting;
      this.#updateLoop();
    });
    this.#intersectionObserver.observe(this);
    document.addEventListener('visibilitychange', this.#updateLoop);
    reducedMotion.addEventListener('change', this.#updateLoop);
    window.addEventListener('pointermove', this.#onPointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener('pointerleave', this.#onPointerLeave);
  }

  disconnectedCallback() {
    this.#stop();
    this.#resizeObserver?.disconnect();
    this.#intersectionObserver?.disconnect();
    document.removeEventListener('visibilitychange', this.#updateLoop);
    reducedMotion.removeEventListener('change', this.#updateLoop);
    window.removeEventListener('pointermove', this.#onPointerMove);
    document.documentElement.removeEventListener('pointerleave', this.#onPointerLeave);
    this.#renderer?.dispose();
    this.#renderer = null;
    this.#canvas.remove();
  }

  #onPointerMove = (/** @type {PointerEvent} */ event) => {
    this.#pointerClient = {
      x: event.clientX,
      y: event.clientY,
    };
  };

  #onPointerLeave = () => {
    this.#pointerClient = null;
  };

  #onContextLost = (/** @type {Event} */ event) => {
    event.preventDefault();
    this.#stop();
    this.#renderer = null;
  };

  #onContextRestored = () => {
    this.#renderer = createRenderer(this.#canvas, this.#graph, signalCount);
    this.#updateLoop();
  };

  #resize() {
    let pixelRatio = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
    this.#canvas.width = Math.round(this.#canvas.clientWidth * pixelRatio);
    this.#canvas.height = Math.round(this.#canvas.clientHeight * pixelRatio);
    this.#draw(performance.now());
  }

  #updateLoop = () => {
    let shouldRun = this.#renderer && this.#visible && !document.hidden && !reducedMotion.matches;
    if (shouldRun && !this.#frame) {
      this.#lastTime = performance.now();
      this.#frame = requestAnimationFrame(this.#tick);
    } else if (!shouldRun) {
      this.#stop();
      this.#draw(performance.now());
    }
  };

  #stop() {
    cancelAnimationFrame(this.#frame);
    this.#frame = 0;
  }

  #tick = (/** @type {Number} */ time) => {
    let elapsed = time - this.#lastTime;
    this.#graph.update(elapsed);
    this.#moveSignals(elapsed);
    this.#followPointer(elapsed);
    this.#lastTime = time;
    this.#draw(time);
    this.#frame = requestAnimationFrame(this.#tick);
  };

  /**
   * @param {{ from: Number, to: Number, progress: Number }} signal
   */
  #restartSignal(signal) {
    let { edges } = this.#graph;
    let edge = edges[0];
    for (let attempt = 0; attempt < signalPickAttempts; attempt++) {
      edge = edges[Math.floor(this.#random() * edges.length)];
      if (this.#graph.isEdgeShown(edge)) {
        break;
      }
    }
    signal.from = edge.from;
    signal.to = edge.to;
    signal.progress = this.#random();
  }

  /**
   * Eases the pointer position (in the widget's clip space) and its presence toward the latest pointer event.
   * @param {Number} elapsed
   */
  #followPointer(elapsed) {
    let rect = this.#canvas.getBoundingClientRect();
    let target = this.#pointerClient && rect.width && rect.height ? {
      x: ((this.#pointerClient.x - rect.left) / rect.width) * 2 - 1,
      y: 1 - ((this.#pointerClient.y - rect.top) / rect.height) * 2,
      presence: 1,
    } : {
      x: 0,
      y: 0,
      presence: 0,
    };
    let share = 1 - Math.exp(-elapsed / pointerEasing);
    this.#pointer.x += (target.x - this.#pointer.x) * share;
    this.#pointer.y += (target.y - this.#pointer.y) * share;
    this.#pointer.presence += (target.presence - this.#pointer.presence) * share;
  }

  /**
   * @param {Number} elapsed
   */
  #moveSignals(elapsed) {
    for (let signal of this.#signals) {
      signal.progress += elapsed * signalSpeed;
      let nodesShown = this.#graph.isShown(signal.from) && this.#graph.isShown(signal.to);
      if (signal.progress >= 1 || !nodesShown) {
        this.#restartSignal(signal);
        signal.progress = 0;
      }
    }
  }

  #updateSignalPositions() {
    let { positions } = this.#graph;
    this.#signals.forEach(({ from, to, progress }, index) => {
      for (let axis = 0; axis < 3; axis++) {
        let start = positions[from * 3 + axis];
        this.#signalPositions[index * 3 + axis] = start + (positions[to * 3 + axis] - start) * progress;
      }
    });
  }

  /**
   * The angle follows the page clock, so a re-imported fragment continues the same rotation.
   * Reduced motion keeps one fixed angle for every redraw.
   * @param {Number} clock
   */
  #draw(clock) {
    if (!this.#renderer || !this.#canvas.width || !this.#canvas.height) {
      return;
    }
    let still = reducedMotion.matches;
    let time = still ? 0 : clock;
    let pointer = still ? {
      x: 0,
      y: 0,
      presence: 0,
    } : this.#pointer;
    this.#updateSignalPositions();
    this.#renderer.draw({
      turn: time * turnSpeed + clamp(pointer.x, 1.5) * pointerTurn * pointer.presence,
      tilt: tiltBase + Math.sin(time * turnSpeed * 0.6) * tiltSwing - clamp(pointer.y, 1.5) * pointerTilt * pointer.presence,
      signals: this.#signalPositions,
      pointer: [
        pointer.x,
        pointer.y,
        pointer.presence,
      ],
      color: parseColor(getComputedStyle(this).color),
    });
  }
}

customElements.define('graph-scene', GraphScene);
