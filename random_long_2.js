// random_long_2.js
// Another long JS file containing assorted algorithms, data structures,
// generator patterns, and miscellaneous helpers.

// Section: Functional iterators and generators
function* idGen(start = 0) {
  let i = start;
  while (true) yield i++;
}

function* take(gen, n) {
  for (let i = 0; i < n; i++) {
    const x = gen.next();
    if (x.done) return;
    yield x.value;
  }
}

// Lazy map over iterator
function* mapIt(it, fn) {
  for (const v of it) yield fn(v);
}

// Section: Simple graph representation and BFS/DFS
class Graph {
  constructor(directed = false) {
    this.adj = new Map();
    this.directed = directed;
  }
  addNode(k) {
    if (!this.adj.has(k)) this.adj.set(k, new Set());
  }
  addEdge(a, b) {
    this.addNode(a);
    this.addNode(b);
    this.adj.get(a).add(b);
    if (!this.directed) this.adj.get(b).add(a);
  }
  neighbors(k) {
    return Array.from(this.adj.get(k) || []);
  }
  bfs(start) {
    const q = [start];
    const seen = new Set([start]);
    const out = [];
    while (q.length) {
      const n = q.shift();
      out.push(n);
      for (const nb of this.neighbors(n)) {
        if (!seen.has(nb)) {
          seen.add(nb);
          q.push(nb);
        }
      }
    }
    return out;
  }
  dfs(start) {
    const seen = new Set();
    const out = [];
    (function visit(n, self) {
      if (seen.has(n)) return;
      seen.add(n);
      out.push(n);
      for (const nb of self.neighbors(n)) visit(nb, self);
    })(start, this);
    return out;
  }
}

// Section: Tree utilities
class TreeNode {
  constructor(val, children = []) {
    this.val = val;
    this.children = children;
  }
}

function traversePreOrder(root, fn) {
  fn(root);
  for (const c of root.children) traversePreOrder(c, fn);
}

function traversePostOrder(root, fn) {
  for (const c of root.children) traversePostOrder(c, fn);
  fn(root);
}

// Section: Sorting implementations (varied)
function bubbleSort(a) {
  const arr = a.slice();
  const n = arr.length;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n - i - 1; j++) if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
  return arr;
}

function quickSort(a) {
  if (a.length <= 1) return a.slice();
  const pivot = a[Math.floor(a.length / 2)];
  const left = a.filter((x) => x < pivot);
  const equal = a.filter((x) => x === pivot);
  const right = a.filter((x) => x > pivot);
  return quickSort(left).concat(equal, quickSort(right));
}

function insertionSort(a) {
  const arr = a.slice();
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}

// Section: Searching (binary)
function binarySearch(arr, target) {
  let lo = 0,
    hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// Section: Numeric approximations and root finding
function newtonRaphson(f, df, x0, iterations = 20) {
  let x = x0;
  for (let i = 0; i < iterations; i++) {
    const fx = f(x);
    const dfx = df(x);
    if (dfx === 0) break;
    x -= fx / dfx;
  }
  return x;
}

// Section: Simple regex helpers
function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchAll(re, s) {
  const out = [];
  let m;
  const r = new RegExp(re.source, re.flags + (re.flags.indexOf('g') === -1 ? 'g' : ''));
  while ((m = r.exec(s)) !== null) out.push(m);
  return out;
}

// Section: Small benchmark harness
function microbench(fn, runs = 1000) {
  const t0 = Date.now();
  for (let i = 0; i < runs; i++) fn();
  const t1 = Date.now();
  return t1 - t0;
}

// Section: Randomized test generator - create arrays of random ints
function randomArray(len = 100, min = 0, max = 1000) {
  return Array.from({ length: len }, () => randInt(min, max));
}

// Use randInt from other file if available; otherwise define fallback
function randInt(min = 0, max = 1000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Section: Complex object generator
function randomPerson(id = null) {
  const names = ['Alex', 'Sam', 'Jordan', 'Taylor', 'Riley', 'Casey', 'Morgan', 'Charlie'];
  return {
    id: id ?? `p-${randInt(1, 999999)}`,
    name: randChoice(names),
    age: randInt(18, 90),
    meta: { createdAt: Date.now(), flags: { active: Math.random() > 0.2 } },
  };
}

function randChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Section: String utilities
function toKebab(s) {
  return s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// Section: Small HTTP mock client (fetch-like)
async function tinyFetch(url, opts = {}) {
  // This is a deterministic mock that returns JSON shaped data.
  await sleep(5);
  return {
    ok: true,
    status: 200,
    json: async () => ({ url, opts, data: { message: 'mock' } }),
    text: async () => JSON.stringify({ url, opts }),
  };
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

// Section: Concurrency patterns - promise pool
async function promisePool(tasks, poolSize = 4) {
  const results = [];
  const running = [];
  for (const t of tasks) {
    const p = Promise.resolve().then(() => t());
    results.push(p);
    running.push(p);
    p.finally(() => {
      const idx = running.indexOf(p);
      if (idx >= 0) running.splice(idx, 1);
    });
    if (running.length >= poolSize) await Promise.race(running);
  }
  return Promise.all(results);
}

// Section: More filler utilities to increase file size
function repeatString(str, times) {
  let s = '';
  for (let i = 0; i < times; i++) s += str;
  return s;
}

// Build a large block of unused functions to make file longer
const __LONG_HELPER_BLOCK__ = (function () {
  function helper(i) {
    return function () {
      return i * i;
    };
  }
  const out = [];
  for (let i = 0; i < 250; i++) out.push(helper(i));
  return out;
})();

// Section: Export
const exported2 = {
  idGen,
  take,
  mapIt,
  Graph,
  TreeNode,
  traversePreOrder,
  traversePostOrder,
  bubbleSort,
  quickSort,
  insertionSort,
  binarySearch,
  newtonRaphson,
  escapeRegex,
  matchAll,
  microbench,
  randomArray,
  randomPerson,
  toKebab,
  capitalize,
  tinyFetch,
  promisePool,
  repeatString,
};

if (typeof module !== 'undefined' && module.exports) module.exports = exported2;
export default exported2;

console.log('random_long_2 loaded');
