let value = 0;

export function get() {
  return value;
}

export function increment(by = 1) {
  if (!Number.isFinite(by)) throw new TypeError("by must be finite");
  value += by;
  return value;
}

export function reset() {
  value = 0;
}
