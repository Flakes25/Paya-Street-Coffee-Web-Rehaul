// Shared colour palette for illustrations and avatars.
export const artTones = {
  espresso: { background: "#efe3d6", foreground: "#6b4226" },
  matcha: { background: "#e3efe0", foreground: "#4f7a3a" },
  cream: { background: "#f6efe2", foreground: "#c9a26b" },
  strawberry: { background: "#f8e3e6", foreground: "#d1637a" },
  green: { background: "#dcebe3", foreground: "#2e6b4f" },
  night: { background: "#e2e4ee", foreground: "#44507a" },
};

export function getArtTone(toneName) {
  return artTones[toneName] ?? artTones.green;
}