export const UNITS_STORAGE_KEY = "units";

// Runs in <head> before first paint, so amounts never flash in the wrong units
export const UNITS_SCRIPT = `try{if(localStorage.getItem("${UNITS_STORAGE_KEY}")==="us")document.documentElement.dataset.units="us"}catch(e){}`;
