/** How long the copy button shows its "copied" label. */
export const COPIED_MS = 1800;

/**
 * Copies `text` on demand. `onCopied` receives true once the text is on the clipboard, then false after COPIED_MS.
 * When the clipboard is unavailable or refuses the write, nothing is reported and nothing throws.
 */
export function createEmailCopier(text: string, onCopied: (copied: boolean) => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return {
    async copy() {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return;
      }
      onCopied(true);
      clearTimeout(timer);
      timer = setTimeout(() => onCopied(false), COPIED_MS);
    },
    dispose() {
      clearTimeout(timer);
    },
  };
}
