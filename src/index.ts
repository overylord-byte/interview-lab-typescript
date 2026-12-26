export function status(): string {
  return 'TypeScript sandbox ready';
}

if (import.meta.main) {
  console.log(status());
}
