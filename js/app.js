(function(){
'use strict';
var d=document,root=d.documentElement;
var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var W=JSON.parse($('#wdata').textContent),T=JSON.parse($('#tdata').textContent);
var lang='es';
var vh=innerHeight,vw=innerWidth;

/* ---------- i18n ---------- */
var EN={
skip:'Skip to content',n_obra:'Work',n_stmt:'Statement',n_cv:'Career',n_ct:'Contact',
kicker:'Painting · Palma de Mallorca, 1980 — Barcelona',
intro:'Lives and works in Barcelona. Work on canvas, paper and cardboard between 2003 and 2017, with an archive of exhibitions, catalogues and direct contact.',
scroll:'Scroll',
q1:'“…I’m an artist of the quotidian scene. I maintain an open view to the world around me, from it, I try to obtain its essence and transmit it from my creative spirit thanks to my brush…”',
q2a:'“… After feeling the need to get away myself from everything that surrounds the world of art, I had the opportunity to experience an intense life cycle, ending in the need to return, as it could not be otherwise, to the creative process. Renewed, I come back with the desire to overcome the canvas as a classic support.',
q2b:'I am sure that the canvas and the paper are very grateful with my brush. But with the renewed energy, I need more and more. I need to express myself beyond the classical pictorial support. And what until now had been a flirtation with fashion, furniture, or digital art, now it turns in a vital need.',
q2c:'Now, opens in front of me a stimulating artistic and personal growth cycle, with which, once again I want to show my everyday life to the world. A new World…”',
serie_k:'Series · 2017',serie_p:'Seven pieces from the Plantas series, mixed media on paper and canvas. Barcelona, 2017.',
pieces:'pieces · 2003 — 2017',f_all:'All',f_rec:'Recent',f_ini:'Early',consult:'Enquire',
cv_h:'Career',
fact1:'Born in Palma de Mallorca. Currently lives and works in Barcelona.',
fact2:'Starts taking part in group exhibitions.',
fact3:'First solo exhibition at Galeria Mediterrània in Palma, through the Govern’s “Noves Presències” project.',
fact4:'“Summertime”, Rialto Living, Palma de Mallorca.',
tab_indiv:'Solo shows',tab_colec:'Group shows',tab_ferias:'Fairs & events',tab_premios:'Awards',tab_colecc:'Collections',
more:'Show all',cv_note:'List taken from the CV on the original website.',cv_orig:'View original CV ↗',
ct_h:'We will answer you in a brushstroke.',ct_p:'Feel free to send us your ideas, concerns and desires. We’re connected through art.',
f_name:'Name',f_mail:'Email',f_msg:'Message',f_send:'Send message',f_note:'Demo: sending opens your email app with the message ready.',orig:'Original site ↗',
pg_rojo:'Red',pg_ocre:'Ochre',pg_amarillo:'Yellow','pg_turquesa-1':'Turquoise',pg_cobalto:'Cobalt',pg_ultramar:'Ultramarine',pg_siena:'Sienna',pg_negro:'Black',pg_blanco:'White',
mq_mix:'Mixed media',mq_oil:'Oil',mq_lit:'Lithograph',mq_canvas:'Canvas',mq_paper:'Paper',mq_card:'Cardboard',mq_wood:'Wood'
};
var UI={es:{close:'Cerrar',prev:'Anterior',next:'Siguiente',zoom:'Ampliar / reducir',open:'Ampliar: ',menu:'Abrir menú',menuc:'Cerrar menú',enq:'Consultar disponibilidad',view:'Ver',msg:'Hola, me interesa la obra «#T». ¿Está disponible?',sub:'Consulta desde la web',more:'Ver todas',tri:'Visor de obra',sent:'Abriendo tu programa de correo…',fill:'Completa nombre, correo y mensaje.'},
en:{close:'Close',prev:'Previous',next:'Next',zoom:'Zoom in / out',open:'Enlarge: ',menu:'Open menu',menuc:'Close menu',enq:'Enquire about this work',view:'View',msg:'Hello, I am interested in the work “#T”. Is it available?',sub:'Enquiry from the website',more:'Show all',tri:'Artwork viewer',sent:'Opening your email app…',fill:'Please fill in name, email and message.'}};
$$('[data-i18n]').forEach(function(el){el.dataset.es=el.innerHTML});
var SIZE=function(s){return s};
function metaText(w){var t=T[w.k];return (lang==='es'?t[0]:t[1])+' · '+w.s+' · '+w.p+' '+w.y}
function setLang(l){
  lang=l;root.lang=l;
  $$('[data-i18n]').forEach(function(el){var k=el.dataset.i18n;el.innerHTML=(l==='en'&&EN[k]!==undefined)?EN[k]:el.dataset.es});
  $$('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l?'true':'false')});
  $$('.work').forEach(function(f){var w=W[+f.dataset.i];$('.meta',f).textContent=metaText(w);var im=$('img',f);im.alt='«'+w.t+'». '+metaText(w);$('.work__btn',f).setAttribute('aria-label',UI[l].open+w.t)});
  $$('.series__it img').forEach(function(im){});
  $$('[data-more]').forEach(function(b){});
  $('#lb').setAttribute('aria-label',UI[l].tri);$('#lb-x').setAttribute('aria-label',UI[l].close);$('#lb-p').setAttribute('aria-label',UI[l].prev);$('#lb-nx').setAttribute('aria-label',UI[l].next);$('#lb-z').setAttribute('aria-label',UI[l].zoom);
  $('#burger').setAttribute('aria-label',$('#burger').getAttribute('aria-expanded')==='true'?UI[l].menuc:UI[l].menu);
  splitStatement();
  if(lbOpen)lbShow(lbIdx,true);
  d.title=l==='en'?'Joan Àvila · Painting — Palma de Mallorca / Barcelona':'Joan Àvila · Pintura — Palma de Mallorca / Barcelona';
}
$$('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang)})});

/* ---------- preloader / ready ---------- */
var ready=false;
function splitChars(el){
  var out=0;
  (function walk(node){
    [].slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var f=d.createDocumentFragment();
        n.textContent.split('').forEach(function(c){var s=d.createElement('span');s.className='ch';s.textContent=c;s.style.transitionDelay=(out*0.07+0.1)+'s';out++;f.appendChild(s)});
        n.parentNode.replaceChild(f,n);
      }else if(n.nodeType===1){walk(n)}
    });
  })(el);
}
$$('[data-split]').forEach(splitChars);
function go(){
  if(ready)return;ready=true;
  $('#pre').classList.add('is-done');
  setTimeout(function(){root.classList.add('ready');$$('.hero .clip,.hero .rv').forEach(function(e){e.classList.add('in')})},reduce?0:420);
}
(function(){
  var pre=$('#pre'),n=$('#pre-n'),bar=$('#pre-bar');
  if(reduce){pre.style.display='none';ready=true;root.classList.add('ready');return}
  var t0=performance.now(),dur=1100,loaded=document.readyState==='complete';
  addEventListener('load',function(){loaded=true});
  (function step(){
    var p=clamp((performance.now()-t0)/dur,0,1);
    var e=1-Math.pow(1-p,3);n.textContent=('00'+Math.round(e*100)).slice(-3);bar.style.transform='scaleX('+e+')';
    if(p<1||!loaded){if(performance.now()-t0<2600){requestAnimationFrame(step);return}}
    go();
  })();
})();

/* ---------- statement word reveal ---------- */
var words=[];
function splitStatement(){
  var q=$('#stmt-q'),txt=q.textContent.trim();q.textContent='';words=[];
  txt.split(/\s+/).forEach(function(w,i,a){var s=d.createElement('span');s.className='w';s.textContent=w;q.appendChild(s);if(i<a.length-1)q.appendChild(d.createTextNode(' '));words.push(s)});
  if(reduce)words.forEach(function(w){w.classList.add('on')});else onScroll();
}

/* ---------- reveal ---------- */
var rvEls=$$('.rv,.clip').filter(function(e){return !e.closest('.hero')});
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  rvEls.forEach(function(e){io.observe(e)});
}else{rvEls.forEach(function(e){e.classList.add('in')})}

/* ---------- header / progress / menu ---------- */
var hdr=$('#hdr'),prog=$('#progress'),lastY=0,burger=$('#burger'),sheet=$('#sheet');
function menu(open){
  burger.setAttribute('aria-expanded',open?'true':'false');burger.setAttribute('aria-label',open?UI[lang].menuc:UI[lang].menu);
  sheet.classList.toggle('is-open',open);sheet.setAttribute('aria-hidden',open?'false':'true');d.body.classList.toggle('is-locked',open);
  if(open)hdr.classList.remove('is-hidden');
}
burger.addEventListener('click',function(){menu(burger.getAttribute('aria-expanded')!=='true')});
$$('#sheet a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
var sections=$$('main section[id]'),navA=$$('.nav a');
if('IntersectionObserver' in window){
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){navA.forEach(function(a){a.classList.toggle('is-active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  sections.forEach(function(s){so.observe(s)});
}

/* ---------- masonry + filters ---------- */
var works=$('#works'),figs=$$('.work',works),cols=[],ncols=0,curF='all';
function colCount(){return vw>=1100?3:2}
function layout(anim){
  var n=colCount();
  $$('.col',works).forEach(function(c){c.remove()});
  cols=[];var hs=[];
  for(var i=0;i<n;i++){var c=d.createElement('div');c.className='col';works.appendChild(c);cols.push(c);hs.push(0)}
  works.classList.add('is-cols');
  var cw=(works.clientWidth)/n;var vis=[];
  figs.forEach(function(f){
    var show=curF==='all'||f.dataset.period===curF;f.classList.toggle('is-out',!show);if(!show)return;
    var w=W[+f.dataset.i];var h=cw*(w.lh/w.lw)+96;var m=hs.indexOf(Math.min.apply(null,hs));
    cols[m].appendChild(f);hs[m]+=h+50;vis.push(f);
  });
  ncols=n;
  if(anim&&!reduce&&'animate' in Element.prototype){vis.forEach(function(f,i){if(i>14)return;f.animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:800,delay:i*40,easing:'cubic-bezier(.2,.7,.1,1)',fill:'backwards'})})}
  $('#count').textContent=vis.length;
  onScroll();
}
figs.forEach(function(f){f.classList.add('rv')});
layout(false);
$$('.chip').forEach(function(b){b.addEventListener('click',function(){
  $$('.chip').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');
  curF=b.dataset.f;figs.forEach(function(f){f.classList.add('in')});layout(true);
})});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){vh=innerHeight;vw=innerWidth;if(colCount()!==ncols)layout(false);sizeSeries();onScroll()},150)});
// reveal of figures after relayout (observer needs the nodes still observed)
if('IntersectionObserver' in window&&!reduce){figs.forEach(function(f){if(!f.classList.contains('in'))io.observe(f)})}else{figs.forEach(function(f){f.classList.add('in')})}

/* ---------- series (horizontal pinned) ---------- */
var ser=$('#serie'),strack=$('#s-track'),sbar=$('#s-bar'),sMax=0,sOn=false;
function sizeSeries(){
  sOn=!reduce&&vw>800;
  if(!sOn){ser.style.removeProperty('--sh');strack.style.transform='';return}
  sMax=Math.max(0,strack.scrollWidth-vw);
  ser.style.setProperty('--sh',(vh+sMax*1.05)+'px');
}
addEventListener('load',sizeSeries);
$$('.series__it img').forEach(function(im){if(!im.complete)im.addEventListener('load',sizeSeries)});

/* ---------- scroll loop ---------- */
var ticking=false,vel=0,prevY=scrollY,pigs=$$('.pig'),mouse={x:.5,y:.5,tx:.5,ty:.5},par=$$('[data-parallax]');
function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
function update(){
  ticking=false;var y=scrollY,dy=y-lastY;
  var h=d.documentElement.scrollHeight-vh;prog.style.transform='scaleX('+(h>0?y/h:0)+')';
  if(y>260&&dy>4&&burger.getAttribute('aria-expanded')!=='true')hdr.classList.add('is-hidden');else if(dy<-4||y<260)hdr.classList.remove('is-hidden');
  lastY=y;
  // statement
  if(words.length&&!reduce){var q=$('#stmt-q').getBoundingClientRect();var p=clamp((vh*.82-q.top)/(q.height+vh*.32),0,1);var n=Math.round(p*words.length);for(var i=0;i<words.length;i++){var on=i<n;if(words[i]._on!==on){words[i]._on=on;words[i].classList.toggle('on',on)}}}
  if(!reduce){
    // pigments scroll parallax
    if(y<vh*1.4)pigs.forEach(function(p){var s=+p.dataset.speed;p._sy=-y*s*.55});
    par.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;el.style.translate='0 '+(((r.top+r.height/2-vh/2)*parseFloat(el.dataset.parallax))).toFixed(1)+'px'});
    // columns
    if(cols.length>1){var wr=works.getBoundingClientRect();if(wr.bottom>-200&&wr.top<vh+400){var c=wr.top+wr.height/2-vh/2;cols.forEach(function(col,i){if(i===0)return;col.style.transform='translate3d(0,'+clamp(c*.05,0,i===1?90:50).toFixed(1)+'px,0)'})}}
    // series
    if(sOn){var r=ser.getBoundingClientRect();var pr=clamp(-r.top/Math.max(1,r.height-vh),0,1);strack.style.transform='translate3d('+(-pr*sMax).toFixed(1)+'px,0,0)';sbar.style.transform='scaleX('+pr.toFixed(4)+')'}
  }
}
addEventListener('scroll',onScroll,{passive:true});
d.addEventListener('mousemove',function(e){mouse.tx=e.clientX/vw;mouse.ty=e.clientY/vh},{passive:true});
var mq=$('#marq'),mx=0,mw=0,mv=0,mOn=true;
function measure(){mw=mq.scrollWidth/3}
addEventListener('load',measure);measure();
if('IntersectionObserver' in window){new IntersectionObserver(function(es){mOn=es[0].isIntersecting}).observe(mq.parentNode)}
function frame(){
  var y=scrollY;vel+=(clamp(y-prevY,-60,60)-vel)*.1;prevY=y;
  mouse.x+=(mouse.tx-mouse.x)*.06;mouse.y+=(mouse.ty-mouse.y)*.06;
  if(!reduce){
    if(mOn&&mw){mx-=.7+Math.abs(vel)*.35;if(mx<=-mw)mx+=mw;mq.style.transform='translate3d('+mx.toFixed(2)+'px,0,0)'}
    if(y<vh*1.5&&fine){pigs.forEach(function(p){var k=+p.dataset.mx;p.style.transform='translate3d('+((mouse.x-.5)*k).toFixed(1)+'px,'+(((mouse.y-.5)*k*.6)+(p._sy||0)).toFixed(1)+'px,0) rotate('+(p.style.getPropertyValue('--r')||'0deg')+')'})}
    else if(y<vh*1.5){pigs.forEach(function(p){p.style.transform='translate3d(0,'+(p._sy||0).toFixed(1)+'px,0) rotate('+(p.style.getPropertyValue('--r')||'0deg')+')'})}
  }
  requestAnimationFrame(frame);
}
if(!reduce)requestAnimationFrame(frame);

/* ---------- cursor ---------- */
if(fine&&!reduce){
  var cur=$('#cur'),cl=$('span',cur),cx=0,cy=0,tx=0,ty=0,seen=false;
  d.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;if(!seen){seen=true;cx=tx;cy=ty;cur.classList.add('is-on')}},{passive:true});
  d.addEventListener('mouseleave',function(){cur.classList.remove('is-on');seen=false});
  d.addEventListener('mouseover',function(e){
    var t=e.target.closest&&e.target.closest('[data-cursor]');
    if(t){cl.textContent=t.dataset.cursor==='Ver'?UI[lang].view:t.dataset.cursor;cur.classList.add('is-big');cur.classList.remove('is-link')}
    else{cur.classList.remove('is-big');cur.classList.toggle('is-link',!!(e.target.closest&&e.target.closest('a,button,input,textarea')))}
  });
  (function mv(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';requestAnimationFrame(mv)})();
  $$('.send,.more').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.3).toFixed(1)+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});
}

/* ---------- CV tabs ---------- */
var tabs=$$('.tab');
function selTab(t,focus){
  tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
  if(focus)t.focus();
}
tabs.forEach(function(t,i){
  t.addEventListener('click',function(){selTab(t)});
  t.addEventListener('keydown',function(e){var k=e.key,n=null;if(k==='ArrowRight')n=tabs[(i+1)%tabs.length];else if(k==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];else if(k==='Home')n=tabs[0];else if(k==='End')n=tabs[tabs.length-1];if(n){e.preventDefault();selTab(n,true)}});
});
$$('[data-more]').forEach(function(b){b.addEventListener('click',function(){$$('.is-extra',$('#'+b.dataset.more)).forEach(function(r){r.classList.remove('is-extra')});b.remove()})});

/* ---------- lightbox ---------- */
var lb=$('#lb'),lbImg=$('#lb-img'),stage=$('#lb-stage'),lbOpen=false,lbIdx=0,lastFocus=null;
function lbShow(i,quiet,dir){
  var w=W[i];lbIdx=i;
  var big='img/w/'+w.id+'-l.webp',th='img/w/'+w.id+'-t.webp';
  lbImg.alt='«'+w.t+'». '+metaText(w);lbImg.width=w.lw;lbImg.height=w.lh;
  stage.classList.remove('is-zoom');
  if(!quiet){lbImg.src=th;var im=new Image();im.onload=function(){if(lbIdx===i)lbImg.src=big};im.src=big}
  else if(lbImg.src.indexOf(w.id)<0){lbImg.src=big}
  $('#lb-t').textContent=w.t;$('#lb-m').textContent=metaText(w);$('#lb-n').textContent=('0'+(i+1)).slice(-2)+' / '+W.length;
  var c=$('#lb-c');c.hidden=!w.b;c.textContent=UI[lang].enq+' →';
  [i+1,i-1].forEach(function(j){var k=(j+W.length)%W.length;var p=new Image();p.src='img/w/'+W[k].id+'-l.webp'});
  if(!quiet&&dir&&!reduce&&lbImg.animate)lbImg.animate([{opacity:0,transform:'translateX('+(dir*40)+'px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.7,.1,1)'});
}
function lbOpenAt(i,from){
  lastFocus=d.activeElement;lbOpen=true;lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');d.body.classList.add('is-locked');
  lbShow(i,false);
  if(from&&!reduce&&lbImg.animate){requestAnimationFrame(function(){var a=from.getBoundingClientRect(),b=lbImg.getBoundingClientRect();if(!b.width)return;
    lbImg.animate([{transform:'translate('+(a.left-b.left+(a.width-b.width)/2)+'px,'+(a.top-b.top+(a.height-b.height)/2)+'px) scale('+(a.width/b.width)+','+(a.height/b.height)+')',opacity:.6},{transform:'none',opacity:1}],{duration:650,easing:'cubic-bezier(.2,.7,.1,1)'})})}
  setTimeout(function(){$('#lb-x').focus()},60);
}
function lbClose(){
  if(!lbOpen)return;lbOpen=false;lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');d.body.classList.remove('is-locked');
  if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});
}
function lbGo(n){lbShow((lbIdx+n+W.length)%W.length,false,n)}
works.addEventListener('click',function(e){var b=e.target.closest('.work__btn');if(!b)return;var f=b.closest('.work');lbOpenAt(+f.dataset.i,$('img',b))});
$$('.series__it button').forEach(function(b){b.addEventListener('click',function(){lbOpenAt(+b.dataset.open,$('img',b))})});
$('#lb-x').addEventListener('click',lbClose);$('#lb-p').addEventListener('click',function(){lbGo(-1)});$('#lb-nx').addEventListener('click',function(){lbGo(1)});
function zoom(){var z=stage.classList.toggle('is-zoom');if(z){stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=0}}
$('#lb-z').addEventListener('click',zoom);lbImg.addEventListener('click',zoom);
lb.addEventListener('click',function(e){if(e.target===stage&&!stage.classList.contains('is-zoom'))lbClose()});
d.addEventListener('keydown',function(e){
  if(e.key==='Escape'){if(lbOpen)lbClose();else menu(false);return}
  if(!lbOpen)return;
  if(e.key==='ArrowRight')lbGo(1);else if(e.key==='ArrowLeft')lbGo(-1);
  else if(e.key==='Tab'){var f=$$('#lb button,#lb a').filter(function(x){return !x.hidden&&x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}
});
var sx=0,sy=0;
stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',function(e){if(stage.classList.contains('is-zoom'))return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)lbGo(dx<0?1:-1)},{passive:true});
$('#lb-c').addEventListener('click',function(){
  var t=W[lbIdx].t;$('#f-m').value=UI[lang].msg.replace('#T',t);lbClose();
});

/* ---------- form ---------- */
$('#form').addEventListener('submit',function(e){
  e.preventDefault();var n=$('#f-n').value.trim(),m=$('#f-e').value.trim(),t=$('#f-m').value.trim(),note=$('#f-note');
  if(!n||!/^\S+@\S+\.\S+$/.test(m)||!t){note.textContent=UI[lang].fill;return}
  note.textContent=UI[lang].sent;
  location.href='mailto:info@joanavilaart.com?subject='+encodeURIComponent(UI[lang].sub)+'&body='+encodeURIComponent(t+'\n\n'+n+' <'+m+'>');
});
$('#f-n').addEventListener('input',function(){$('#f-note').textContent=lang==='en'?EN.f_note:$('#f-note').dataset.es});

/* ---------- init ---------- */
$('#year')&&($('#year').textContent=new Date().getFullYear());
splitStatement();sizeSeries();update();
var q=new URLSearchParams(location.search).get('lang');if(q==='en')setLang('en');
})();
