export const THEME_STORAGE_KEY = "theme";

// Runs in <head> before first paint, so the page never flashes the wrong theme
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var c=document.documentElement.classList;c.remove("light","dark");c.add(d?"dark":"light")}catch(e){}})()`;
