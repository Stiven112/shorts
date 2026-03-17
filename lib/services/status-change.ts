export function hasStatusChanged(previousCode: string | null, previousText: string | null, nextCode: string, nextText: string) {
  return previousCode !== nextCode || previousText !== nextText;
}
