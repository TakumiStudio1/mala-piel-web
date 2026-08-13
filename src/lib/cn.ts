type ClassValue = string | number | false | null | undefined | ClassValue[];

function flatten(input: ClassValue, out: string[]) {
  if (!input && input !== 0) return;
  if (Array.isArray(input)) {
    input.forEach((item) => flatten(item, out));
    return;
  }
  out.push(String(input));
}

/** Minimal classnames joiner — no dedupe/merge logic needed at this scale. */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  inputs.forEach((input) => flatten(input, out));
  return out.join(" ");
}
