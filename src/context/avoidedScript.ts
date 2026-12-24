export const AVOIDED_STORAGE_KEY = "avoided-ingredients";

// Runs in <head> before first paint, so CSS can hold back a prerendered list
// until the recipes the reader avoids are gone from it
export const AVOIDED_SCRIPT = `try{let a=localStorage.getItem("${AVOIDED_STORAGE_KEY}");if(Object.keys(JSON.parse(a)).length)document.documentElement.dataset.avoided=a}catch(e){}`;
