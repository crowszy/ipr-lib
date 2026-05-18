export type ClassValue = string | number | bigint | boolean | null | undefined;

export function classNames(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
