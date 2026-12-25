{
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dark=matchMedia('(prefers-color-scheme:dark)');
const tell=t=>{$('#told').textContent='';setTimeout(()=>$('#told').textContent=t,30)};

/* Shift: follows the device until someone chooses */
const lamp=$('#shift'),night=()=>root.dataset.shift?root.dataset.shift=='night':dark.matches;
const label=()=>lamp.textContent=night()?'Day Shift':'Night Shift';
lamp.hidden=false;label();dark.addEventListener('change',label);
lamp.onclick=()=>{const s=night()?'day':'night';root.dataset.shift=s;label();try{localStorage.setItem('shift',s)}catch{}};
{const n=$('.bar nav'),a=$('[aria-current]',n);if(a&&n.scrollWidth>n.clientWidth)n.scrollLeft=a.offsetLeft-n.clientWidth/2+a.offsetWidth/2}

/* Copy buttons */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const t=b.dataset.copy=='code'?$('code',b.parentNode).textContent:b.dataset.copy;
let ok=true;try{await navigator.clipboard.writeText(t)}catch{ok=false}
const was=b.dataset.was??=b.innerHTML;b.textContent=ok?'Copied':'Select it to copy';tell(ok?'Copied':'Copying is blocked here. Select the text instead.');clearTimeout(b.t);b.t=setTimeout(()=>b.innerHTML=was,1600)});

/* The press */
const P=$('.a-press');if(P&&'animate' in P){
const g=n=>all('.p-'+n,P),runs=[],go=$('#run');
const loop=(names,frames,ms,at,o={})=>names.flatMap(g).forEach(e=>{if(at)e.style.transformOrigin=at;runs.push(e.animate(frames,{duration:ms,iterations:Infinity,...o}))});
const turn=(n,ms,x,y,d=1)=>loop([n],[{transform:'rotate(0deg)'},{transform:`rotate(${360*d}deg)`}],ms,`${x}px ${y}px`);
const nod=(names,ms,x,y,a)=>loop(names,[{transform:`rotate(${-a}deg)`},{transform:`rotate(${a}deg)`}],ms,`${x}px ${y}px`,{direction:'alternate',easing:'ease-in-out'});
turn('flywheel',5200,1500,760);turn('paper-roll',9000,470,780);turn('gear-plate',4400,990,800);turn('gear-press',4800,1266,836,-1);
turn('ink-roller-1',2100,1000,640,-1);turn('ink-roller-2',1600,1122,612);turn('ink-roller-3',2100,1230,640,-1);turn('delivery-roller',1700,1566,700);
nod(['worker-feeder','feeder-arm','crank'],620,187,1076,1.6);nod(['worker-oiler','oil'],900,1099,560,1.7);nod(['worker-taker'],760,2338,1232,1.5);
loop(['pressure-screw'],[{transform:'translateY(-7px)'},{transform:'translateY(7px)'}],520,0,{direction:'alternate',easing:'ease-in-out'});
let on=false,seen=true;const set=()=>{runs.forEach(a=>on&&seen?a.play():a.pause());go.textContent=on?'Stop the press':'Run the press'};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;set()}).observe(P);
go.hidden=false;go.onclick=()=>{on=!on;set()};set()}

/* Which logo */
const pick=$('#picker');if(pick){
const LIGHT=['newsprint','sheet','brass'],HEX={newsprint:'#fff1d6',sheet:'#fffdfa',brass:'#eeb749',red:'#f04426',charcoal:'#161617',ink:'#191813',blue:'#214c91',bottle:'#21634f'};
const at=new URL(pick.dataset.marks,document.baseURI).href,read=n=>$(`[name=${n}]:checked`,pick).value;
const choose=(use,ground)=>{const pale=LIGHT.includes(ground),red=ground=='red';
if(use=='software')return red?['wordmark','On Cap red, use lettering only. The red cap would vanish.',96]:[pale?'lockup-product':'lockup-product-night','For anything about the software. At least 96 px or 25 mm wide.',1200];
if(use=='maker')return[pale||red?'masthead':'masthead-reverse','For anything about us. At least 240 px or 60 mm wide.',1200];
if(use=='narrow')return[pale||red?'masthead-stacked':'masthead-stacked-reverse','For square and narrow places. At least 120 px or 30 mm wide.',1200];
if(use=='mark')return red?['wordmark','The mark doesn’t go on Cap red, because the cap would vanish. Use the wordmark.',1200]:[pale?'wiblet':'wiblet-night','Where the name is already nearby. At least 32 px or 8 mm.',1024];
if(use=='small')return red?['wordmark','The mark doesn’t go on Cap red, because the cap would vanish. Use the wordmark.',1200]:['wiblet-small','From 16 to 31 px. The same file works on light and dark.',32];
return[pale||red?'wiblet-one-ink':'wiblet-one-ink-reverse','For stamps, engraving, receipts and single-ink printing.',1024]};
const draw=()=>{const u=read('use'),w=read('ground'),[f,why,png]=choose(u,w),v=$('#view');v.style.background=HEX[w];const m=$('img',v);m.src=`${at}${f}.svg`;m.alt=f;
$('#file').textContent=f+'.svg';$('#why').textContent=why;const big=f=='wordmark'?1200:png;
[['svg',`${f}.svg`],['png',`png/${f}-${big}.png`],['pdf',`pdf/${f}.pdf`]].forEach(([k,p])=>{const a=$(`[data-as=${k}]`,pick);a.href=at+p;a.setAttribute('aria-label',`${k.toUpperCase()} of ${f}`)})};
pick.addEventListener('change',draw);draw()}

/* Will it read */
const mix=$('#mix');if(mix){
const C=JSON.parse($('#inks').textContent),by=Object.fromEntries(C.map(c=>[c.key,c])),T=$('#ink-text'),G=$('#ink-ground');
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const NO={'cap-red press-blue':'They buzz against each other.','brass newsprint':'It can’t be read as text.','press-blue ink':'It disappears.'};
const show=()=>{const t=by[T.value],g=by[G.value],[a,b]=[lum(t.hex),lum(g.hex)].sort((x,y)=>y-x),r=(a+.05)/(b+.05),s=$('#sample');s.style.background=g.hex;s.style.color=t.hex;
$('#ratio').textContent=(Math.floor(r*10)/10).toFixed(1)+':1';
const say=r<1.05?'That’s the same colour twice.':r>=4.5?'Good for any text.':r>=3?'Big signs only. Too weak for reading.':'Don’t use it for words.';
$('#say').textContent=[say,NO[`${t.key} ${g.key}`]||NO[`${g.key} ${t.key}`],t.key=='cap-red'&&r>=4.5?'Even so, Cap red is never for small text.':''].filter(Boolean).join(' ')};
mix.addEventListener('change',show);$('#swap').onclick=()=>{[T.value,G.value]=[G.value,T.value];show()};show()}

/* Set your own line */
const word=$('#word');if(word){const F=all('.face .show'),was=F.map(f=>f.innerHTML);
word.oninput=()=>F.forEach((f,i)=>word.value.trim()?f.textContent=word.value:f.innerHTML=was[i]);
$('#size').oninput=e=>F.forEach(f=>f.style.setProperty('--s',e.target.value/100))}

/* Ten questions */
const list=$('.checks');if(list){const b=all('input',list),out=$('#score');const count=()=>{const n=b.filter(x=>x.checked).length;out.textContent=n==b.length?'Ten out of ten. Send it.':`${n} of ${b.length}. ${n?'Keep going.':'Start at the top.'}`};list.onchange=count;count()}
}
