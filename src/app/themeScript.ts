/**
 * Inline, render-blocking script placed in <head> of every root layout. It sets
 * <html data-theme> before first paint so the static export never flashes the wrong theme.
 * A stored choice ("light" | "dark") wins; otherwise the OS prefers-color-scheme is followed.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;
