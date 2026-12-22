// Gibt alle Texte aus, die eine Erklärseite vorliest (JSON-Liste). Braucht Node + Playwright.
// Aufruf: node werkzeug/ton_texte.js winkelsumme > texte.json
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.goto('file://'+path.resolve(__dirname,'../index.html')+'?t='+process.argv[2]);
await p.waitForFunction(()=>window.ERK&&document.getElementById('dauer').textContent);
console.log(JSON.stringify(await p.evaluate(()=>tonTexte()),null,1));await b.close()})();
