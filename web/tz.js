// Tizen-stijl startscherm voor de Google TV Streamer.
// Wordt alleen geladen als deze stijl aan staat; anders kost het niets (alleen tekst in de pagina).
// Licht gebouwd: geen vervaging, geen video's, alleen transform/opacity-animaties (grafische chip).
(function(){
const TZ=window.TZ={on:1,tab:0,r:0,i:[],rows:[],hz:0};window.TZON=1;
const css=`
body.tzon #main,body.tzon #rail,body.tzon #clock,body.tzon #np,body.tzon #fbg,body.tzon #tint,body.tzon #dots,body.tzon #dgdot,body.tzon #capl,body.tzon #caps,body.tzon #capa,body.tzon #capsh{display:none!important}
body.tzon:not(.amb) #bgwrap{display:none!important}
body.tzon{background:#0b0c10}
#tz{position:absolute;inset:0;z-index:20;overflow:hidden;color:#fff;font-family:inherit;background:radial-gradient(120% 90% at 85% 0%,#25304d 0,rgba(37,48,77,0) 60%),radial-gradient(90% 80% at 0% 100%,#1d2338 0,rgba(29,35,56,0) 65%),linear-gradient(180deg,#121624,#0a0c13);contain:strict}
body.amb #tz{opacity:0;pointer-events:none}
#tz .zhero{position:absolute;left:0;top:0;width:1920px;height:720px;transition:opacity .4s}
#tz .zh{position:absolute;inset:0;background:#15171f center/cover no-repeat;opacity:0;transition:opacity .6s}
#tz .zh.on{opacity:1}
#tz .zg{position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,17,28,.92) 0,rgba(14,17,28,.5) 40%,rgba(14,17,28,0) 72%),linear-gradient(0deg,rgba(13,16,26,1) 0,rgba(13,16,26,0) 48%)}
#tz .zx{position:absolute;left:96px;top:170px;width:820px}
#tz .zx small{display:block;font-size:22px;font-weight:600;opacity:.75;letter-spacing:.3px;margin-bottom:12px}
#tz .zx b{display:block;font-size:58px;line-height:1.08;font-weight:800;letter-spacing:-.8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#tz .zx p{font-size:22px;line-height:1.45;opacity:.8;margin:16px 0 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#tz .ztop{position:absolute;left:0;right:0;top:0;height:120px;display:flex;align-items:center;padding:0 96px;gap:10px;z-index:3}
#tz .zb{font-size:24px;font-weight:700;padding:12px 26px;border-radius:999px;color:rgba(255,255,255,.72);transition:transform .18s}
#tz .zb.sel{color:#fff;background:rgba(255,255,255,.14)}
#tz .zb.on{background:#fff;color:#0b0c10;transform:scale(1.06)}
#tz .zsp{flex:1}
#tz .zclk{font-size:30px;font-weight:600;margin-right:22px;font-variant-numeric:tabular-nums}
#tz .zwx{display:flex;align-items:center;gap:8px;font-size:24px;margin-right:18px;opacity:.9}
#tz .zwx svg{width:34px;height:34px}
#tz .zi{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);transition:transform .18s}
#tz .zi svg{width:28px;height:28px}
#tz .zi.on{background:#fff;color:#0b0c10;transform:scale(1.1)}
#tz .zclip{position:absolute;left:0;right:0;top:130px;bottom:0;overflow:hidden}#tz .zcol{position:absolute;left:0;top:470px;width:1920px;transition:transform .32s cubic-bezier(.2,.8,.2,1);will-change:transform}
#tz .zr{position:relative;height:300px}
#tz .zr.zap{height:232px}
#tz .zr.zgr{height:auto}
#tz .zt{font-size:26px;font-weight:700;margin:0 0 16px 96px;opacity:.92}
#tz .zk{position:absolute;left:96px;top:52px;display:flex;gap:24px;transition:transform .28s cubic-bezier(.2,.8,.2,1);will-change:transform}
#tz .zc{position:relative;flex:none;width:384px;height:216px;border-radius:16px;background:#1b1e28 center/cover no-repeat;transition:transform .18s cubic-bezier(.2,.8,.2,1);overflow:hidden}
#tz .zc .zlb{position:absolute;left:0;right:0;bottom:0;padding:44px 18px 14px;background:linear-gradient(0deg,rgba(0,0,0,.82),rgba(0,0,0,0));font-size:19px;font-weight:700;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#tz .zc .zbd{position:absolute;left:12px;top:12px;font-size:15px;font-weight:700;padding:5px 11px;border-radius:999px;background:rgba(0,0,0,.6)}
#tz .zc .zpb{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(255,255,255,.25)}
#tz .zc .zpb i{display:block;height:100%;background:#fff}
#tz .za{position:relative;flex:none;width:256px;height:144px;border-radius:20px;display:flex;align-items:center;justify-content:center;gap:12px;font-size:24px;font-weight:800;transition:transform .18s cubic-bezier(.2,.8,.2,1);overflow:hidden}
#tz .za.zname b{display:block!important;font-size:28px;font-weight:800;letter-spacing:-.3px;text-align:center;padding:0 14px;text-shadow:0 1px 3px rgba(0,0,0,.25)}#tz .za.zadd{width:144px;background:rgba(255,255,255,.1)}#tz .za.zadd b{font-size:56px;font-weight:300}#tz .za.zcol2{flex-direction:column;gap:8px;font-size:20px}#tz .za.zcol2 svg{width:48px!important;height:48px!important;flex:none}#tz .za.zfill .zlg{max-width:84%;max-height:74%;filter:none;border-radius:0}#tz .za.zlogo{box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}#tz .za .zlg{width:auto;height:auto;max-width:70%;max-height:48%;object-fit:contain;filter:drop-shadow(0 2px 6px rgba(0,0,0,.25))}#tz .za .zlg.zsq{max-width:46%;max-height:62%;border-radius:14px}#tz .za.zlt img{width:auto!important;height:auto!important;max-width:78%;max-height:70%}#tz .za .ico{width:52px;height:52px;max-width:60%;object-fit:contain}
#tz .za.zlt .ico{width:auto;height:auto;max-width:78%;max-height:70%}
#tz .za.zlt b{display:none}
#tz .on.zc,#tz .on.za{transform:scale(1.08);box-shadow:0 0 0 4px #fff,0 18px 40px rgba(0,0,0,.55);z-index:2}
#tz .zd{flex:none;width:384px;height:216px;border-radius:20px;padding:22px 24px;background:linear-gradient(160deg,#262a38,#171a23);transition:transform .18s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;justify-content:space-between}
#tz .zd small{font-size:16px;opacity:.65;font-weight:600;letter-spacing:.2px}#tz .zd b{font-size:28px;font-weight:700;line-height:1.15;letter-spacing:-.2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#tz .zd span{font-size:17px;opacity:.8}
#tz .zd.on{transform:scale(1.08);box-shadow:0 0 0 4px #fff,0 18px 40px rgba(0,0,0,.55);z-index:2}
#tz .zgw{position:absolute;left:96px;top:52px;display:grid;grid-template-columns:repeat(6,256px);gap:30px 24px}
#tz .zem{font-size:22px;opacity:.6;padding:30px 0}
`;
let st=document.getElementById("tzcss");if(!st){st=document.createElement("style");st.id="tzcss";document.head.appendChild(st);}st.textContent=css;
document.body.classList.add("tzon");
try{clearInterval(hT);clearInterval(bgT);stopPreview();}catch(e){}
const root=document.createElement("div");root.id="tz";root.innerHTML='<div class="zhero"><div class="zh" id="tzA"></div><div class="zh" id="tzB"></div><div class="zg"></div><div class="zx"><small id="tzk"></small><b id="tzh"></b><p id="tzp"></p></div></div><div class="ztop" id="tztop"></div><div class="zclip"><div class="zcol" id="tzcol"></div></div>';
document.body.appendChild(root);
const TABS=["Voor jou","Live","Apps","Dagelijks"];
const SVG={set:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
 src:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'};
const E=t=>esc(t||"");
// ---------- inhoud per tabblad, gekoppeld aan de bestaande bronnen ----------
function itemGo(it){return()=>{try{recItem(it)}catch(e){}if(it.yt&&it.v)return openYT(it.v);if(it.sp&&it.uri)return openSP(it.uri);if(it.a===1&&it.imdb)return openCont({imdb:it.imdb,type:it.type==="tv"?"series":"movie",se:it.type==="tv"?"1:1":""});return openTitle(it);}}
function appsRow(){const l=orderIdx().map(i=>[APPS[i],i]).filter(([a])=>!a.removed&&!a.missing&&!(S.hidden||[]).includes(aid(a))&&!/^(google )?play ?store$|^google play$/i.test(a.n||"")&&!/com\.android\.vending/.test(a.id||a.pkg||""));
 return{t:"Apps",k:"ap",items:l.map(([a,i])=>({ap:a,i,go:()=>open(i),h:a.n,hk:"App"})).concat([{add:1,go:()=>addApp(),h:"App toevoegen",hk:"Apps"}])};}
function contRow(){const out=[];CONT.slice(0,6).forEach(c=>out.push({img:c.img,t:c.t,bd:"Stremio",go:()=>openCont(c),h:c.t,hk:"Verder kijken"}));
 APPS.forEach((a,ai)=>{if(ai===1||ai===2)return;let L=null;try{L=lastFor(ai)}catch(e){}if(L&&L.t)out.push({img:L.img,t:L.t,bd:a.n,p:L.p,go:()=>playLast(ai),h:L.t,hk:"Verder kijken · "+a.n});});
 return{t:"Verder kijken",items:out};}
function recRow(){const l=ITEMS.filter(x=>!x.yt&&!x.sp&&!x.tv&&!x.act&&x.a>3).sort((a,b)=>b.rs-a.rs).slice(0,16);
 return{t:"Aanbevolen voor jou",items:l.map(it=>({img:it.big||it.img,t:it.t,bd:(APPS[it.a]||{}).n,go:itemGo(it),h:it.t,hk:(APPS[it.a]||{}).n,p0:it.ov||(it.because||[]).join(" · ")}))};}
function ytRow(){const l=ITEMS.filter(x=>x.yt&&x.a===0&&!ytIsSeen(x.v)).slice(0,16);
 return{t:"Voor jou op YouTube",items:l.map(it=>({img:it.big||it.img,t:it.t,bd:it.du,go:itemGo(it),h:it.t,hk:"YouTube · "+(it.c||""),p0:(it.because||[]).join(" · ")}))};}
function spRow(){const l=ITEMS.filter(x=>x.sp).slice(0,14);return{t:"Muziek voor jou",items:l.map(it=>({img:it.img,t:it.t,bd:"Spotify",go:itemGo(it),h:it.t,hk:"Spotify · "+(it.c||"")}))};}
function nwRow(){return{t:"Nieuws",items:NW.slice(0,16).map((x,i)=>({img:x.img,t:x.t,bd:x.src,go:()=>openBot(i),h:x.t,hk:(x.src||"")+" · "+(x.s||"")}))};}
function naRow(){return{t:"Artikelen",items:NA.slice(0,16).map((x,i)=>({img:x.img,t:x.t,bd:x.src,go:()=>openArt(NA[i]),h:x.t,hk:(x.src||"")+" · "+(x.s||""),p0:x.desc}))};}
function sportRow(){const out=[];let L=[];try{L=spLgs()}catch(e){}L.forEach((n,li)=>out.push({d:1,dk:"Competitie",db:n,ds:"Stand en wedstrijden ›",go:()=>lgOpen(li),h:n,hk:"Sport"}));
 SP.forEach((x,i)=>{if(out.length<16&&(x.k==="art"||x.k==="yt")&&x.img)out.push({img:x.img,t:x.t,bd:x.src||"Sport",go:()=>openBot(i,SP),h:x.t,hk:"Sport"})});return{t:"Sport",items:out};}
function dailyRows(){const d=new Date(),c=WX&&WX.current;const t=[{d:1,dk:d.toLocaleDateString("nl-NL",{weekday:"long"}),db:d.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"}),ds:d.toLocaleDateString("nl-NL",{day:"numeric",month:"long"}),go:()=>{},h:"Vandaag",hk:"Dagelijks"}];
 if(c)t.push({d:1,dk:"Weer · "+((wxPlace()||{}).n||""),db:Math.round(c.temperature_2m)+"°",ds:(WC[c.weather_code]||""),go:()=>openSettingsAt("Weer"),h:"Het weer",hk:"Dagelijks"});
 t.push({d:1,dk:"Muziek",db:"Spotify",ds:"Openen ›",go:()=>open(3),h:"Spotify",hk:"Dagelijks"});
 const s=[{d:1,dk:"Instellingen",db:"Alles",ds:"Weergave, apps, accounts ›",go:()=>panel(true),h:"Instellingen",hk:"Snel"},{d:1,dk:"Apps",db:"Toevoegen",ds:"Een app op je startscherm zetten ›",go:()=>addApp(),h:"App toevoegen",hk:"Snel"},{d:1,dk:"Stijl",db:"Glass Home",ds:"Terug naar de Glass Home-stijl ›",go:()=>{S.ui="";save();location.reload()},h:"Glass Home",hk:"Snel"},{d:1,dk:"Prestaties",db:"Systeem",ds:"Snelheid en logboek ›",go:()=>openSettingsAt("Systeem en prestaties"),h:"Systeem en prestaties",hk:"Snel"}];
 return[{t:"Vandaag",items:t},sportRow(),{t:"Snelle instellingen",items:s}];}
function build(){const T=TZ.tab;let rows=[];
 if(T===0)rows=[appsRow(),contRow(),recRow(),ytRow(),nwRow(),sportRow(),spRow()];
 else if(T===1)rows=[nwRow(),naRow(),sportRow()];
 else if(T===2){const a=appsRow();a.k="gr";rows=[a];}
 else rows=dailyRows();
 TZ.rows=[{top:1}].concat(rows.filter(r=>r.items&&r.items.length));}
// ---------- tekenen ----------
// Elke app-tegel krijgt dezelfde vorm: één egale kleurvlak met het logo even groot in het midden.
// De tegelkleur komt uit het logo zelf (rand of hoofdkleur), zodat logo en tegel één geheel zijn — ook bij nieuwe apps.
let LOGOFILL;try{LOGOFILL=new Map(JSON.parse(localStorage.getItem("tzLF2")||"[]"))}catch(e){LOGOFILL=new Map()}
const tzHex=(r,g,b)=>"#"+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const tzTile=c=>"linear-gradient(150deg,"+c+","+tzShade(c,.78)+")";
function tzShade(h,k){const n=parseInt(h.slice(1),16);return tzHex((n>>16)*k,(n>>8&255)*k,(n&255)*k);}
function tzApply(t,v){if(!t||!v)return;t.classList.toggle("zfill",!!v.f);if(v.bg)t.style.background=tzTile(v.bg);}
window.tzLogo=function(im){const t=im.parentNode;try{const u=im.getAttribute("src");if(LOGOFILL.has(u))return tzApply(t,LOGOFILL.get(u));
 const N=24,c=document.createElement("canvas");c.width=c.height=N;const x=c.getContext("2d");x.drawImage(im,0,0,N,N);const d=x.getImageData(0,0,N,N).data;
 let eo=0,er=0,eg=0,eb=0,en=0;for(let i=0;i<N;i++)for(const [px,py] of [[i,0],[i,N-1],[0,i],[N-1,i]]){const p=(py*N+px)*4;en++;if(d[p+3]>230){eo++;er+=d[p];eg+=d[p+1];eb+=d[p+2];}}
 const v={};if(eo/en>.8){v.f=1;v.bg=tzHex(er/eo,eg/eo,eb/eo);}
 else if(t.dataset.nc){// nieuwe app zonder eigen kleur: neem de sterkste kleur uit het logo, donker gemaakt
  let br=0,bg=0,bb=0,bw=0;for(let p=0;p<d.length;p+=4){if(d[p+3]<200)continue;const mx=Math.max(d[p],d[p+1],d[p+2]),mn=Math.min(d[p],d[p+1],d[p+2]),w=(mx-mn)+1;br+=d[p]*w;bg+=d[p+1]*w;bb+=d[p+2]*w;bw+=w;}
  if(bw)v.bg=tzShade(tzHex(br/bw,bg/bw,bb/bw),.55);}
 LOGOFILL.set(u,v);tzApply(t,v);clearTimeout(tzLogo.t);tzLogo.t=setTimeout(()=>{try{localStorage.setItem("tzLF2",JSON.stringify([...LOGOFILL].slice(-80)))}catch(e){}},2000);}catch(e){}};
function card(x,ri,ii){const id=' data-r="'+ri+'" data-i="'+ii+'"';
 if(x.add)return'<div class="za zname zadd"'+id+'><b>＋</b></div>';
 if(x.ap){const a=x.ap;/* zoals Samsung: het logo groot in het midden. Logo's met een eigen vlak (zoals Nuvio, TiviMate) vullen de hele tegel, zodat er geen 'doosje in een doosje' ontstaat */if(a.icon){const v=LOGOFILL.get(a.icon)||{},nc=!a.c||!a.c.length;return'<div class="za zlogo'+(v.f?' zfill':'')+'"'+id+(nc?' data-nc="1"':'')+' style="background:'+(v.bg?tzTile(v.bg):nc?'linear-gradient(150deg,#3a3f4f,#23262f)':appBg(a.c))+'"><img class="zlg'+(a.lo?' zsq':'')+'" src="'+E(a.icon)+'" alt="" onload="tzLogo(this)"></div>';}return'<div class="za zname"'+id+' style="background:'+appBg(a.c)+'"><b>'+E(a.n)+'</b></div>';}
 if(x.d)return'<div class="zd"'+id+'><small>'+E(x.dk)+'</small><b>'+E(x.db)+'</b><span>'+E(x.ds)+'</span></div>';
 return'<div class="zc"'+id+' data-bg="'+E(x.img||"")+'">'+(x.bd?'<div class="zbd">'+E(x.bd)+'</div>':'')+'<div class="zlb">'+E(x.t)+'</div>'+(x.p?'<div class="zpb"><i style="width:'+x.p+'%"></i></div>':'')+'</div>';}
function draw(){build();const top=$("tztop");top.innerHTML=TABS.map((t,n)=>'<div class="zb'+(n===TZ.tab?' sel':'')+'" data-r="0" data-i="'+n+'">'+t+'</div>').join("")+'<div class="zsp"></div><div class="zwx" id="tzwx"></div><div class="zclk" id="tzclk"></div><div class="zi" data-r="0" data-i="4">'+SVG.src+'</div><div class="zi" data-r="0" data-i="5" style="margin-left:14px">'+SVG.set+'</div>';
 const col=$("tzcol");col.innerHTML=TZ.rows.slice(1).map((r,k)=>{const ri=k+1;if(r.k==="gr")return'<div class="zr zgr"><div class="zt">'+E(r.t)+'</div><div class="zgw">'+r.items.map((x,ii)=>card(x,ri,ii)).join("")+'</div></div>';return'<div class="zr'+(r.k==="ap"?" zap":"")+'"><div class="zt">'+E(r.t)+'</div><div class="zk">'+r.items.map((x,ii)=>card(x,ri,ii)).join("")+'</div></div>';}).join("")||'<div class="zem" style="margin-left:96px">Inhoud wordt geladen…</div>';
 TZ.els=[[...top.querySelectorAll("[data-r]")]].concat(TZ.rows.slice(1).map((r,k)=>[...col.querySelectorAll('[data-r="'+(k+1)+'"]')]));
 TZ.trk=[null].concat([...col.querySelectorAll(".zr")].map(r=>r.querySelector(".zk")));
 if(TZ.r>=TZ.els.length)TZ.r=TZ.els.length-1;clock();paint(1);}
function lazy(){for(let r=Math.max(1,TZ.r-1);r<=TZ.r+2&&r<TZ.els.length;r++)(TZ.els[r]||[]).forEach(e=>{const u=e.dataset.bg;if(u){e.style.backgroundImage=cu(u);e.removeAttribute("data-bg")}});}
function paint(fast){const R=TZ.r,row=TZ.els[R]||[];let I=TZ.i[R]||0;if(I>=row.length)I=Math.max(0,row.length-1);TZ.i[R]=I;
 root.querySelectorAll(".za.on,.zc.on,.zd.on,.zb.on,.zi.on").forEach(p=>p.classList.remove("on"));const el=row[I];if(el)el.classList.add("on");
 // rij in beeld schuiven (alleen transform)
 const col=$("tzcol"),rs=col.children;let y=0,sb=0;for(let k=0;k<R-1&&k<rs.length;k++)sb+=rs[k].offsetHeight;if(R>=3)y=sb+436;else if(R===2)y=sb;col.style.transform="translateY("+(-y)+"px)";
 const t=TZ.trk[R];if(t&&el){const x=Math.max(0,el.offsetLeft-(R===1&&TZ.rows[1].k==="ap"?0:24));t.style.transform="translateX("+(-Math.min(x,Math.max(0,t.scrollWidth-1728)))+"px)";}
 const gw=R>0&&TZ.rows[R].k==="gr";if(gw&&el){const g=el.parentNode,yy=Math.max(0,el.offsetTop-30);g.style.transform="translateY("+(-yy)+"px)";}
 root.querySelector(".zhero").style.opacity=R>2?"0":"1";
 lazy();hero(fast);}
let hTk=0,hCur="tzA";
function hero(fast){clearTimeout(hTk);const x=TZ.r>0?(TZ.rows[TZ.r].items||[])[TZ.i[TZ.r]||0]:((TZ.rows[1]||{}).items||[])[0];
 const go=()=>{if(!x){return}$("tzk").textContent=x.hk||"";$("tzh").textContent=x.h||x.t||"";$("tzp").textContent=x.p0||"";let u=x.img;if(!u&&x.ap){/* alleen iets van die app zelf; YouTube zonder aanraders: nieuwste YouTube-video uit het nieuws */let f=ITEMS.find(it=>it.a===x.i&&(it.big||it.img));if(!f&&x.i===0&&NW.length)f=NW.find(n=>n.img);if(!f&&x.i===1)f=CONT.find(c=>c.img);if(!f)$("tzp").textContent="Druk op OK om "+x.ap.n+" te openen";if(f){u=f.big||f.img;$("tzp").textContent=(x.i===0?"Op YouTube: ":x.i===1?"Verder kijken: ":x.i===2?"Nu live: ":"Aanbevolen: ")+f.t;}}if(!u){$("tzA").classList.remove("on");$("tzB").classList.remove("on");return;}const nx=$(hCur==="tzA"?"tzB":"tzA");const im=new Image();im.onload=()=>{nx.style.backgroundImage=cu(u);nx.classList.add("on");$(hCur).classList.remove("on");hCur=nx.id;};im.src=u;};
 // pas wisselen als je even stilstaat: tijdens bladeren niets zwaars
 hTk=setTimeout(function w(){if(Date.now()-(window.ghLastKey||0)<350){hTk=setTimeout(w,200);return}go()},fast?0:380);}
let cT=0;function clock(){clearTimeout(cT);const c=$("tzclk");if(!c)return;const d=new Date();c.textContent=d.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"});
 const w=$("tzwx"),x=WX&&WX.current;if(w)w.innerHTML=x?wxIcon(x.weather_code,x.is_day)+Math.round(x.temperature_2m)+"°":"";try{const v=root.querySelector('.zd[data-r="1"][data-i="0"] b');if(v&&TZ.tab===3)v.textContent=d.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"})}catch(e){}cT=setTimeout(clock,60000-d.getSeconds()*1000);}
// ---------- bediening ----------
TZ.key=function(k,e){e.preventDefault();const R=TZ.r,row=TZ.els[R]||[],I=TZ.i[R]||0,gr=R>0&&TZ.rows[R].k==="gr";
 if(k===37){if(I>0){TZ.i[R]=I-1;paint()}return}
 if(k===39){if(I<row.length-1){TZ.i[R]=I+1;paint()}return}
 if(k===40){if(gr&&I+6<row.length){TZ.i[R]=I+6;return paint()}if(R<TZ.els.length-1){TZ.r=R+1;if(R===0)TZ.i[1]=TZ.i[1]||0;paint()}return}
 if(k===38){if(gr&&I-6>=0){TZ.i[R]=I-6;return paint()}if(R>0){TZ.r=R-1;paint()}return}
 if(k===13||k===23){if(R===0){if(I<4){TZ.tab=I;TZ.i=[I];draw();return}if(I===4)return search();return panel(true);}const x=(TZ.rows[R].items||[])[I];if(x&&x.go)x.go();return}
 if(k===8||k===27||k===461||k===10009||k===4){if(R>0){TZ.r=0;TZ.i[0]=TZ.tab;paint()}else if(TZ.tab!==0){TZ.tab=0;TZ.i=[0];draw()}return}};
// nieuwe gegevens (apps, aanraders, nieuws) zonder dubbel werk: alleen opnieuw tekenen als er iets veranderd is
let dT=0;TZ.data=function(){clearTimeout(dT);dT=setTimeout(function w(){if(Date.now()-(window.ghLastKey||0)<1200){dT=setTimeout(w,600);return}const r=TZ.r,i=TZ.i.slice();draw();TZ.r=Math.min(r,TZ.els.length-1);TZ.i=i;paint(1);},400);};
document.addEventListener("visibilitychange",()=>{if(!document.hidden){clock();TZ.data();}});
TZ.r=1;draw();
})();
