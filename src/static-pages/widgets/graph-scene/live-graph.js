import { placeNode, linkCount, nearestNodes } from './graph.js';

let fadeSpeed = 0.0014;
let toggleInterval = 900;
let minVisibleShare = 0.8;
// x, y, z and visibility per edge vertex
let edgeVertexSize = 4;

/**
 * A graph whose nodes fade out and come back elsewhere with new edges.
 * An edge is as visible as the weaker of its nodes, and new edges fade in.
 */
export class LiveGraph {
  /** @type {Float32Array<ArrayBuffer>} */
  positions;
  /** @type {Float32Array<ArrayBuffer>} */
  sizes;
  /** @type {Float32Array<ArrayBuffer>} 0..1 per node */
  visibility;
  /** @type {import('./graph.js').Edge[]} */
  edges;
  /** @type {Float32Array<ArrayBuffer>} */
  edgeVertices = new Float32Array(0);
  /** @type {Uint8Array} 1 when the node is shown or fading in */
  #targets;
  /** @type {() => Number} */
  #random;
  #sinceToggle = 0;

  /**
   * @param {import('./graph.js').Graph} graph
   * @param {() => Number} random
   */
  constructor(graph, random) {
    this.positions = graph.positions;
    this.sizes = graph.sizes;
    this.edges = graph.edges;
    this.visibility = new Float32Array(this.sizes.length).fill(1);
    this.#targets = new Uint8Array(this.sizes.length).fill(1);
    this.#random = random;
  }

  /**
   * @param {Number} elapsed
   */
  update(elapsed) {
    this.#sinceToggle += elapsed;
    if (this.#sinceToggle >= toggleInterval) {
      this.#sinceToggle = 0;
      this.#toggleRandomNode();
    }
    let step = elapsed * fadeSpeed;
    this.visibility.forEach((value, index) => {
      if (this.#targets[index]) {
        this.visibility[index] = Math.min(1, value + step);
      } else if (value > 0) {
        this.visibility[index] = Math.max(0, value - step);
        if (!this.visibility[index]) {
          this.#respawn(index);
        }
      }
    });
    for (let edge of this.edges) {
      edge.fade = Math.min(1, edge.fade + step);
    }
  }

  /**
   * @param {Number} index
   * @returns {Boolean}
   */
  isShown(index) {
    return this.#targets[index] === 1 && this.visibility[index] === 1;
  }

  /**
   * @param {import('./graph.js').Edge} edge
   * @returns {Boolean}
   */
  isEdgeShown(edge) {
    return edge.fade === 1 && this.isShown(edge.from) && this.isShown(edge.to);
  }

  /**
   * Fills `edgeVertices` for line drawing.
   * @returns {Number} vertex count
   */
  writeEdgeVertices() {
    let length = this.edges.length * 2 * edgeVertexSize;
    if (this.edgeVertices.length < length) {
      this.edgeVertices = new Float32Array(length * 2);
    }
    this.edges.forEach((edge, index) => {
      let visibility = Math.min(this.visibility[edge.from], this.visibility[edge.to], edge.fade);
      [
        edge.from,
        edge.to,
      ].forEach((node, end) => {
        let offset = (index * 2 + end) * edgeVertexSize;
        this.edgeVertices[offset] = this.positions[node * 3];
        this.edgeVertices[offset + 1] = this.positions[node * 3 + 1];
        this.edgeVertices[offset + 2] = this.positions[node * 3 + 2];
        this.edgeVertices[offset + 3] = visibility;
      });
    });
    return this.edges.length * 2;
  }

  #toggleRandomNode() {
    let count = this.#targets.length;
    let index = Math.floor(this.#random() * count);
    if (!this.#targets[index]) {
      this.#targets[index] = 1;
      return;
    }
    let visibleCount = this.#targets.reduce((sum, target) => sum + target, 0);
    if (visibleCount - 1 >= count * minVisibleShare) {
      this.#targets[index] = 0;
    }
  }

  /**
   * A hidden node drops its edges and returns to a new place, linked to its nearest shown nodes.
   * Former neighbors left without edges get a new one.
   * @param {Number} index
   */
  #respawn(index) {
    let touches = (/** @type {import('./graph.js').Edge} */ edge) => edge.from === index || edge.to === index;
    let formerNeighbors = this.edges.filter(touches).map((edge) => (edge.from === index ? edge.to : edge.from));
    this.edges = this.edges.filter((edge) => !touches(edge));
    placeNode(this.positions, index, this.#random);
    this.#link(index);
    for (let neighbor of formerNeighbors) {
      if (!this.edges.some((edge) => edge.from === neighbor || edge.to === neighbor)) {
        this.#link(neighbor);
      }
    }
  }

  /**
   * @param {Number} index
   */
  #link(index) {
    let linked = (/** @type {Number} */ other) => this.edges.some((edge) => {
      return (edge.from === index && edge.to === other) || (edge.from === other && edge.to === index);
    });
    let accept = (/** @type {Number} */ other) => this.#targets[other] === 1 && !linked(other);
    for (let other of nearestNodes(this.positions, index, linkCount(index), accept)) {
      this.edges.push({
        from: index,
        to: other,
        fade: 0,
      });
    }
  }
}
