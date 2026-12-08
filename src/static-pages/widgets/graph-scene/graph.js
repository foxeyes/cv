/**
 * @typedef {Object} Edge
 * @property {Number} from
 * @property {Number} to
 * @property {Number} fade 0..1, grows after the edge is created
 */

/**
 * @typedef {Object} Graph
 * @property {Float32Array<ArrayBuffer>} positions xyz per node, inside the unit sphere
 * @property {Float32Array<ArrayBuffer>} sizes point size per node, in CSS pixels
 * @property {Edge[]} edges
 */

let neighbors = 2;
let hubEvery = 9;
let hubExtraLinks = 3;

/**
 * Seeded generator, so the graph starts with the same shape on every visit.
 * @param {Number} seed
 * @returns {() => Number}
 */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Places a node at a random point of a spherical shell.
 * @param {Float32Array} positions
 * @param {Number} index
 * @param {() => Number} random
 */
export function placeNode(positions, index, random) {
  let z = random() * 2 - 1;
  let angle = random() * Math.PI * 2;
  let radius = 0.55 + random() * 0.45;
  let ring = Math.sqrt(1 - z * z) * radius;
  positions[index * 3] = Math.cos(angle) * ring;
  positions[index * 3 + 1] = z * radius;
  positions[index * 3 + 2] = Math.sin(angle) * ring;
}

/**
 * Hubs are larger and link to more neighbors.
 * @param {Number} index
 * @returns {Number}
 */
export function linkCount(index) {
  return index % hubEvery ? neighbors : neighbors + hubExtraLinks;
}

/**
 * @param {Float32Array} positions
 * @param {Number} a
 * @param {Number} b
 * @returns {Number}
 */
function distance(positions, a, b) {
  let dx = positions[a * 3] - positions[b * 3];
  let dy = positions[a * 3 + 1] - positions[b * 3 + 1];
  let dz = positions[a * 3 + 2] - positions[b * 3 + 2];
  return dx * dx + dy * dy + dz * dz;
}

/**
 * @param {Float32Array} positions
 * @param {Number} index
 * @param {Number} count
 * @param {(other: Number) => Boolean} accept
 * @returns {Number[]}
 */
export function nearestNodes(positions, index, count, accept) {
  let candidates = [];
  for (let other = 0; other < positions.length / 3; other++) {
    if (other !== index && accept(other)) {
      candidates.push(other);
    }
  }
  return candidates
    .sort((a, b) => distance(positions, index, a) - distance(positions, index, b))
    .slice(0, count);
}

/**
 * Nodes fill a spherical shell; each node links to its nearest neighbors.
 * @param {Object} [options]
 * @param {Number} [options.nodeCount]
 * @param {Number} [options.seed]
 * @returns {Graph}
 */
export function createGraph({
  nodeCount = 80,
  seed = 1984,
} = {}) {
  let random = seededRandom(seed);
  let positions = new Float32Array(nodeCount * 3);
  let sizes = new Float32Array(nodeCount);
  for (let index = 0; index < nodeCount; index++) {
    placeNode(positions, index, random);
    sizes[index] = linkCount(index) > neighbors ? 8 : 3 + random() * 2;
  }

  /** @type {Set<String>} */
  let links = new Set();
  for (let index = 0; index < nodeCount; index++) {
    for (let other of nearestNodes(positions, index, linkCount(index), () => true)) {
      links.add(index < other ? `${index}:${other}` : `${other}:${index}`);
    }
  }

  let edges = [...links].map((link) => {
    let [from, to] = link.split(':').map(Number);
    return {
      from,
      to,
      fade: 1,
    };
  });
  return {
    positions,
    sizes,
    edges,
  };
}
