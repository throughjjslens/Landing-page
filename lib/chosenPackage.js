// Carries the package someone picked down to the booking form.
let chosen = null;
const listeners = new Set();

export function setChosenPackage(next) {
  chosen = next;
  listeners.forEach((listener) => listener());
}

export const getChosenPackage = () => chosen;

export function subscribeChosenPackage(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
