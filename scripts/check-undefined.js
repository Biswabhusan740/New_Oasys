// Detects identifiers that are referenced but never declared or imported (the class of bug SSR cannot see when the
// reference is only executed after mount, e.g. inside an effect or event handler). Uses @babel/parser and @babel/traverse,
// which ship with @vitejs/plugin-react (not declared as direct dependencies; the check skips itself if they are missing).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { ROOT } from "./lib/routes.js";
const require = createRequire(path.join(ROOT, "package.json"));
let parser, traverse;
try { parser = require("@babel/parser"); traverse = require("@babel/traverse").default; } catch { console.log("check-undefined: @babel/parser not installed, skipped"); process.exit(0); }
const G=new Set(["window","document","console","Math","Object","Array","String","Number","Boolean","JSON","Date","Promise","Set","Map","WeakMap","WeakSet","Symbol","Error","RegExp","parseInt","parseFloat","isNaN","isFinite","undefined","NaN","Infinity","setTimeout","clearTimeout","setInterval","clearInterval","requestAnimationFrame","cancelAnimationFrame","navigator","localStorage","sessionStorage","location","history","fetch","URL","URLSearchParams","Blob","FormData","File","FileReader","Image","Audio","AudioContext","webkitAudioContext","IntersectionObserver","ResizeObserver","MutationObserver","performance","getComputedStyle","matchMedia","alert","confirm","encodeURIComponent","decodeURIComponent","encodeURI","Intl","Float32Array","Uint8Array","Uint16Array","Uint32Array","Int16Array","Int32Array","Float64Array","ArrayBuffer","TextEncoder","TextDecoder","CustomEvent","Event","KeyboardEvent","MouseEvent","Element","HTMLElement","Node","DOMParser","XMLSerializer","queueMicrotask","structuredClone","globalThis","process","import","arguments","atob","btoa","screen","crypto","Path2D","OffscreenCanvas","ImageData","DOMPoint","DOMMatrix","AbortController","Reflect","Proxy","BigInt","Infinity","escape","unescape","self","top","parent","innerWidth","innerHeight","scrollY","scrollX","pageYOffset","devicePixelRatio","scrollTo","open","print","requestIdleCallback","cancelIdleCallback","getSelection","dispatchEvent","addEventListener","removeEventListener","Worker","WebSocket","XMLHttpRequest","Headers","Request","Response","SVGElement","SVGSVGElement","PointerEvent","TouchEvent","WheelEvent","ClipboardItem","FontFace","Option","DOMRect","DOMException","Uint8ClampedArray","Int8Array","Float16Array","BigInt64Array","isSecureContext","clearImmediate","setImmediate","WebAssembly","Atomics","SharedArrayBuffer","Function","eval","EventTarget","CSS","visualViewport","onerror","localStorage"]);
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
let bad=0;
for(const f of walk(path.join(ROOT, "src")).filter(f=>/\.(jsx?)$/.test(f))){
  let ast; try{ast=parser.parse(fs.readFileSync(f,"utf8"),{sourceType:"module",plugins:["jsx"]});}catch(e){console.error("parse error:",path.relative(ROOT,f),e.message);bad++;continue}
  const seen=new Set();
  traverse(ast,{ReferencedIdentifier(p){const n=p.node.name; if(p.node.type==="JSXIdentifier"&&/^[a-z]/.test(n)) return; if(!p.scope.hasBinding(n)&&!G.has(n)&&!seen.has(n)){seen.add(n);console.error("undefined identifier:",path.relative(ROOT,f),n);bad++}}});
}
console.log(`check-undefined: ${bad} undefined identifier(s)`);
process.exit(bad?1:0);
