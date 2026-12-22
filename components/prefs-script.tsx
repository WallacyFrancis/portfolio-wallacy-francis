import { ACCENT_OPTIONS, DEFAULT_PREFS, PREFS_KEY } from "@/lib/prefs";

/** Aplica as preferências antes da primeira pintura, para não piscar o tema. */
const script = `(function(){
  var c=${JSON.stringify({ key: PREFS_KEY, defaults: DEFAULT_PREFS, accents: ACCENT_OPTIONS })};
  var allowed={theme:["light","dark","system"],accent:c.accents,corners:["sharp","soft"],lines:["dashed","solid"],iconMotion:["on","off"]};
  var stored={};
  try{stored=JSON.parse(localStorage.getItem(c.key)||"{}")||{}}catch(e){}
  var p={};
  Object.keys(allowed).forEach(function(n){p[n]=allowed[n].indexOf(stored[n])===-1?c.defaults[n]:stored[n]});
  var root=document.documentElement;
  var dark=p.theme==="dark"||(p.theme==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);
  root.classList.toggle("dark",dark);
  root.style.colorScheme=dark?"dark":"light";
  root.dataset.accent=p.accent;root.dataset.corners=p.corners;root.dataset.lines=p.lines;root.dataset.iconMotion=p.iconMotion;
})()`;

export function PrefsScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
