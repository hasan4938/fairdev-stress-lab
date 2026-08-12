const buf = new SharedArrayBuffer(4);
const view = new Int32Array(buf);

export function get() {
  return Atomics.load(view, 0);
}

export function increment(by = 1) {
  if (!Number.isInteger(by)) throw new TypeError("by must be an integer");
  return Atomics.add(view, 0, by);
}

export function compareAndSwap(expected, next) {
  return Atomics.compareExchange(view, 0, expected, next) === expected;
}

export function reset() {
  Atomics.store(view, 0, 0);
}

export function sharedBuffer() {
  return buf;
}
