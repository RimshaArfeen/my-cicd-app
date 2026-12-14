
export function greet(name: string): string {
  const clean = name.trim();
  return clean ? `Hello, ${clean}!` : "Hello, world!";
}
