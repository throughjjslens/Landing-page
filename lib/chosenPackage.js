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

// Lets the "What are we celebrating?" cards open the matching packages.
export const chooseKind = (kind) =>
  window.dispatchEvent(new CustomEvent("choose-kind", { detail: kind }));

export function onChooseKind(listener) {
  const handle = (event) => listener(event.detail);
  window.addEventListener("choose-kind", handle);
  return () => window.removeEventListener("choose-kind", handle);
}
