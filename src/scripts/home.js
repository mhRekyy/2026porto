// @ts-nocheck
/** Interactions on the home page. All content is already in the HTML; this only switches what is shown. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const press = (buttons, active) => buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === active)));

// Hero: small Reky hops to the letter nearest the cursor
const me=$('#me'),legs=$$('#me .leg'),hd=$('#me .head'),PX=[500,725,940,1337],PY=[76,0,82,82],small=matchMedia('(max-width:800px)');
let at=0,cx=500,cy=76,raf=0,dir=1;
const put=()=>me.setAttribute('transform',`translate(${cx} ${cy+3}) scale(${(small.matches?2.4:1.5)*dir} ${small.matches?2.4:1.5})`);
function go(i){if(i===at||raf)return;
const x0=cx,y0=cy,t0=performance.now(),d=calm?1:380+Math.abs(PX[i]-cx)*.42;dir=PX[i]<cx?-1:1;at=i;me.classList.remove('hai');me.classList.add('go');(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/d));cx=x0+(PX[i]-x0)*p;cy=y0+(PY[i]-y0)*p-Math.sin(p*Math.PI)*92;
const r=p<1?Math.sin(p*Math.PI)*36:0;legs[0].style.transform=`rotate(${r}deg)`;legs[1].style.transform=`rotate(${-r}deg)`;put();if(p<1)raf=requestAnimationFrame(f);else{raf=0;me.classList.remove('go');want!==at&&go(want)}})(t0)}
let want=0;
const hai=()=>{me.classList.remove('hai');me.getBBox();me.classList.add('hai')};
$('.hero').addEventListener('pointermove',e=>{const x=e.clientX/innerWidth*1440;want=PX.reduce((b,v,i)=>Math.abs(v-x)<Math.abs(PX[b]-x)?i:b,0);go(want);if(!raf){dir=x<cx?-1:1;put();
const b=me.getBoundingClientRect();hd.style.transform=`rotate(${Math.max(-20,Math.min(14,(e.clientY-b.top-20)/14))}deg)`}},{passive:true});
$('.hero').addEventListener('click',hai);small.addEventListener('change',put);put();setTimeout(hai,900);

// Numbers count up once
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();$('.num').classList.add('seen');if(calm)return;const a=$$('[data-n]').map(x=>[x.firstChild, +x.dataset.n, x.dataset.a||'']),t0=performance.now();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/1300)),k=1-(1-p)**3;a.forEach(([n,v,s])=>n.data=(v*k).toFixed(v%1?1:0)+s);p<1&&requestAnimationFrame(f)})(t0)},{threshold:.5}).observe($('.num'));

// About: answers appear word by word
const chips = $$("#qs button");
const ans = $("#ans");
const say = $(".say");
let talking;
function answer(button) {
  const words = button.dataset.a.split(" ");
  ans.replaceChildren(
    ...words.flatMap((word, i) => {
      const span = document.createElement("span");
      span.textContent = word;
      span.style.animationDelay = `${i * 65}ms`;
      return [span, " "];
    }),
  );
  press(chips, button);
  say.classList.add("ngo");
  clearTimeout(talking);
  talking = setTimeout(() => say.classList.remove("ngo"), words.length * 65 + 150);
}
chips.forEach((b) => b.addEventListener("click", () => answer(b)));

// Projects: picture, text and links follow the chosen name; only the visible video plays
const shots = [...$("#sh").children];
const names = $$("#pl button");
let cur = 0;
let inView = false;
const play = () =>
  shots.forEach((v, i) => {
    if (!v.play) return;
    if (i === cur && inView && !calm) v.play().catch(() => {});
    else v.pause();
  });
new IntersectionObserver(
  (e) => {
    inView = e[0].isIntersecting;
    play();
  },
  { threshold: 0.25 },
).observe($("#sh"));
names.forEach((b, i) =>
  b.addEventListener("click", () => {
    if (i === cur) return;
    shots.forEach((m, j) => {
      m.classList.toggle("old", j === cur);
      m.classList.toggle("on", j === i);
    });
    names.forEach((x) => x.parentElement.classList.toggle("on", x === b));
    press(names, b);
    cur = i;
    play();
    const { text, link, href } = b.dataset;
    $("#kt").textContent = text;
    $("#ka").textContent = link;
    $("#ka").href = href;
    $("#ks").hidden = !b.dataset.case;
    if (b.dataset.case) $("#ks").href = b.dataset.case;
    const note = $(".ket");
    note.style.animation = "none";
    void note.offsetWidth;
    note.style.animation = "";
  }),
);

// Tools: highlight one group
const tabs = $$("#tb button");
tabs.forEach((b) =>
  b.addEventListener("click", () => {
    const group = b.textContent;
    press(tabs, b);
    $$("#tl li").forEach((item) => {
      item.classList.toggle("off", group !== "All" && item.dataset.k !== group);
      item.classList.toggle("hit", item.dataset.k === group);
    });
  }),
);

// Experience and certificates: fold open
$$("#rw button").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-expanded", String(b.parentElement.classList.toggle("on")))));
const more = $("#lagi .btn");
more.addEventListener("click", () => {
  const open = $("#lagi").classList.toggle("on");
  more.setAttribute("aria-expanded", String(open));
  more.textContent = open ? "Show less" : more.dataset.more;
});

// Contact: the lamp lights whatever the cursor points at. Eyes in "What I do" follow it too.
const tk=$('#talk'),lit=tk.firstElementChild.cloneNode(true);lit.classList.add('lit');lit.inert=true;lit.ariaHidden='true';lit.querySelector('h2').removeAttribute('id');tk.firstElementChild.after(lit);
const lamp=$('.lamp'),kp=$('#kp');
let la=0,ta=-4,lr=0,seen=false;
function beam(){lr=0;la+=(ta-la)*(calm?1:.13);
const R=tk.getBoundingClientRect(),L=lamp.getBoundingClientRect(),s=L.height/520,ox=L.left-R.left+170*s,oy=L.top-R.top+130*s,a=Math.PI+la*Math.PI/180,c=Math.cos(a),n=Math.sin(a),p=(u,v)=>`${(ox+u*c-v*n).toFixed(1)}px ${(oy+u*n+v*c).toFixed(1)}px`,D=Math.hypot(R.width,R.height)*1.3,h0=70*s;lit.style.clipPath=`polygon(${p(74*s,-h0)},${p(D,-h0-D*.36)},${p(D,h0+D*.36)},${p(74*s,h0)})`;kp.style.transform=`rotate(${la}deg)`;if(Math.abs(ta-la)>.05&&seen)lr=requestAnimationFrame(beam)}
const ask=()=>lr||(lr=requestAnimationFrame(beam));new IntersectionObserver(e=>{seen=e[0].isIntersecting;seen&&ask()}).observe(tk);addEventListener('resize',ask);
const pup=$$('.pup');addEventListener('pointermove',e=>{if(seen){const L=lamp.getBoundingClientRect(),s=L.height/520,dx=L.left+170*s-e.clientX,dy=L.top+130*s-e.clientY;ta=dx>30?Math.max(-48,Math.min(40,Math.atan2(dy,dx)*180/Math.PI)):ta;ask()}
pup.forEach(p=>{const r=p.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
const a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);p.setAttribute('transform',`translate(${Math.cos(a)*7} ${Math.sin(a)*7})`)})},{passive:true});beam();

export {};
