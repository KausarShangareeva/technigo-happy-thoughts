// All thoughts live in this browser. No server and no account needed.
const KEY = "happy-thoughts";

const hoursAgo = (hours) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

const examples = () => [
  { id: "example-1", message: "Example: the first coffee of the morning ☕", hearts: 0, createdAt: hoursAgo(2) },
  { id: "example-2", message: "Example: my code worked on the first try!", hearts: 0, createdAt: hoursAgo(26) },
  { id: "example-3", message: "Example: a long walk with a good friend", hearts: 0, createdAt: hoursAgo(50) },
];

export function loadThoughts() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : examples();
  } catch {
    return examples();
  }
}

export function saveThoughts(thoughts) {
  try {
    localStorage.setItem(KEY, JSON.stringify(thoughts));
  } catch {
    // Storage can be blocked: the app still works until the page is closed
  }
}
