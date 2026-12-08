let vertexSource = /*glsl*/ `
attribute vec3 aPosition;
attribute float aSize;
attribute float aVisibility;
uniform mat3 uRotation;
uniform vec2 uScale;
uniform vec2 uViewport;
uniform float uPixelRatio;
uniform vec3 uPointer;
varying float vDepth;
varying float vVisibility;
varying float vNear;

const float CAMERA_DISTANCE = 3.2;
const float POINTER_RADIUS = 110.0;
const float POINTER_GROWTH = 1.1;

void main() {
  vec3 position = uRotation * aPosition;
  float perspective = CAMERA_DISTANCE / (CAMERA_DISTANCE - position.z);
  vec2 screen = position.xy * perspective * uScale;
  vec2 pointerOffset = (screen - uPointer.xy) * uViewport * 0.5;
  vNear = uPointer.z * (1.0 - smoothstep(0.0, POINTER_RADIUS * uPixelRatio, length(pointerOffset)));
  vDepth = clamp(position.z * 0.5 + 0.5, 0.0, 1.0);
  vVisibility = aVisibility;
  gl_Position = vec4(screen, 0.0, 1.0);
  gl_PointSize = aSize * perspective * uPixelRatio * aVisibility * (1.0 + vNear * POINTER_GROWTH);
}
`;

let fragmentSource = /*glsl*/ `
precision mediump float;
uniform vec3 uColor;
uniform float uAlpha;
uniform bool uRound;
varying float vDepth;
varying float vVisibility;
varying float vNear;

void main() {
  float alpha = min(1.0, uAlpha * (1.0 + vNear * 1.5)) * mix(mix(0.18, 1.0, vDepth), 1.0, vNear) * vVisibility;
  if (uRound) {
    float radius = length(gl_PointCoord - 0.5);
    if (radius > 0.5) {
      discard;
    }
    alpha *= smoothstep(0.5, 0.4, radius);
  }
  gl_FragColor = vec4(uColor * alpha, alpha);
}
`;

let edgeAlpha = 0.4;
let signalSize = 3.5;
// Over the unit sphere the projected radius peaks at ~1.06 (perspective with CAMERA_DISTANCE 3.2), so 0.9 keeps nodes inside.
let fitShare = 0.9;

/**
 * @param {WebGLRenderingContext} gl
 * @param {Number} type
 * @param {String} source
 * @returns {WebGLShader}
 */
function compile(gl, type, source) {
  let shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader compilation failed');
  }
  return shader;
}

/**
 * @param {WebGLRenderingContext} gl
 * @returns {WebGLProgram}
 */
function createProgram(gl) {
  let program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'Program linking failed');
  }
  return program;
}

/**
 * @param {WebGLRenderingContext} gl
 * @param {Number} target
 * @param {BufferSource} data
 * @param {Number} [usage]
 * @returns {WebGLBuffer}
 */
function createBuffer(gl, target, data, usage = gl.STATIC_DRAW) {
  let buffer = gl.createBuffer();
  gl.bindBuffer(target, buffer);
  gl.bufferData(target, data, usage);
  return buffer;
}

/**
 * Rotation around Y by `turn`, then a tilt around X, as a column-major mat3.
 * @param {Number} turn
 * @param {Number} tilt
 * @returns {Float32Array}
 */
function rotation(turn, tilt) {
  let cy = Math.cos(turn);
  let sy = Math.sin(turn);
  let cx = Math.cos(tilt);
  let sx = Math.sin(tilt);
  return new Float32Array([
    cy,
    sx * sy,
    -cx * sy,
    0,
    cx,
    sx,
    sy,
    -sx * cy,
    cx * cy,
  ]);
}

/**
 * @typedef {Object} Frame
 * @property {Number} turn
 * @property {Number} tilt
 * @property {Float32Array<ArrayBuffer>} signals xyz per signal
 * @property {[Number, Number, Number]} pointer clip-space x, y and 0..1 presence
 * @property {[Number, Number, Number]} color 0..1 RGB
 */

/**
 * Node positions, visibility and edges are read from the live graph on every frame.
 * @param {HTMLCanvasElement} canvas
 * @param {import('./live-graph.js').LiveGraph} graph
 * @param {Number} signalCount
 */
export function createRenderer(canvas, graph, signalCount) {
  let gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
  });
  if (!gl) {
    return null;
  }
  let program = createProgram(gl);
  let attributes = {
    position: gl.getAttribLocation(program, 'aPosition'),
    size: gl.getAttribLocation(program, 'aSize'),
    visibility: gl.getAttribLocation(program, 'aVisibility'),
  };
  let uniforms = {
    rotation: gl.getUniformLocation(program, 'uRotation'),
    scale: gl.getUniformLocation(program, 'uScale'),
    viewport: gl.getUniformLocation(program, 'uViewport'),
    pixelRatio: gl.getUniformLocation(program, 'uPixelRatio'),
    pointer: gl.getUniformLocation(program, 'uPointer'),
    color: gl.getUniformLocation(program, 'uColor'),
    alpha: gl.getUniformLocation(program, 'uAlpha'),
    round: gl.getUniformLocation(program, 'uRound'),
  };
  let nodeCount = graph.sizes.length;
  let buffers = {
    positions: createBuffer(gl, gl.ARRAY_BUFFER, graph.positions, gl.DYNAMIC_DRAW),
    sizes: createBuffer(gl, gl.ARRAY_BUFFER, graph.sizes),
    visibility: createBuffer(gl, gl.ARRAY_BUFFER, graph.visibility, gl.DYNAMIC_DRAW),
    edges: createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(0), gl.DYNAMIC_DRAW),
    signals: createBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(signalCount * 3), gl.DYNAMIC_DRAW),
  };

  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  gl.enableVertexAttribArray(attributes.position);

  /**
   * @param {Number} location
   * @param {WebGLBuffer} buffer
   * @param {Number} components
   * @param {Number} [stride] in floats, 0 for tightly packed data
   * @param {Number} [offset] in floats
   */
  function useBuffer(location, buffer, components, stride = 0, offset = 0) {
    gl.enableVertexAttribArray(location);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.vertexAttribPointer(location, components, gl.FLOAT, false, stride * 4, offset * 4);
  }

  /**
   * @param {WebGLBuffer} buffer
   * @param {Float32Array<ArrayBuffer>} data
   */
  function upload(buffer, data) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
  }

  /**
   * @param {Number} location
   * @param {Number} value
   */
  function useConstant(location, value) {
    gl.disableVertexAttribArray(location);
    gl.vertexAttrib1f(location, value);
  }

  return {
    /**
     * @param {Frame} frame
     */
    draw(frame) {
      let width = canvas.width;
      let height = canvas.height;
      let fit = Math.min(width, height) * fitShare;
      gl.viewport(0, 0, width, height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniformMatrix3fv(uniforms.rotation, false, rotation(frame.turn, frame.tilt));
      gl.uniform2f(uniforms.scale, fit / width, fit / height);
      gl.uniform2f(uniforms.viewport, width, height);
      gl.uniform1f(uniforms.pixelRatio, width / Math.max(canvas.clientWidth, 1));
      gl.uniform3fv(uniforms.pointer, frame.pointer);
      gl.uniform3fv(uniforms.color, frame.color);

      let edgeVertexCount = graph.writeEdgeVertices();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.edges);
      gl.bufferData(gl.ARRAY_BUFFER, graph.edgeVertices.subarray(0, edgeVertexCount * 4), gl.DYNAMIC_DRAW);
      useBuffer(attributes.position, buffers.edges, 3, 4, 0);
      useBuffer(attributes.visibility, buffers.edges, 1, 4, 3);
      useConstant(attributes.size, 1);
      gl.uniform1i(uniforms.round, 0);
      gl.uniform1f(uniforms.alpha, edgeAlpha);
      gl.drawArrays(gl.LINES, 0, edgeVertexCount);

      upload(buffers.positions, graph.positions);
      upload(buffers.visibility, graph.visibility);
      useBuffer(attributes.position, buffers.positions, 3);
      useBuffer(attributes.visibility, buffers.visibility, 1);
      useBuffer(attributes.size, buffers.sizes, 1);
      gl.uniform1i(uniforms.round, 1);
      gl.uniform1f(uniforms.alpha, 1);
      gl.drawArrays(gl.POINTS, 0, nodeCount);

      useConstant(attributes.size, signalSize);
      useConstant(attributes.visibility, 1);
      upload(buffers.signals, frame.signals);
      useBuffer(attributes.position, buffers.signals, 3);
      gl.drawArrays(gl.POINTS, 0, signalCount);
    },

    dispose() {
      Object.values(buffers).forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
    },
  };
}
