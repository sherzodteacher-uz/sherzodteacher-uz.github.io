(function(){
const CFG={url:'https://kinrpembokstiycykjff.supabase.co',key:'sb_publishable_u1HO9g6aqs8BpQtJdYqNIg_IOIzJ66G',domain:'learners.sherzodteacher.app'};
if(/[?&]local=1/.test(location.search)) CFG.url=location.origin;
const sb=supabase.createClient(CFG.url,CFG.key);
const AV=[['🦊','#FFD9C2'],['🐼','#E3E7EE'],['🦉','#E9DCC9'],['🐯','#FFE3A3'],['🐬','#C9ECFF'],['🦄','#F3D9FF'],['🐝','#FFF1A8'],['🐢','#CDEFC9'],['🦁','#FFE0B0'],['🐧','#D5E2FF'],['🐙','#FFD1DC'],['🦋','#D8F0FF']];
const LEVELS=['A1','A2','B1','B2'];
const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let lang=ls.get('lang','en'), dark=ls.get('dark','0')=='1';
const T=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const todayUZ=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Tashkent'});
const dd=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const A=(u,t)=>`<a class="vl" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const av=(a,s=40)=>{const i=Math.max(0,(parseInt(String(a).slice(1))||1)-1)%AV.length;return `<span class="av" style="width:${s}px;height:${s}px;font-size:${s*.55}px;background:${AV[i][1]}">${AV[i][0]}</span>`};
function ago(t){const s=(Date.now()-Date.parse(t))/1000;if(s<60)return 'now';if(s<3600)return Math.floor(s/60)+'m';if(s<86400)return Math.floor(s/3600)+'h';return Math.floor(s/86400)+'d'}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2600)}
function sheet(h){const s=$('#sheet');s.innerHTML=`<div class="sh-bg"></div><div class="sh-box"><button class="sh-x" aria-label="close">×</button>${h}</div>`;s.classList.add('on');s.querySelector('.sh-bg').onclick=s.querySelector('.sh-x').onclick=closeSheet;return s}
function closeSheet(){try{if(recog){recog.onend=null;recog.stop()}}catch(e){}$('#sheet').classList.remove('on');$('#sheet').innerHTML=''}
function err(e){console.error(e);const m=(e&&(e.message||e.msg))||'';toast(/Slow down/.test(m)?T('slow'):m||T('error'))}
function applyTheme(){document.documentElement.classList.toggle('dark',dark);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?'#0E1222':'#1F2E5A'}
applyTheme();

let me=null, planRow=null, plan=null, done=new Set(), tab='today', viewDay=null, isAdmin=false;
const emailOf=n=>n.toLowerCase()+'@'+CFG.domain;

// ================= AUTH =================
function authScreen(mode){
  document.body.className='auth';
  let pick='a1', lvl='A2';
  const h=`<div class="auth-wrap"><div class="auth-top"><button class="chip" id="lg">${lang=='en'?'O‘zbekcha':'English'}</button><button class="chip" id="th">${dark?'☀️':'🌙'}</button></div>
  <div class="logo">ST<span>English</span></div><h1>${T('brand')}</h1><p class="muted">${T('welcome')}</p>
  <form id="af" autocomplete="on"><label>${T('nickname')}<input id="nk" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required><small>${T('nickRule')}</small></label>
  <label>${T('password')}<input id="pw" type="password" autocomplete="${mode=='up'?'new-password':'current-password'}" minlength="6" required>${mode=='up'?`<small>${T('passRule')}</small>`:''}</label>
  ${mode=='up'?`<label>${T('level')}<div class="seg" id="lv">${LEVELS.map(l=>`<button type="button" data-l="${l}" class="${l==lvl?'on':''}">${l}</button>`).join('')}</div></label>
  <label>${T('avatar')}<div class="avs" id="avs">${AV.map((_,i)=>`<button type="button" data-a="a${i+1}" class="${i==0?'on':''}">${av('a'+(i+1),44)}</button>`).join('')}</div></label>`:''}
  <p class="errm" id="em"></p><button class="cta" type="submit">${mode=='up'?T('signup'):T('signin')}</button></form>
  <button class="link" id="sw">${mode=='up'?T('haveAcc'):T('noAcc')}</button>${socials()}</div>`;
  $('#app').innerHTML=h;
  $('#lg').onclick=()=>{lang=lang=='en'?'uz':'en';ls.set('lang',lang);authScreen(mode)};
  $('#th').onclick=()=>{dark=!dark;ls.set('dark',dark?'1':'0');applyTheme();authScreen(mode)};
  $('#sw').onclick=()=>authScreen(mode=='up'?'in':'up');
  if(mode=='up'){$$('#lv button').forEach(b=>b.onclick=()=>{lvl=b.dataset.l;$$('#lv button').forEach(x=>x.classList.toggle('on',x==b))});
    $$('#avs button').forEach(b=>b.onclick=()=>{pick=b.dataset.a;$$('#avs button').forEach(x=>x.classList.toggle('on',x==b))});}
  $('#af').onsubmit=async e=>{e.preventDefault();const n=$('#nk').value.trim().toLowerCase(),p=$('#pw').value,em=$('#em');em.textContent='';
    if(!/^[a-z0-9_]{3,20}$/.test(n)){em.textContent=T('nickRule');return}
    if(p.length<6){em.textContent=T('passRule');return}
    const btn=e.submitter||$('#af .cta');btn.disabled=true;
    try{
      if(mode=='up'){const {data:free}=await sb.rpc('nick_free',{n});if(free===false){em.textContent=T('nickTaken');return}
        const {error}=await sb.auth.signUp({email:emailOf(n),password:p,options:{data:{nickname:n,level:lvl,avatar:pick}}});
        if(error){em.textContent=/already/i.test(error.message)?T('nickTaken'):T('signupFail')+(error.message?' ('+error.message+')':'');return}
      }else{const {error}=await sb.auth.signInWithPassword({email:emailOf(n),password:p});if(error){em.textContent=T('badLogin');return}}
      await boot();
    }finally{btn.disabled=false}};
}
function socials(){return `<div class="socbar"><a class="ig" href="https://www.instagram.com/sherzodteacher_uz/" target="_blank" rel="noopener" aria-label="Instagram sherzodteacher_uz">${ICON.ig}<span>sherzodteacher_uz</span></a><a class="tg" href="https://t.me/sherzodteacher_uz" target="_blank" rel="noopener" aria-label="Telegram sherzodteacher_uz">${ICON.tg}<span>sherzodteacher_uz</span></a></div>`}

// ================= BOOT =================
async function loadMe(){const {data:{user}}=await sb.auth.getUser();if(!user)return null;
  const {data,error}=await sb.from('profiles').select('*').eq('id',user.id).single();if(error)throw error;me=data;isAdmin=me.role=='admin';return me}
async function loadPlan(){
  const {data}=await sb.from('plans').select('*').eq('id',me.plan_id).single();
  if(!planRow||planRow.id!==data.id||!plan){planRow=data;const r=await fetch(data.src,{cache:'no-cache'});plan=await r.json();}
  const {data:tl}=await sb.from('task_log').select('day,key').eq('user_id',me.id).eq('plan_id',me.plan_id);
  done=new Set((tl||[]).map(x=>x.day+'|'+x.key));}
async function boot(){
  try{if(!await loadMe())return authScreen('in');await loadPlan();const {data:st}=await sb.from('app_settings').select('ai_enabled').eq('id',1).maybeSingle();AI_ON=!!(st&&st.ai_enabled)}catch(e){console.error(e);return authScreen('in')}
  document.body.className='';
  $('#app').innerHTML=`<header><div class="logo sm">ST<span>English</span></div><div class="hr"><button class="ib" id="thm" aria-label="theme">${dark?ICON.sun:ICON.moon}</button><button class="ib" id="bell" aria-label="news">${ICON.bell}<i id="nb"></i></button></div></header><main id="main"></main><footer class="sf">${socials()}</footer>
  <nav>${[['today',ICON.cal],['battles',ICON.sword],['ranks',ICON.trophy],['community',ICON.chat],['profile',ICON.user]].concat(isAdmin?[['teacher',ICON.shield]]:[]).map(([k,i])=>`<button data-t="${k}">${i}<span>${T(k)}</span></button>`).join('')}</nav>`;
  $$('nav button').forEach(b=>b.onclick=()=>go(b.dataset.t));
  $('#thm').onclick=()=>{dark=!dark;ls.set('dark',dark?'1':'0');applyTheme();$('#thm').innerHTML=dark?ICON.sun:ICON.moon};
  $('#bell').onclick=()=>openNews(); newsBadge(); go(tab);
  setTimeout(notifPrompt,700);setTimeout(reminderPrompt,1200);
  if(/[?&]news=1/.test(location.search))setTimeout(()=>openNews('news'),400);
  if(/[?&]act=1/.test(location.search))setTimeout(()=>openNews('act'),400);
  if(/[?&]battles=1/.test(location.search))go('battles');
}
window.__gp=()=>go('profile');
function go(t){tab=t;if(t=='today')viewDay=null;$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));window.scrollTo(0,0);
  ({today:rToday,battles:rBattles,ranks:rRanks,community:rFeed,profile:()=>rProfile(me.id),teacher:rTeacher})[t]();}

// ================= TODAY =================
const curDay=()=>Math.max(0,Math.min(planRow.days-1,dd(me.start_date,todayUZ())));
function tasks(d){const e=plan.eps[Math.floor(d/7)],j=d%7,weekly=plan.type=='weekly';if(!e)return[];
  if(j<5){const vt=!e.vids?{h:T('tVideo')+' · 15 min',t:e.topic,u:yt(e.vq),ul:'▶ '+e.vq}:{h:'Transcript · 25 min',t:'Kurzgesagt',u:yt('Kurzgesagt '+e.vids[j%e.vids.length][0]),ul:'▶ '+e.vids[j%e.vids.length][0]};
    return [{k:'w',xp:5,h:T('tWords'),t:T('tWordsT')},{k:'v',xp:5,...vt},
    {k:'g',xp:10,h:T('tGram'),t:e.G[j],u:yt('Ibrat Farzandlari '+((e.gq||[])[j]||e.gram)),ul:'▶ Ibrat Farzandlari: '+((e.gq||[])[j]||e.gram)},
    {k:'r',xp:10,h:T('tRead'),t:e.R[j],...(/^https?:/.test(e.read||'')?{u:e.read,ul:'▶ British Council: '+T('readL')}:e.rq?{u:yt(e.rq[j]),ul:'▶ '+e.rq[j]}:{})},
    {k:'l',xp:10,h:T('tListen'),t:e.L[j],...(/^https?:/.test(e.listen||'')?{u:e.listen,ul:'▶ British Council: '+T('listenL')}:{})},
    {k:'x',xp:10,h:T('tWrite'),t:e.Wr[j]},{k:'s',xp:10,h:T('tSpeak'),t:e.S[j]}];}
  if(j==5)return [{k:'b',xp:100,h:T('tBoss'),t:e.sat},{k:'w',xp:5,h:T('tWords'),t:T('tWordsT')},{k:'c',xp:20,h:T('tCareful'),t:T('tCarefulT')}];
  return [{k:'f',xp:0,h:T('tFilm'),t:e.movie},{k:'m',xp:0,h:T('tSong'),t:e.song[0]+' · '+e.song[1]},{k:'p',xp:0,h:T('tPlan'),t:T('tPlanT')}];}
const isDone=(d,k)=>done.has(d+'|'+k);
const QZ={}, QA={}, AC={}; let AI_ON=false;
const MINW={A1:{x:20,s:15},A2:{x:35,s:25},B1:{x:60,s:40},B2:{x:90,s:60}};
async function loadQuiz(d){const e=plan.eps[Math.floor(d/7)];const key=planRow.id+'|'+d;
  if(!(key in QZ)){QZ[key]=null;if(e&&e.quiz){try{const r=await fetch(`plans/quiz/${planRow.id}/${d}.json`,{cache:'no-cache'});if(r.ok)QZ[key]=await r.json()}catch(x){}}}
  if(AI_ON&&d%7<5){const {data}=await sb.from('ai_checks').select('id,kind,score,level_est,passed,created_at').eq('user_id',me.id).eq('plan_id',planRow.id).eq('day',d).order('created_at');AC[key]=data||[]}
  if(QZ[key]){const {data}=await sb.from('quiz_attempts').select('kind,score,total,passed,created_at').eq('user_id',me.id).eq('plan_id',planRow.id).eq('day',d).order('created_at');QA[key]=data||[]}
  return QZ[key]}
function aiInfo(d,k){if(!AI_ON||!['x','s'].includes(k)||d%7>4)return null;const at=(AC[planRow.id+'|'+d]||[]).filter(a=>a.kind==k);return {tries:at.length,passed:at.some(a=>a.passed),last:at[at.length-1]}}
function qInfo(d,k){const key=planRow.id+'|'+d,q=QZ[key];if(!q||!q[k])return null;const at=(QA[key]||[]).filter(a=>a.kind==k);
  return {q:q[k],tries:at.length,passed:at.some(a=>a.passed),best:at.reduce((m,a)=>Math.max(m,a.score),0),total:q[k].v[0].length}}
function statBar(){return `<div class="stats"><div><b>${me.xp.toLocaleString('en')}</b><small>XP</small></div><div><b>🪙 ${me.coins}</b><small>${T('coins')}</small></div><div class="tapst" onclick="window.__gp&&window.__gp()"><b>🔥 ${me.streak}</b><small>${T('streak')} ›</small></div></div>`}
function rToday(){const c0=curDay(),d0=viewDay==null?c0:viewDay;if(d0<=c0&&!((planRow.id+'|'+d0) in QZ)){loadQuiz(d0).then(rToday);return}_rToday()}
function _rToday(){
  const c=curDay(), d=viewDay==null?c:viewDay, n=Math.floor(d/7), e=plan.eps[n], j=d%7, weekly=plan.type=='weekly';
  document.documentElement.style.setProperty('--pa',e.c[0]);document.documentElement.style.setProperty('--pb',e.c[1]);
  let h=statBar()+(me.blocked?`<div class="warn">${T('blocked')}</div>`:'')+`<div class="dnav"><button ${d<=0?'disabled':''} data-go="${d-1}">‹</button><div><b>${T('day')} ${d+1} ${T('of')} ${planRow.days}</b><small>${esc(planRow.title)} · ${T('week')} ${n+1} · ${j<5?T('studyDay'):j==5?T('boss'):T('rest')}</small></div><button ${d>=planRow.days-1?'disabled':''} data-go="${d+1}">›</button></div>`;
  if(d>c){h+=`<div class="lock">${ICON.lock}<h2>${T('locked')}</h2><p>${T('opensIn')} <b>${d-c} ${d-c==1&&lang=='en'?'day':T('days')}</b></p><p class="muted">${T('noPeek')}</p></div>`;$('#main').innerHTML=h;bindToday();return}
  const series=plan.type=='series';
  h+= series?`<div class="hero img" style="background:${e.c[0]}"><div class="sc"><svg viewBox="0 60 794 300" preserveAspectRatio="xMidYMid slice">${e.scene||''}</svg></div><div class="ht"><small>Episode ${n+1} · ${esc(e.topic)}</small><h1>${esc(e.t)}</h1><small>${esc(e.log||'')}</small></div></div>`
   : weekly?`<div class="hero" style="background:${e.c[0]}"><small>${T('week')} ${n+1} · ${esc(e.topic)}</small><h1>${esc(e.t)}</h1><span class="pill" style="background:${e.c[1]}">${esc(e.gram)}</span></div>`
     :`<div class="hero img" style="background:${e.c[0]}"><div class="sc"><svg viewBox="0 120 794 300" preserveAspectRatio="xMidYMid slice">${e.scene||''}</svg></div><div class="ht"><small>${esc(e.role)} · ${esc(e.feel)}</small><h1>${esc(e.t)}</h1></div></div>`;
  if(!weekly&&!series&&j==0)h+=`<button class="cta" id="story">${T('readStory')} →</button>`;
  const ts=tasks(d), dn=ts.filter(t=>isDone(d,t.k)).length;
  h+=`<div class="bar"><i style="width:${Math.round(dn/ts.length*100)}%"></i></div><p class="muted c">${dn} / ${ts.length} ${T('done')}</p>`;
  h+='<ul class="tasks">'+ts.map(t=>{const qi=qInfo(d,t.k);let qb='';if(qi){t={...t,u:null,t:t.k=='w'?(j==5?T('qReviewT'):T('qWordsT')):t.k=='r'?T('qReadT'):T('qListenT')};
      qb=qi.passed?`<span class="qb ok">✅ ${T('passed')}</span>`:qi.tries>=3?`<span class="qb no">🔒 ${T('noTries')}</span>`:`<span class="qb">📝 ${T('takeQuiz')} · ${T('need90')} · ${3-qi.tries} ${T('triesLeft')}</span>`}
    const ai=aiInfo(d,t.k);if(ai){qb=ai.passed?`<span class="qb ok">✅ ${T('aiPassed')}</span>`:ai.tries>=3?`<span class="qb no">🔒 ${T('noTries')}</span>`:`<span class="qb ai">🤖 ${T('aiCheck')} · ${3-ai.tries} ${T('triesLeft')}</span>`}
    return `<li class="${isDone(d,t.k)?'ok':''} ${qi||ai?'qz':''}" data-d="${d}" data-k="${t.k}"><span class="cb">${(qi||ai)&&!isDone(d,t.k)?'🔒':''}</span><div><b>${esc(t.h)}</b><p>${esc(t.t)}</p>${t.u&&t.ul?A(t.u,esc(t.ul)):''}${qb}</div>${t.xp?`<em>+${t.xp}</em>`:''}</li>`}).join('')+'</ul>';
  if(j<6){const w=e.wpd||4,s=(j<5?j:5)*w,ws=(e.V||[]).slice(s,s+w);if(ws.length)h+=`<div class="card words"><h3>${T('words')} (${ws.length})</h3>${ws.map(x=>`<p><b>${esc(x[0])}</b> — ${esc(x[1])}${x[2]?`<br><span class="uz">🇺🇿 ${esc(x[2])}</span>`:''}</p>`).join('')}</div>`;}
  if(j<5)h+=`<div class="card"><h3>${T('grammarFocus')}: ${esc(e.gram)}</h3><p>${e.gx||''}</p></div>`;
  if(e.vids&&j<5)h+=`<div class="card"><h3>${T('videos')}</h3>${e.vids.map(v=>`<p>${A(yt('Kurzgesagt '+v[0]),'▶ '+esc(v[0]))} <span class="muted">(${v[1]} min)</span></p>`).join('')}</div>`;
  if(series&&j==0&&e.win)h+=`<div class="card"><h3>This episode you will…</h3>${e.win.map(x=>`<p>⭐ ${esc(x)}</p>`).join('')}</div>`;
  if((j==2||j==4)&&e.cue)h+=`<div class="card"><h3>Speaking card</h3><p><b>${esc(e.cue[0])}</b></p>${e.cue[1].map(x=>`<p>• ${esc(x)}</p>`).join('')}<p class="muted">Think for 1 minute, then talk for 1–2 minutes. Record yourself.</p></div>`;
  if((j==1||j==2)&&e.t1)h+=`<div class="card"><h3>Writing Task 1 (150 words)</h3><p>${esc(e.t1)}</p></div>`;
  if((j==3||j==4)&&e.essay)h+=`<div class="card"><h3>Writing task: ${esc(e.essay[0])}</h3><p>${esc(e.essay[1])}</p></div>`;
  if((j==1||j==6)&&(series||e.readbook))h+=`<div class="card"><h3>Reading for fun</h3><p>📖 ${esc(series?e.story:e.readbook)}</p>${e.article?`<p>${A(yt(e.article),'▶ '+esc(e.article))}</p>`:''}</div>`;
  if(j==6&&e.ted)h+=`<div class="card"><h3>TED talk of the week</h3><p>${A(yt('TED '+e.ted[0]+' '+e.ted[1]),'▶ '+esc(e.ted[0])+' · '+esc(e.ted[1]))}</p></div>`;
  if(weekly&&n==plan.eps.length-1&&j==6)h+=`<div class="card"><p>${T('lvlUp')}</p></div>`;
  if(d==planRow.days-1)h+=`<div class="card"><p><b>${T('finished')}</b></p></div>`;
  h+=`<button class="cta2" id="share">${T('shareProgress')}</button>`;
  $('#main').innerHTML=h;bindToday();
}
function bindToday(){
  $$('[data-go]').forEach(b=>b.onclick=()=>{viewDay=+b.dataset.go;rToday();window.scrollTo(0,0)});
  $$('li[data-k]').forEach(li=>li.onclick=async ev=>{if(ev.target.closest('a'))return;const d=+li.dataset.d,k=li.dataset.k;if(qInfo(d,k))return openQuiz(d,k);if(aiInfo(d,k))return openAI(d,k);li.classList.toggle('ok');
    const {data,error}=await sb.rpc('toggle_task',{p_day:d,p_key:k});if(error){li.classList.toggle('ok');return err(error)}
    data.done?done.add(d+'|'+k):done.delete(d+'|'+k);await loadMe();rToday()});
  const s=$('#story');if(s)s.onclick=()=>openStory(Math.floor((viewDay==null?curDay():viewDay)/7));
  const sh=$('#share');if(sh)sh.onclick=shareProgress;
}
async function shareProgress(){const c=curDay(),n=tasks(c).filter(t=>isDone(c,t.k)).length;
  const body=T('progressTxt').replace('{d}',c+1).replace('{p}',planRow.title).replace('{n}',n).replace('{s}',me.streak).replace('{x}',me.xp);
  const {error}=await sb.from('posts').insert({body,kind:'result'});if(error)return err(error);toast(T('sharedOk'))}
function openStory(i){const e=plan.eps[i];const ms=isDone(i*7,'M'),lt=isDone(i*7,'Q');
  const s=sheet(`<div class="hero img" style="background:${e.c[0]}"><div class="sc"><svg viewBox="0 22 794 664">${e.scene||''}</svg></div><div class="ht"><small>${esc(e.topic||'')}</small><h1>${esc(e.t)}</h1></div></div>
   <p class="tale">${esc(e.story)}</p><div class="card"><h3>${T('mission')} (+50 XP)</h3><p>${esc(e.mission)}</p><label class="ck"><input type="checkbox" id="ms" ${ms?'checked':''}> ${T('missionDone')}</label></div>
   <div class="card"><h3>${T('secret')} (+20 XP)</h3><p>${esc(e.clue)}</p>${lt?`<p class="okt">${esc(e.letter)} ✓ ${T('saved')}</p>`:`<div class="lt"><input id="let" maxlength="1" autocomplete="off"><button class="cta2" id="lb">${T('check')}</button></div><p class="muted" id="lm"></p>`}</div>
   ${e.fact?`<div class="card"><p>${e.fact}</p><p><b>Say it in English:</b> ${esc(e.prompt)}</p></div>`:''}`);
  const tog=async k=>{const {data,error}=await sb.rpc('toggle_task',{p_day:i*7,p_key:k});if(error)return err(error);data.done?done.add(i*7+'|'+k):done.delete(i*7+'|'+k);await loadMe()};
  s.querySelector('#ms').onchange=()=>tog('M');
  const lb=s.querySelector('#lb');if(lb)lb.onclick=async()=>{const v=(s.querySelector('#let').value||'').trim().toUpperCase();if(v===e.letter){await tog('Q');openStory(i)}else s.querySelector('#lm').textContent=T('wrongLetter')};
}


// ================= QUIZZES =================
function openQuiz(d,k){const qi=qInfo(d,k);if(!qi)return;
  if(qi.passed)return sheet(`<div class="qres ok"><div class="big">✅</div><h3>${T('passed')}</h3><p>${T('bestScore')}: ${qi.best}/${qi.total}</p></div>`);
  if(qi.tries>=3)return sheet(`<div class="qres no"><div class="big">🔒</div><h3>${T('noTries')}</h3><p>${T('noTriesT')}</p></div>`);
  const qz=qi.q, qs=qz.v[qi.tries], pick=new Array(qs.length).fill(null); let plays=0;
  const title=k=='w'?T('quizWords'):k=='r'?T('quizRead'):T('quizListen');
  let h=`<h3>📝 ${title}</h3><p class="muted">${T('need90')}: ${qz.pass}/${qs.length} · ${T('tryN')} ${qi.tries+1}/3</p>`;
  if(k=='r')h+=`<div class="rtext">${esc(qz.text).replace(/\n/g,'<br>')}</div>`;
  if(k=='l')h+=`<div class="lplay"><button class="cta2" id="lp">▶ ${T('play')}</button><small class="muted" id="lpc">${T('plays')}: 0/3</small></div>`;
  h+=qs.map((q,i)=>`<div class="qq"><p><b>${i+1}.</b> ${esc(q.q)}</p>${q.o.map((o,j)=>`<button class="qo" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join('')}</div>`).join('');
  h+=`<button class="cta" id="qs" disabled>${T('submit')}</button><p class="muted c" id="qm">${T('answerAll')}</p>`;
  const s=sheet(h);
  s.querySelectorAll('.qo').forEach(b=>b.onclick=()=>{const i=+b.dataset.q;pick[i]=+b.dataset.o;s.querySelectorAll(`.qo[data-q="${i}"]`).forEach(x=>x.classList.toggle('on',x==b));
    const all=pick.every(x=>x!==null);s.querySelector('#qs').disabled=!all;s.querySelector('#qm').textContent=all?'':T('answerAll')});
  if(k=='l'){const lp=s.querySelector('#lp');
    if(!('speechSynthesis' in window)){lp.outerHTML=`<div class="rtext">${esc(qz.audio)}</div>`}
    else lp.onclick=()=>{if(plays>=3)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(qz.audio);u.lang='en-GB';u.rate=qz.rate||1;
      const v=speechSynthesis.getVoices().find(v=>/^en(-|_)GB/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;
      speechSynthesis.speak(u);plays++;s.querySelector('#lpc').textContent=`${T('plays')}: ${plays}/3`;if(plays>=3){lp.disabled=true}}}
  s.querySelector('#qs').onclick=async()=>{const b=s.querySelector('#qs');b.disabled=true;try{speechSynthesis.cancel()}catch(e){}
    const {data,error}=await sb.rpc('submit_quiz',{p_day:d,p_kind:k,p_answers:pick});if(error){b.disabled=false;return err(error)}
    delete QZ[planRow.id+'|'+d];await loadQuiz(d);
    if(data.passed){done.add(d+'|'+k);await loadMe()}
    s.querySelector('.sh-box').innerHTML=`<button class="sh-x">×</button><div class="qres ${data.passed?'ok':'no'}"><div class="big">${data.passed?'🎉':'💪'}</div><h3>${data.score}/${data.total}</h3>
      <p>${data.passed?T('passedT'):data.tries_left>0?T('failT').replace('{n}',data.need).replace('{t}',data.tries_left):T('noTriesT')}</p>
      ${!data.passed&&data.tries_left>0?`<button class="cta" id="again">${T('tryAgain')}</button>`:''}</div>`;
    s.querySelector('.sh-x').onclick=()=>{closeSheet();rToday()};const ag=s.querySelector('#again');if(ag)ag.onclick=()=>openQuiz(d,k);
    rToday()};
}


// ================= AI CHECK (writing & speaking) =================
let recog=null;
function aiFeedback(r){const c=r.corrections||[];return `<div class="qres ${r.passed?'ok':'no'}"><div class="big">${r.passed?'🎉':'💪'}</div><h3>${r.score}/10</h3>
  <p><b>${T('aiLevel')}: ${esc(r.level)}</b> · ${T('aiTarget')}: ${esc(r.target||me.level)}</p><p>${r.passed?T('aiPassT'):r.flagged?T('aiFlagT'):T('aiFailT')}</p></div>
  ${(r.strengths||[]).length?`<div class="card"><h3>👍 ${T('aiGood')}</h3>${r.strengths.map(x=>`<p>• ${esc(x)}</p>`).join('')}</div>`:''}
  ${c.length?`<div class="card"><h3>✏️ ${T('aiFix')}</h3>${c.map(x=>`<div class="fix"><p><s>${esc(x.original)}</s></p><p>✅ <b>${esc(x.corrected)}</b></p><p class="muted">${esc(x.explanation)}</p></div>`).join('')}</div>`:''}
  ${r.tip?`<div class="card"><h3>💡 ${T('aiTip')}</h3><p>${esc(r.tip)}</p>${r.tip_uz?`<p class="uz">🇺🇿 ${esc(r.tip_uz)}</p>`:''}</div>`:''}`}
async function openAI(d,k){const ai=aiInfo(d,k);const t=tasks(d).find(x=>x.k==k);const e=plan.eps[Math.floor(d/7)],j=d%7;
  if(ai.passed||ai.tries>=3){const {data}=await sb.from('ai_checks').select('*').eq('id',(ai.passed?(AC[planRow.id+'|'+d]||[]).filter(a=>a.kind==k&&a.passed).pop():ai.last).id).single();
    const s=sheet(data?aiFeedback({...data.feedback,score:data.score,level:data.level_est,target:data.level_target,passed:data.passed})+`<div class="card"><h3>${T('aiYour')}</h3><p class="ans">${esc(data.response)}</p></div>`:'');return}
  const min=(MINW[me.level]||MINW.B1)[k];
  let extra='';if(k=='x'&&e.essay&&(j==3||j==4))extra=`<p><b>${esc(Array.isArray(e.essay)?e.essay[0]:'Task')}:</b> ${esc(Array.isArray(e.essay)?e.essay[1]:e.essay)}</p>`;
  if(k=='s'&&e.cue&&(j==2||j==4))extra=`<p><b>${esc(e.cue[0])}</b></p>${e.cue[1].map(x=>`<p>• ${esc(x)}</p>`).join('')}`;
  let h=`<h3>🤖 ${k=='x'?T('aiWrite'):T('aiSpeak')}</h3><div class="card"><p>${esc(t.t)}</p>${extra}</div><p class="muted">${T('aiRules').replace('{m}',min).replace('{t}',3-ai.tries)}</p>`;
  if(k=='x')h+=`<textarea id="aw" class="aw" placeholder="${T('aiType')}"></textarea><p class="muted" id="wc">0 / ${min}</p>`;
  else h+=`<div class="rec"><button class="cta2" id="rb">🎙️ ${T('aiRec')}</button><span id="rt" class="muted">0:00</span></div><div id="tr" class="ans tr">${T('aiSay')}</div><p class="muted" id="wc">0 / ${min}</p>`;
  h+=`<button class="cta" id="as" disabled>${T('aiSend')}</button><p class="muted c" id="am"></p>`;
  const s=sheet(h);let text='',secs=0,t0=0,timer=null,on=false,finalTxt='';
  const upd=()=>{const n=text.trim().split(/\s+/).filter(Boolean).length;s.querySelector('#wc').textContent=`${n} / ${min}`;s.querySelector('#as').disabled=n<min||on};
  if(k=='x'){const a=s.querySelector('#aw');a.oninput=()=>{text=a.value;upd()};a.onpaste=ev=>{ev.preventDefault();toast(T('aiNoPaste'))}}
  else{const SR=window.SpeechRecognition||window.webkitSpeechRecognition,rb=s.querySelector('#rb');
    if(!SR){s.querySelector('#tr').textContent=T('aiNoMic');rb.disabled=true}
    else rb.onclick=()=>{if(on){on=false;try{recog.stop()}catch(x){}clearInterval(timer);rb.textContent='🎙️ '+T('aiRecAgain');upd();return}
      finalTxt='';text='';secs=0;t0=Date.now();on=true;rb.textContent='⏹ '+T('aiStop');s.querySelector('#as').disabled=true;
      timer=setInterval(()=>{secs=Math.round((Date.now()-t0)/1000);s.querySelector('#rt').textContent=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')},500);
      const start=()=>{recog=new SR();recog.lang='en-US';recog.continuous=true;recog.interimResults=true;
        recog.onresult=ev=>{let interim='';for(let i=ev.resultIndex;i<ev.results.length;i++){const r=ev.results[i];if(r.isFinal)finalTxt+=r[0].transcript+' ';else interim+=r[0].transcript}
          text=finalTxt+interim;s.querySelector('#tr').textContent=text||'…';upd()};
        recog.onerror=ev=>{if(ev.error=='not-allowed'){on=false;clearInterval(timer);toast(T('aiMicDenied'))}};
        recog.onend=()=>{if(on)try{start()}catch(x){}};recog.start()};
      try{start()}catch(x){toast(T('aiNoMic'))}}}
  s.querySelector('#as').onclick=async()=>{const b=s.querySelector('#as');b.disabled=true;s.querySelector('#am').textContent='⏳ '+T('aiWait');
    const {data,error}=await sb.functions.invoke('check-answer',{body:{day:d,kind:k,text:text.trim(),seconds:secs}});
    let r=data;if(error){try{r=await error.context.json()}catch(x){r={error:'server_error'}}}
    if(r.error){b.disabled=false;s.querySelector('#am').textContent=T('aiErr_'+r.error)!=='aiErr_'+r.error?T('aiErr_'+r.error).replace('{m}',r.min||min):T('error');return}
    delete QZ[planRow.id+'|'+d];await loadQuiz(d);if(r.passed){done.add(d+'|'+k);await loadMe()}
    s.querySelector('.sh-box').innerHTML=`<button class="sh-x">×</button>`+aiFeedback(r)+(!r.passed&&r.tries_left>0?`<button class="cta" id="again">${T('tryAgain').split(' (')[0]} · ${r.tries_left} ${T('triesLeft')}</button>`:'');
    s.querySelector('.sh-x').onclick=()=>{closeSheet();rToday()};const ag=s.querySelector('#again');if(ag)ag.onclick=()=>openAI(d,k);rToday()};
}


// ================= BATTLES =================
const BK={g:'⚙️',w:'🔤',r:'📖',l:'🎧'};
const bkName=k=>T('bk_'+k);
let bMode='open';
async function rBattles(){
  await sb.rpc('expire_battles');await loadMe();
  const {data,error}=await sb.from('battles').select('*,c:profiles!battles_challenger_fkey(nickname,avatar,level),o:profiles!battles_opponent_fkey(nickname,avatar,level)').or(`challenger.eq.${me.id},opponent.eq.${me.id}`).order('created_at',{ascending:false}).limit(60);
  if(error)return err(error);
  const open=(data||[]).filter(b=>['pending','active'].includes(b.status)),past=(data||[]).filter(b=>!['pending','active'].includes(b.status));
  let h=`<h2 class="pt">⚔️ ${T('battles')}</h2><div class="stats"><div><b>🪙 ${me.coins}</b><small>${T('coins')}</small></div><div><b>${me.xp}</b><small>XP</small></div><div><b>${me.battle_wins||0}–${me.battle_losses||0}</b><small>${T('bWL')}</small></div></div>
    <button class="cta" id="bnew">⚔️ ${T('bNew')}</button><p class="muted">${T('bHow')}</p>
    <div class="seg wide"><button data-m="open" class="${bMode=='open'?'on':''}">${T('bOpen')} (${open.length})</button><button data-m="past" class="${bMode=='past'?'on':''}">${T('bPast')}</button></div><div class="list">`;
  const list=bMode=='open'?open:past;
  h+=list.map(b=>{const mine=b.challenger===me.id,op=mine?b.o:b.c,myS=mine?b.c_submitted:b.o_submitted,myScore=mine?b.c_score:b.o_score,opScore=mine?b.o_score:b.c_score;
    let st='',btn='';
    if(b.status=='pending'){if(mine){st=T('bWaitAccept');btn=`<button class="chip" data-bc="${b.id}">${T('bCancel')}</button>`}else{st=T('bIncoming');btn=`<button class="cta sm" data-ba="${b.id}">${T('bAccept')}</button><button class="chip" data-bd="${b.id}">${T('bDecline')}</button>`}}
    else if(b.status=='active'){if(!myS){st=T('bYourTurn');btn=`<button class="cta sm" data-bp="${b.id}">▶ ${T('bPlay')}</button>`}else st=T('bWaitPlay')+` · ${myScore}`}
    else if(b.status=='done'){st=b.draw?'🤝 '+T('bDraw'):b.winner===me.id?'🏆 '+T('bWon')+` +${2*b.stake} ${b.stake_type}`:'💪 '+T('bLost');st+=` · ${myScore??'–'} : ${opScore??'–'}`}
    else st=T('b_'+b.status);
    return `<div class="row bt"><span>${av(op&&op.avatar,40)}</span><span class="nm"><b>${BK[b.kind]} ${esc(op&&op.nickname)}</b><small>${bkName(b.kind)} · ${b.level} · ${b.stake} ${b.stake_type=='coins'?'🪙':'XP'} · ${ago(b.created_at)}</small><small class="bst">${st}</small></span><span class="bbtn">${btn}</span></div>`}).join('')||`<p class="muted">${T('bNone')}</p>`;
  $('#main').innerHTML=h+'</div>';
  $$('.seg button').forEach(x=>x.onclick=()=>{bMode=x.dataset.m;rBattles()});
  $('#bnew').onclick=()=>newBattle();
  const act=async(fn,args,okmsg)=>{const {error}=await sb.rpc(fn,args);if(error)return err(error);if(okmsg)toast(okmsg);rBattles()};
  $$('[data-ba]').forEach(x=>x.onclick=()=>act('respond_battle',{p_id:+x.dataset.ba,p_accept:true},'⚔️'));
  $$('[data-bd]').forEach(x=>x.onclick=()=>act('respond_battle',{p_id:+x.dataset.bd,p_accept:false}));
  $$('[data-bc]').forEach(x=>x.onclick=()=>act('cancel_battle',{p_id:+x.dataset.bc}));
  $$('[data-bp]').forEach(x=>x.onclick=()=>playBattle(+x.dataset.bp));
}
async function newBattle(pre){let opp=pre||null,kind='g',stt='coins',stake=10;
  const s=sheet(`<h3>⚔️ ${T('bNew')}</h3><label>${T('bOpp')}</label><div id="bop"></div><input id="bq" placeholder="${T('searchPeople')}" autocapitalize="none"><div id="bres" class="list"></div>
    <label>${T('bType')}<div class="seg" id="bk">${['g','w','r','l'].map(k=>`<button data-k="${k}" class="${k==kind?'on':''}">${BK[k]} ${bkName(k)}</button>`).join('')}</div></label>
    <label>${T('bStake')}<div class="seg" id="bst"><button data-s="coins" class="on">🪙 ${T('coins')}</button><button data-s="xp">XP</button></div></label>
    <div class="row2"><input type="number" id="bam" value="10" min="5" max="200"><span class="muted" id="bmax"></span></div>
    <p class="muted">${T('bRules')}</p><button class="cta" id="bgo" disabled>${T('bSend')}</button>`);
  const lim=()=>stt=='coins'?[5,Math.min(100,me.coins)]:[10,Math.min(200,me.xp)];
  const upd=()=>{const [a,b]=lim();s.querySelector('#bmax').textContent=`${a}–${b}`;stake=+s.querySelector('#bam').value||0;s.querySelector('#bgo').disabled=!opp||stake<a||stake>b;
    s.querySelector('#bop').innerHTML=opp?`<div class="row">${av(opp.avatar,36)}<span class="nm"><b>${esc(opp.nickname)}</b><small>${opp.level}</small></span></div>`:''};
  s.querySelectorAll('#bk button').forEach(b=>b.onclick=()=>{kind=b.dataset.k;s.querySelectorAll('#bk button').forEach(x=>x.classList.toggle('on',x==b))});
  s.querySelectorAll('#bst button').forEach(b=>b.onclick=()=>{stt=b.dataset.s;s.querySelectorAll('#bst button').forEach(x=>x.classList.toggle('on',x==b));s.querySelector('#bam').value=stt=='coins'?10:20;upd()});
  s.querySelector('#bam').oninput=upd;
  let t;s.querySelector('#bq').oninput=e=>{clearTimeout(t);const q=e.target.value.trim().toLowerCase().replace(/[^a-z0-9_]/g,'');t=setTimeout(async()=>{const r=s.querySelector('#bres');if(q.length<2){r.innerHTML='';return}
    const {data}=await sb.from('profiles').select('id,nickname,avatar,level').ilike('nickname','%'+q+'%').neq('id',me.id).eq('blocked',false).limit(8);
    r.innerHTML=(data||[]).map(p=>`<button class="row" data-pick="${p.id}">${av(p.avatar,34)}<span class="nm"><b>${esc(p.nickname)}</b><small>${p.level}</small></span></button>`).join('');
    r.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{opp=data.find(x=>x.id==b.dataset.pick);r.innerHTML='';s.querySelector('#bq').value='';upd()})},300)};
  upd();
  s.querySelector('#bgo').onclick=async()=>{const b=s.querySelector('#bgo');b.disabled=true;const {error}=await sb.rpc('create_battle',{p_opponent:opp.id,p_kind:kind,p_stake_type:stt,p_stake:stake});
    if(error){b.disabled=false;return err(error)}closeSheet();toast('⚔️ '+T('bSent'));await loadMe();if(tab=='battles')rBattles();else go('battles')};
}
async function playBattle(id){
  const go2=sheet(`<div class="qres"><div class="big">⚔️</div><h3>${T('bReady')}</h3><p>${T('bReadyT')}</p><button class="cta" id="bstart">▶ ${T('bStart')}</button></div>`);
  go2.querySelector('#bstart').onclick=async()=>{const {data:q,error}=await sb.rpc('start_battle',{p_id:id});if(error)return err(error);
    const pick=new Array(q.questions.length).fill(null);let left=q.left,plays=0,sent=false;
    let h=`<div class="btimer"><div id="btb"></div><span id="btt"></span></div><h3>${BK[q.kind]} ${bkName(q.kind)} · ${q.level}</h3>`;
    if(q.text)h+=`<div class="rtext">${esc(q.text)}</div>`;
    if(q.audio)h+=`<div class="lplay"><button class="cta2" id="lp">▶ ${T('play')}</button><small class="muted" id="lpc">${T('plays')}: 0/2</small></div>`;
    h+=q.questions.map((x,i)=>`<div class="qq"><p><b>${i+1}.</b> ${esc(x.q)}</p>${x.o.map((o,j)=>`<button class="qo" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join('')}</div>`).join('');
    h+=`<button class="cta" id="bsub">${T('submit')}</button>`;
    const s=$('#sheet');s.querySelector('.sh-box').innerHTML=h;s.querySelector('.sh-bg').onclick=null;
    s.querySelectorAll('.qo').forEach(b=>b.onclick=()=>{const i=+b.dataset.q;pick[i]=+b.dataset.o;s.querySelectorAll(`.qo[data-q="${i}"]`).forEach(x=>x.classList.toggle('on',x==b))});
    if(q.audio){const lp=s.querySelector('#lp');if(!('speechSynthesis' in window))lp.outerHTML=`<div class="rtext">${esc(q.audio)}</div>`;
      else lp.onclick=()=>{if(plays>=2)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(q.audio);u.lang='en-GB';u.rate=q.rate||1;const v=speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u);plays++;s.querySelector('#lpc').textContent=`${T('plays')}: ${plays}/2`;if(plays>=2)lp.disabled=true}}
    const send=async()=>{if(sent)return;sent=true;clearInterval(tm);try{speechSynthesis.cancel()}catch(e){}
      const {data:r,error}=await sb.rpc('submit_battle',{p_id:id,p_answers:pick});if(error){sent=false;return err(error)}
      await loadMe();s.querySelector('.sh-box').innerHTML=`<button class="sh-x">×</button><div class="qres ok"><div class="big">⚔️</div><h3>${r.score}/${r.total}</h3><p>${T('bTime')}: ${(r.ms/1000).toFixed(1)}s</p><p>${T('bSubmitted')}</p></div>`;
      s.querySelector('.sh-x').onclick=()=>{closeSheet();rBattles()};s.querySelector('.sh-bg').onclick=()=>{closeSheet();rBattles()}};
    s.querySelector('#bsub').onclick=send;
    const tick=()=>{left--;const m=Math.max(0,left);s.querySelector('#btt').textContent=Math.floor(m/60)+':'+String(m%60).padStart(2,'0');s.querySelector('#btb').style.width=(100*m/q.limit)+'%';if(left<=0)send()};
    left++;tick();const tm=setInterval(tick,1000)};
}

// ================= RANKS =================
let rankMode='all';
async function rRanks(){
  $('#main').innerHTML=`<h2 class="pt">${T('ranks')}</h2><div class="seg wide">${[['all',T('allTime')],['week',T('thisWeek')],['friends',T('friends')]].map(([k,l])=>`<button data-m="${k}" class="${k==rankMode?'on':''}">${l}</button>`).join('')}</div><div id="rl" class="list"><p class="muted c">…</p></div>`;
  $$('.seg button').forEach(b=>b.onclick=()=>{rankMode=b.dataset.m;rRanks()});
  let rows=[];
  if(rankMode=='week'){const since=new Date(Date.now()-7*864e5).toISOString();const {data:tl}=await sb.from('task_log').select('user_id,xp').gte('created_at',since).limit(20000);
    const sum={};(tl||[]).forEach(r=>sum[r.user_id]=(sum[r.user_id]||0)+r.xp);const ids=Object.keys(sum).sort((a,b)=>sum[b]-sum[a]).slice(0,50);
    if(ids.length){const {data:ps}=await sb.from('profiles').select('id,nickname,avatar,level,streak,xp').in('id',ids);rows=(ps||[]).map(p=>({...p,score:sum[p.id]})).sort((a,b)=>b.score-a.score)}}
  else if(rankMode=='friends'){const {data:f}=await sb.from('follows').select('following').eq('follower',me.id);const ids=[me.id,...(f||[]).map(x=>x.following)];
    const {data:ps}=await sb.from('profiles').select('id,nickname,avatar,level,streak,xp').in('id',ids).order('xp',{ascending:false});rows=(ps||[]).map(p=>({...p,score:p.xp}))}
  else{const {data:ps}=await sb.from('profiles').select('id,nickname,avatar,level,streak,xp').order('xp',{ascending:false}).limit(50);rows=(ps||[]).map(p=>({...p,score:p.xp}))}
  if(rankMode=='friends'&&rows.length<=1){$('#rl').insertAdjacentHTML('afterend','<div id="ffbox"></div>');friendsCard($('#ffbox'))}
  $('#rl').innerHTML=rows.length?rows.map((p,i)=>`<button class="row ${p.id==me.id?'me':''}" data-u="${p.id}"><span class="rk">${i<3?['🥇','🥈','🥉'][i]:i+1}</span>${av(p.avatar,38)}<span class="nm"><b>${esc(p.nickname)}${p.id==me.id?` <small>(${T('you')})</small>`:''}</b><small>${p.level} · 🔥 ${p.streak}</small></span><span class="sc">${p.score.toLocaleString('en')} XP</span></button>`).join(''):`<p class="muted c">—</p>`;
  $$('[data-u]').forEach(b=>b.onclick=()=>openProfile(b.dataset.u));
}

// ================= COMMUNITY =================
let feedMode='all';
async function rFeed(){
  $('#main').innerHTML=`<h2 class="pt">${T('community')}</h2>${me.blocked?`<div class="warn">${T('blocked')}</div>`:`<div class="card comp"><textarea id="pt" maxlength="600" placeholder="${T('write')}"></textarea><div class="row2"><button class="chip" id="spr">📈 ${T('shareProgress')}</button><button class="cta sm" id="pb">${T('post')}</button></div></div>`}
   <div id="ffbox"></div><div class="seg wide">${[['all',T('everyone')],['following',T('following')]].map(([k,l])=>`<button data-m="${k}" class="${k==feedMode?'on':''}">${l}</button>`).join('')}</div><div id="fl"><p class="muted c">…</p></div>`;
  $$('.seg button').forEach(b=>b.onclick=()=>{feedMode=b.dataset.m;rFeed()});
  friendsCard($('#ffbox'));
  if(!me.blocked){$('#pb').onclick=async()=>{const v=$('#pt').value.trim();if(!v)return;const {error}=await sb.from('posts').insert({body:v});if(error)return err(error);rFeed()};
    $('#spr').onclick=async()=>{await shareProgress();rFeed()};}
  let q=sb.from('posts').select('*,profiles!posts_user_id_fkey(nickname,avatar,level),likes(count),comments(count),post_views(count)').order('created_at',{ascending:false}).limit(40);
  if(feedMode=='following'){const {data:f}=await sb.from('follows').select('following').eq('follower',me.id);q=q.in('user_id',[me.id,...(f||[]).map(x=>x.following)])}
  const [{data:posts,error},{data:mine}]=await Promise.all([q,sb.from('likes').select('post_id').eq('user_id',me.id)]);
  if(error)return err(error);const liked=new Set((mine||[]).map(x=>x.post_id));
  $('#fl').innerHTML=(posts||[]).length?posts.map(p=>postCard(p,liked.has(p.id))).join(''):`<p class="muted c">${T('noPosts')}</p>`;
  bindPosts();
}
function postCard(p,liked){const pr=p.profiles||{};return `<article class="post ${p.kind} ${p.hidden?'hid':''}" data-p="${p.id}" data-owner="${p.user_id}">
  <div class="ph"><button class="who" data-u="${p.user_id}">${av(pr.avatar,40)}<span><b>${esc(pr.nickname)}</b><small>${pr.level||''} · ${ago(p.created_at)}</small></span></button><button class="ib more" data-more="${p.id}" data-owner="${p.user_id}" data-hidden="${p.hidden}">⋯</button></div>
  ${p.hidden?`<p class="muted">${T('hiddenNote')}</p>`:''}<p class="pb">${esc(p.body)}</p>
  <div class="pa"><button class="lk ${liked?'on':''}" data-like="${p.id}">${liked?'❤️':'🤍'} ${(p.likes&&p.likes[0]&&p.likes[0].count)||0}</button><button data-cm="${p.id}">💬 ${(p.comments&&p.comments[0]&&p.comments[0].count)||0}</button><span class="vw" title="views">👁 ${(p.post_views&&p.post_views[0]&&p.post_views[0].count)||0}</span></div><div class="cms" id="cm${p.id}"></div></article>`}
let seenQ=new Set(),seenT=null;const seenDone=new Set();
function watchViews(){if(!('IntersectionObserver' in window))return;const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const el=e.target,id=+el.dataset.p;io.unobserve(el);
  if(el.dataset.owner!==me.id&&!seenDone.has(id)){seenQ.add(id);seenDone.add(id);clearTimeout(seenT);seenT=setTimeout(()=>{const ids=[...seenQ];seenQ.clear();sb.rpc('mark_views',{ids}).then(()=>{})},1200)}}})},{threshold:.6});
  $$('#fl .post').forEach(p=>io.observe(p))}
function bindPosts(){watchViews();
  $$('#fl [data-u]').forEach(b=>b.onclick=()=>openProfile(b.dataset.u));
  $$('[data-like]').forEach(b=>b.onclick=async()=>{const id=+b.dataset.like,on=b.classList.contains('on');
    const r=on?await sb.from('likes').delete().eq('post_id',id).eq('user_id',me.id):await sb.from('likes').insert({post_id:id});if(r.error)return err(r.error);
    const n=parseInt(b.textContent.replace(/\D/g,''))||0;b.classList.toggle('on');b.textContent=(on?'🤍 ':'❤️ ')+(n+(on?-1:1))});
  $$('[data-cm]').forEach(b=>b.onclick=()=>loadComments(+b.dataset.cm));
  $$('[data-more]').forEach(b=>b.onclick=()=>moreMenu('post',+b.dataset.more,b.dataset.owner,b.dataset.hidden=='true'));
}
async function loadComments(id){const box=$('#cm'+id);if(box.dataset.open){box.innerHTML='';delete box.dataset.open;return}box.dataset.open=1;
  const {data,error}=await sb.from('comments').select('*,profiles!comments_user_id_fkey(nickname,avatar)').eq('post_id',id).order('created_at');if(error)return err(error);
  box.innerHTML=(data||[]).map(c=>`<div class="cmt ${c.hidden?'hid':''}">${av(c.profiles&&c.profiles.avatar,28)}<div><b data-u="${c.user_id}">${esc(c.profiles&&c.profiles.nickname)}</b> <small class="muted">${ago(c.created_at)}</small>${c.hidden?` <small class="muted">· ${T('hiddenNote')}</small>`:''}<p>${esc(c.body)}</p></div><button class="ib more" data-cmore="${c.id}" data-owner="${c.user_id}" data-hidden="${c.hidden}">⋯</button></div>`).join('')
   +(me.blocked?'':`<div class="cin"><input maxlength="300" placeholder="${T('addComment')}" id="ci${id}"><button class="cta sm" data-cs="${id}">${T('send')}</button></div>`);
  box.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>openProfile(b.dataset.u));
  box.querySelectorAll('[data-cmore]').forEach(b=>b.onclick=()=>moreMenu('comment',+b.dataset.cmore,b.dataset.owner,b.dataset.hidden=='true',id));
  const cs=box.querySelector('[data-cs]');if(cs)cs.onclick=async()=>{const v=$('#ci'+id).value.trim();if(!v)return;const {error}=await sb.from('comments').insert({post_id:id,body:v});if(error)return err(error);const cb=document.querySelector('[data-cm="'+id+'"]');if(cb)cb.textContent='💬 '+((parseInt(cb.textContent.replace(/\D/g,''))||0)+1);delete box.dataset.open;loadComments(id)};
}
function moreMenu(type,id,owner,hidden,postId){const tbl=type=='post'?'posts':'comments';
  const opts=[];if(owner!==me.id)opts.push(['report',T('report')]);if(owner===me.id||isAdmin)opts.push(['del',T('del')]);if(isAdmin)opts.push(['hide',hidden?T('unhide'):T('hide')]);
  const s=sheet(`<div class="menu">${opts.map(([k,l])=>`<button data-o="${k}">${l}</button>`).join('')}</div>`);
  s.querySelectorAll('[data-o]').forEach(b=>b.onclick=async()=>{const o=b.dataset.o;let r;
    if(o=='report'){r=await sb.from('reports').insert({target:type,target_id:String(id)});if(!r.error)toast(T('reported'))}
    if(o=='del'){if(!confirm(T('confirmDel')))return;r=await sb.from(tbl).delete().eq('id',id)}
    if(o=='hide'){r=await sb.from(tbl).update({hidden:!hidden}).eq('id',id)}
    if(r&&r.error)return err(r.error);closeSheet();if(o!='report'){if(type=='comment'&&postId&&tab=='community'){const bx=$('#cm'+postId);delete bx.dataset.open;loadComments(postId)}else if(tab=='community')rFeed();else if(tab=='teacher')rTeacher()}});
}

// ================= PROFILE =================
function openProfile(id){if(id===me.id){go('profile');return}tab='profile';$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t=='profile'));window.scrollTo(0,0);rProfile(id)}
async function rProfile(id){
  $('#main').innerHTML='<p class="muted c">…</p>';const self=id===me.id;
  const since=new Date(Date.now()-400*864e5).toISOString();
  const [{data:p},{data:res},{data:fr},{data:fg},{data:tl}]=await Promise.all([sb.from('profiles').select('*').eq('id',id).single(),sb.from('results').select('*').eq('user_id',id).order('created_at',{ascending:false}),
    sb.from('follows').select('follower').eq('following',id),sb.from('follows').select('following').eq('follower',id),sb.from('task_log').select('created_at').eq('user_id',id).gte('created_at',since).limit(5000)]);
  if(!p)return;const iFollow=(fr||[]).some(x=>x.follower===me.id);
  const cnt={};(tl||[]).forEach(r=>{const k=new Date(r.created_at).toLocaleDateString('en-CA',{timeZone:'Asia/Tashkent'});cnt[k]=(cnt[k]||0)+1});
  let h=`<div class="pcard">${av(p.avatar,76)}<h2>${esc(p.nickname)}</h2><p class="muted">${p.level}${p.role=='admin'?' · '+T('teacher'):''}${p.blocked?' · ⛔':''}</p>${p.bio?`<p class="bio">${esc(p.bio)}</p>`:''}
   <div class="fl2"><button class="flb" id="flr"><b>${(fr||[]).length}</b> ${T('followers')}</button><button class="flb" id="flg"><b>${(fg||[]).length}</b> ${T('followingN')}</button></div>
   ${self?`<button class="cta2" id="edit">${T('editProfile')}</button>`:`<button class="${iFollow?'cta2':'cta'}" id="fol">${iFollow?T('unfollow'):T('follow')}</button><button class="cta2" id="chal">⚔️ ${T('bChallenge')}</button>`}
   ${!self&&isAdmin?`<button class="chip" id="adm">🛡 ${T('teacher')}</button>`:''}</div>
   <div class="stats"><div><b>${p.xp.toLocaleString('en')}</b><small>XP</small></div><div><b>🪙 ${p.coins}</b><small>${T('coins')}</small></div><div><b>🔥 ${p.streak}</b><small>${T('best')} ${p.best_streak}</small></div></div>
   <div id="scal"></div>
   <h3>${T('results')}</h3><div class="list">${(res||[]).map(r=>`<div class="row"><span class="nm"><b>${esc(r.title)}</b><small>${new Date(r.created_at).toLocaleDateString()}</small></span><span class="sc">${esc(r.score)}</span>${self||isAdmin?`<button class="ib" data-rd="${r.id}">×</button>`:''}</div>`).join('')||'<p class="muted">—</p>'}</div>
   ${self?`<div class="card"><h3>${T('addResult')}</h3><input id="rt" maxlength="60" placeholder="${T('resTitle')}"><input id="rs" maxlength="30" placeholder="${T('resScore')}"><button class="cta sm" id="ra">${T('add')}</button></div>`+settingsHtml():''}`;
  $('#main').innerHTML=h;streakCal($('#scal'),cnt,p);
  $('#flr').onclick=()=>peopleSheet(T('followers')+' · '+p.nickname,(fr||[]).map(x=>x.follower));
  $('#flg').onclick=()=>peopleSheet(T('followingN')+' · '+p.nickname,(fg||[]).map(x=>x.following));
  if(self){$('#edit').onclick=editProfile;$('#ra').onclick=async()=>{const t=$('#rt').value.trim(),s=$('#rs').value.trim();if(!t||!s)return;const {error}=await sb.from('results').insert({title:t,score:s});if(error)return err(error);
      if(confirm(T('shareProgress')+'?'))await sb.from('posts').insert({body:`📝 ${t}: ${s}`,kind:'result'});rProfile(id)};bindSettings();}
  else{$('#fol').onclick=async()=>{const r=iFollow?await sb.from('follows').delete().eq('follower',me.id).eq('following',id):await sb.from('follows').insert({following:id});if(r.error)return err(r.error);rProfile(id)};
    const a=$('#adm');if(a)a.onclick=()=>adminUser(p);$('#chal').onclick=()=>newBattle(p);}
  $$('[data-rd]').forEach(b=>b.onclick=async()=>{if(!confirm(T('confirmDel')))return;const {error}=await sb.from('results').delete().eq('id',+b.dataset.rd);if(error)return err(error);rProfile(id)});
}
function editProfile(){let pick=me.avatar,lvl=me.level;
  const s=sheet(`<h3>${T('editProfile')}</h3><label>${T('avatar')}<div class="avs">${AV.map((_,i)=>`<button type="button" data-a="a${i+1}" class="${me.avatar=='a'+(i+1)?'on':''}">${av('a'+(i+1),40)}</button>`).join('')}</div></label>
   <label>${T('bio')}<textarea id="bi" maxlength="140">${esc(me.bio||'')}</textarea></label><label>${T('level')}<div class="seg">${LEVELS.map(l=>`<button type="button" data-l="${l}" class="${l==me.level?'on':''}">${l}</button>`).join('')}</div></label><button class="cta" id="sv">${T('save')}</button>`);
  s.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{pick=b.dataset.a;s.querySelectorAll('[data-a]').forEach(x=>x.classList.toggle('on',x==b))});
  s.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lvl=b.dataset.l;s.querySelectorAll('[data-l]').forEach(x=>x.classList.toggle('on',x==b))});
  s.querySelector('#sv').onclick=async()=>{const {error}=await sb.rpc('update_me',{p_avatar:pick,p_bio:s.querySelector('#bi').value,p_level:lvl});if(error)return err(error);closeSheet();await loadMe();await loadPlan();rProfile(me.id)};}
function settingsHtml(){return `<div class="card"><h3>${T('settings')}</h3>
  <div class="setrow"><span>${T('language')}</span><div class="seg"><button data-lang="en" class="${lang=='en'?'on':''}">English</button><button data-lang="uz" class="${lang=='uz'?'on':''}">O‘zbekcha</button></div></div>
  <div class="setrow"><span>${T('theme')}</span><label class="sw"><input type="checkbox" id="dk" ${dark?'checked':''}><i></i></label></div>
  <div class="setrow col"><span>${T('reminder')}</span><small class="muted">${T('reminderT')}</small><div class="row2"><input type="time" id="rm" value="${ls.get('remind','17:00')}"><button class="cta sm" id="ics">${T('addCal')}</button></div></div>
  <div class="setrow col"><span>${T('install')}</span><small class="muted">${T('installT')}</small></div>
  <button class="cta2" id="so">${T('signout')}</button></div>`}
function addReminders(){const [hh,mm]=ls.get('remind','17:00').split(':');const p=n=>String(n).padStart(2,'0');const ev=[];
    for(let i=0;i<90;i++){const d=new Date();d.setDate(d.getDate()+i);const f=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate());
      ev.push(`BEGIN:VEVENT\r\nUID:st-eng-${f}@sherzodteacher\r\nDTSTAMP:${f}T000000\r\nDTSTART:${f}T${hh}${mm}00\r\nDURATION:PT30M\r\nSUMMARY:English time! Open SherzodTeacher English\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:English time!\r\nTRIGGER:PT0M\r\nEND:VALARM\r\nEND:VEVENT`)}
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//SherzodTeacher//English//EN\r\n${ev.join('\r\n')}\r\nEND:VCALENDAR\r\n`],{type:'text/calendar'}));a.download='english-reminders.ics';document.body.appendChild(a);a.click();a.remove();ls.set('remindSet:'+me.id,'1')}
function reminderPrompt(){
  if(!me||ls.get('remindSet:'+me.id,'')==='1'||window._rpShown)return;
  if($('#sheet').classList.contains('on')){setTimeout(reminderPrompt,4000);return}
  window._rpShown=true;
  const s=sheet(`<div class="rp"><div class="rp-i">⏰</div>
   <h3>Har kuni eslatma o‘rnating!</h3><p>Har kuni bir xil vaqtda o‘qisangiz, natija tezroq bo‘ladi. Vaqtni tanlang va tugmani bosing: telefoningiz har kuni sizga eslatadi.</p>
   <h3 class="en">Set a daily reminder!</h3><p class="en">Studying at the same time every day works best. Pick a time and tap the button: your phone will remind you every day.</p>
   <input type="time" id="rpt" value="${ls.get('remind','17:00')}">
   <button class="cta" id="rpa">📅 Eslatmalarni kalendarga qo‘shish<br><small>Add reminders to my calendar</small></button>
   <div class="row2"><button class="link" id="rpl">Keyinroq · Later</button><button class="link" id="rpd">O‘rnatganman · I’ve already set it</button></div></div>`);
  s.querySelector('#rpt').onchange=e=>ls.set('remind',e.target.value||'17:00');
  s.querySelector('#rpa').onclick=()=>{ls.set('remind',s.querySelector('#rpt').value||'17:00');addReminders();closeSheet();toast('✅ '+T('ok'))};
  s.querySelector('#rpl').onclick=closeSheet;
  s.querySelector('#rpd').onclick=()=>{ls.set('remindSet:'+me.id,'1');closeSheet()};
}

// ================= NOTIFICATIONS =================
const VAPID_PUB='BG-XFmA5myCOIDsAqyAza8heDnQ252cBWcSzaIwzbLjJuJVlImaWmnrzIjr8SGCePcQEVNWjXiwmeTetTbsCnK8';
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
function b64u(s){const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))}
async function ensurePush(){try{if(!pushOK()||Notification.permission!=='granted')return false;const reg=await navigator.serviceWorker.ready;
  let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID_PUB)});
  const j=sub.toJSON();const {error}=await sb.rpc('save_push',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});return !error}catch(e){console.error(e);return false}}
function notifPrompt(){if(!me||window._npShown)return;
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if(!pushOK()){if(ios&&!standalone){window._npShown=true;sheet(`<div class="rp"><div class="rp-i">🔔</div><h3>Bildirishnomalar uchun</h3><p>iPhone’da avval ilovani bosh ekranga qo‘shing: Ulashish → «Bosh ekranga qo‘shish». Keyin ilovani belgidan oching.</p><h3 class="en">To get notifications</h3><p class="en">On iPhone, first add the app to your Home Screen: Share → Add to Home Screen. Then open it from the icon.</p><button class="cta" id="npl">OK</button></div>`).querySelector('#npl').onclick=closeSheet}return}
  if(Notification.permission==='granted'){ensurePush();return}
  window._npShown=true;const denied=Notification.permission==='denied';
  const s=sheet(`<div class="rp"><div class="rp-i">🔔</div><h3>Bildirishnomalarga ruxsat bering!</h3><p>Ustozning yangiliklari, postlari va «Kun yulduzi» telefoningizga darhol keladi.</p>
    <h3 class="en">Allow notifications!</h3><p class="en">Your teacher’s news, posts and the Star of the day will come straight to your phone.</p>
    ${denied?`<div class="card"><p><b>Bildirishnomalar bloklangan · Notifications are blocked</b></p><p>Chrome: ⋮ → Sozlamalar → Sayt sozlamalari → Bildirishnomalar → <b>sherzodteacher-uz.github.io</b> → Ruxsat berish.</p><p class="en">Chrome: ⋮ → Settings → Site settings → Notifications → <b>sherzodteacher-uz.github.io</b> → Allow. If you installed the app: long-press its icon → App info → Notifications → On.</p></div><button class="cta" id="npl">OK</button>`
    :`<button class="cta" id="npa">🔔 Ruxsat berish<br><small>Allow notifications</small></button><button class="link" id="npl">Keyinroq · Later</button>`}</div>`);
  s.querySelector('#npl').onclick=closeSheet;
  const a=s.querySelector('#npa');if(a)a.onclick=async()=>{a.disabled=true;let r='default';try{r=await Notification.requestPermission()}catch(e){}
    if(r==='granted'){const ok=await ensurePush();closeSheet();toast(ok?'✅ 🔔':T('error'))}else{closeSheet()}};
}
function bindSettings(){
  $$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;ls.set('lang',lang);boot().then(()=>go('profile'))});
  $('#dk').onchange=e=>{dark=e.target.checked;ls.set('dark',dark?'1':'0');applyTheme();$('#thm').innerHTML=dark?ICON.sun:ICON.moon};
  $('#rm').onchange=e=>ls.set('remind',e.target.value||'17:00');
  $('#ics').onclick=addReminders;
  $('#so').onclick=async()=>{await sb.auth.signOut();me=null;plan=null;planRow=null;authScreen('in')};
}


// ================= PEOPLE =================
async function myFollowing(){const {data}=await sb.from('follows').select('following').eq('follower',me.id);return new Set((data||[]).map(x=>x.following))}
function personRow(p,following,why){return `<div class="row prow" data-u="${p.id}">${av(p.avatar,40)}<span class="nm"><b>${esc(p.nickname)}</b><small>${why||(p.level+' · 🔥 '+p.streak+' · '+p.xp+' XP')}</small></span>${p.id===me.id?'':`<button class="${following.has(p.id)?'chip':'cta sm'}" data-f="${p.id}">${following.has(p.id)?T('unfollow'):T('follow')}</button>`}</div>`}
function bindPeople(root,following,after){
  root.querySelectorAll('.prow').forEach(r=>r.onclick=ev=>{if(ev.target.closest('[data-f]'))return;closeSheet();openProfile(r.dataset.u)});
  root.querySelectorAll('[data-f]').forEach(b=>b.onclick=async ev=>{ev.stopPropagation();const id=b.dataset.f,on=following.has(id);b.disabled=true;
    const r=on?await sb.from('follows').delete().eq('follower',me.id).eq('following',id):await sb.from('follows').insert({following:id});b.disabled=false;if(r.error)return err(r.error);
    on?following.delete(id):following.add(id);b.className=on?'cta sm':'chip';b.textContent=on?T('follow'):T('unfollow');if(after)after()});}
async function peopleSheet(title,ids){
  const s=sheet(`<h3>${esc(title)}</h3><div class="list" id="pl"><p class="muted">…</p></div>`);
  if(!ids.length){s.querySelector('#pl').innerHTML=`<p class="muted">${T('noOne')}</p>`;return}
  const [{data},following]=await Promise.all([sb.from('profiles').select('id,nickname,avatar,level,streak,xp').in('id',ids.slice(0,300)),myFollowing()]);
  s.querySelector('#pl').innerHTML=(data||[]).sort((a,b)=>b.xp-a.xp).map(p=>personRow(p,following)).join('');bindPeople(s,following);}
async function suggestions(){
  const following=await myFollowing();
  const since=new Date(Date.now()-14*864e5).toISOString().slice(0,10);
  const [{data:ps},{data:fof}]=await Promise.all([
    sb.from('profiles').select('id,nickname,avatar,level,streak,xp,last_active,role').order('last_active',{ascending:false,nullsFirst:false}).limit(300),
    following.size?sb.from('follows').select('follower,following').in('follower',[...following]).limit(3000):{data:[]}]);
  const mutual={};(fof||[]).forEach(f=>{if(f.following!==me.id&&!following.has(f.following))mutual[f.following]=(mutual[f.following]||0)+1});
  const out=(ps||[]).filter(p=>p.id!==me.id&&!following.has(p.id)).map(p=>{let sc=0,why=[];
    if(p.role=='admin'){sc+=50;why.push(T('yourTeacher'))}
    if(mutual[p.id]){sc+=mutual[p.id]*4;why.push(mutual[p.id]+' '+(mutual[p.id]==1&&lang=='en'?'mutual friend':T('mutual')))}
    if(p.level==me.level){sc+=3;why.push(T('sameLevel')+' '+p.level)}
    if(p.last_active&&p.last_active>=since){sc+=2;if(p.streak>=3)why.push('🔥 '+p.streak)}
    sc+=Math.min(p.xp,3000)/1000;return {p,sc,why:why.join(' · ')||p.level}}).sort((a,b)=>b.sc-a.sc).slice(0,10);
  return {list:out,following}}
async function friendsCard(box){
  box.innerHTML=`<div class="card ff"><h3>👋 ${T('findFriends')}</h3><input id="fsq" placeholder="${T('searchPeople')}" autocapitalize="none"><div id="fsr" class="list"></div><div class="sugg" id="sug"><p class="muted">…</p></div></div>`;
  const {list,following}=await suggestions();const sg=box.querySelector('#sug');
  sg.innerHTML=list.length?list.map(({p,why})=>`<div class="sc1 prow" data-u="${p.id}">${av(p.avatar,52)}<b>${esc(p.nickname)}</b><small>${esc(why)}</small><button class="cta sm" data-f="${p.id}">${T('follow')}</button></div>`).join(''):`<p class="muted">${T('noOne')}</p>`;
  bindPeople(sg,following);
  let t;box.querySelector('#fsq').oninput=e=>{clearTimeout(t);const q=e.target.value.trim().toLowerCase().replace(/[^a-z0-9_]/g,'');t=setTimeout(async()=>{const r=box.querySelector('#fsr');if(q.length<2){r.innerHTML='';return}
    const {data}=await sb.from('profiles').select('id,nickname,avatar,level,streak,xp').ilike('nickname','%'+q+'%').order('xp',{ascending:false}).limit(10);
    r.innerHTML=(data||[]).map(p=>personRow(p,following)).join('')||`<p class="muted">${T('noOne')}</p>`;bindPeople(r,following)},300)};}


// ================= STREAK CALENDAR =================
const tzDay=d=>d.toLocaleDateString('en-CA',{timeZone:'Asia/Tashkent'});
const addDays=(k,n)=>{const d=new Date(k+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const dow=k=>new Date(k+'T12:00:00Z').getUTCDay();
function streakInfo(cnt){const today=tzDay(new Date());let d=today;if((cnt[d]||0)<3)d=addDays(d,-1);let n=0,start=null,guard=0;
  while(guard++<420){if((cnt[d]||0)>=3){n++;start=d}else if(dow(d)!==0)break;d=addDays(d,-1)}
  const inRun=new Set();if(start){let x=start;while(x<=today){if((cnt[x]||0)>=3||dow(x)===0)inRun.add(x);x=addDays(x,1)}}
  return {n,start,today,inRun,todayDone:(cnt[today]||0)>=3}}
function streakCal(el,cnt,p){const si=streakInfo(cnt);
  const fmt=k=>{const d=new Date(k+'T12:00:00Z');return lang=='uz'?`${d.getUTCDate()}-${T('mon'+d.getUTCMonth())}, ${d.getUTCFullYear()}`:d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})};
  let ym=si.today.slice(0,7);const joined=tzDay(new Date(p.created_at));const first=(p.start_date||p.created_at||si.today).slice(0,7);
  const draw=()=>{const [y,m]=ym.split('-').map(Number);const d1=`${ym}-01`;const days=new Date(Date.UTC(y,m,0)).getUTCDate();const off=(dow(d1)+6)%7;
    let g='';for(let i=0;i<off;i++)g+='<i class="e"></i>';
    for(let i=1;i<=days;i++){const k=`${ym}-${String(i).padStart(2,'0')}`;const v=cnt[k]||0;let c=k>si.today?'fu':v>=3?'ok':v>0?'pt':k<joined?'pre':dow(k)===0?'sun':k<si.today?'miss':'';
      if(si.inRun.has(k))c+=' run';if(k===si.today)c+=' td';
      g+=`<i class="${c}" title="${k}: ${v}">${v>=3?'🔥':''}<b>${i}</b></i>`}
    el.innerHTML=`<div class="scal card"><div class="sch"><div><b class="big">🔥 ${si.n}</b> <span>${si.n==1?T('dayStreak1'):T('dayStreakN')}</span>
        <small class="muted">${si.start?T('since')+' '+fmt(si.start):T('noStreak')}${si.n&&!si.todayDone&&dow(si.today)!==0?' · ⏳ '+T('todayLeft'):''}</small>
        <small class="muted">🏅 ${T('best')}: ${p.best_streak} · ${T('memberSince')} ${fmt(p.created_at.slice(0,10))}</small></div></div>
      <div class="scn"><button class="ib" id="scp" ${ym<=first?'disabled':''}>‹</button><b>${T('mon'+(m-1))} ${y}</b><button class="ib" id="scx" ${ym>=si.today.slice(0,7)?'disabled':''}>›</button></div>
      <div class="scg">${[1,2,3,4,5,6,0].map(w=>`<u>${T('wd'+w)}</u>`).join('')}${g}</div>
      <div class="scl"><span><i class="ok"></i>${T('lgDone')}</span><span><i class="pt"></i>${T('lgPart')}</span><span><i class="sun"></i>${T('lgSun')}</span></div></div>`;
    el.querySelector('#scp').onclick=()=>{ym=addDays(d1,-1).slice(0,7);draw()};el.querySelector('#scx').onclick=()=>{ym=addDays(d1,days).slice(0,7);draw()}};
  draw()}

// ================= NEWS =================
async function newsBadge(){const [n,a]=await Promise.all([sb.from('news').select('id').order('id',{ascending:false}).limit(1),sb.from('notifs').select('id').order('id',{ascending:false}).limit(1)]);
  const lastN=n.data&&n.data[0]?n.data[0].id:0,lastA=a.data&&a.data[0]?a.data[0].id:0;
  NEWN=lastN>+ls.get('newsSeen:'+me.id,'0');NEWA=lastA>+ls.get('actSeen:'+me.id,'0');const nb=$('#nb');if(nb)nb.classList.toggle('on',NEWN||NEWA)}
let NEWN=false,NEWA=false,bellTab=null;
async function openNews(which){bellTab=typeof which=='string'?which:(bellTab||(NEWA&&!NEWN?'act':NEWN&&!NEWA?'news':'act'));
  const [nr,ar]=await Promise.all([sb.from('news').select('*').order('created_at',{ascending:false}).limit(30),
    sb.from('notifs').select('*,a:profiles!notifs_actor_fkey(nickname,avatar)').order('id',{ascending:false}).limit(50)]);
  const data=nr.data||[],act=ar.data||[];const seenA=+ls.get('actSeen:'+me.id,'0');
  if(bellTab=='news'&&data[0])ls.set('newsSeen:'+me.id,String(data[0].id));
  if(bellTab=='act'&&act[0])ls.set('actSeen:'+me.id,String(act[0].id));
  const dot=x=>x?' <i class="dot"></i>':'';
  let h=`<h3>${ICON.bell} ${T('notifs')}</h3><div class="seg wide"><button data-bt="act" class="${bellTab=='act'?'on':''}">${T('activity')}${dot(NEWA&&bellTab!='act')}</button><button data-bt="news" class="${bellTab=='news'?'on':''}">${T('news')}${dot(NEWN&&bellTab!='news')}</button></div>`;
  if(bellTab=='act')h+=act.map(x=>{const nm=`<b>${esc(x.a&&x.a.nickname)}</b>`;if(x.kind=='streak')return `<button class="row act${x.id>seenA?' new':''}" data-ak="streak"><span class="av" style="width:40px;height:40px;font-size:22px;background:#FFE3B3">🔥</span><span class="nm"><span>${T('actStreak').replace('{n}',esc(x.snippet||''))}</span><small>${ago(x.created_at)}</small></span></button>`;
      const txt=x.kind=='follow'?T('actFollow'):x.kind=='like'?T('actLike'):T('actComment');
      return `<button class="row act${x.id>seenA?' new':''}" data-ak="${x.kind}" data-au="${x.actor}" data-ap="${x.post_id||''}">${av(x.a&&x.a.avatar,40)}<span class="nm"><span>${x.kind=='follow'?'👤':x.kind=='like'?'❤️':'💬'} ${nm} ${txt}</span>${x.snippet?`<small>“${esc(x.snippet)}”</small>`:''}<small>${ago(x.created_at)}</small></span></button>`}).join('')||`<p class="muted">${T('noAct')}</p>`;
  else h+=data.map(n=>`<div class="news"><small class="muted">${new Date(n.created_at).toLocaleDateString()}</small><h4>${esc(n.title)}</h4><p>${esc(n.body)}</p>${isAdmin?`<button class="link" data-nd="${n.id}">${T('del')}</button>`:''}</div>`).join('')||`<p class="muted">${T('noNews')}</p>`;
  const s=sheet(h);newsBadge();
  s.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>openNews(b.dataset.bt));
  s.querySelectorAll('[data-ak]').forEach(b=>b.onclick=()=>{closeSheet();if(b.dataset.ak=='streak')go('today');else if(b.dataset.ak=='follow')rProfile(b.dataset.au);else{go('community');setTimeout(()=>{const p=document.querySelector(`[data-p="${b.dataset.ap}"]`);if(p){p.scrollIntoView({block:'center'});p.classList.add('flash')}},900)}});
  s.querySelectorAll('[data-nd]').forEach(b=>b.onclick=async()=>{if(!confirm(T('confirmDel')))return;const {error}=await sb.from('news').delete().eq('id',+b.dataset.nd);if(error)return err(error);openNews('news')});}

// ================= TEACHER =================
let tMode='students';
async function rTeacher(){if(!isAdmin)return go('today');
  $('#main').innerHTML=`<h2 class="pt">${T('teacher')}</h2><div class="seg wide sm">${['students','quizzes','ai','reports','news','plans','badwords'].map(k=>`<button data-m="${k}" class="${k==tMode?'on':''}">${T(k)}</button>`).join('')}</div><div id="tb"><p class="muted c">…</p></div>`;
  $$('.seg button').forEach(b=>b.onclick=()=>{tMode=b.dataset.m;rTeacher()});const tb=$('#tb');
  if(tMode=='students'){const {data}=await sb.from('profiles').select('*').order('last_active',{ascending:false,nullsFirst:false}).limit(500);
    const draw=f=>{tb.querySelector('.list').innerHTML=(data||[]).filter(p=>p.nickname.includes(f)).map(p=>`<button class="row" data-a="${p.id}">${av(p.avatar,38)}<span class="nm"><b>${esc(p.nickname)}${p.blocked?' ⛔':''}</b><small>${p.level} · ${esc(p.plan_id)} · ${T('lastActive')}: ${p.last_active||T('never')}</small></span><span class="sc">${p.xp} XP<br><small>🔥${p.streak}</small></span></button>`).join('');
      tb.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>adminUser(data.find(x=>x.id==b.dataset.a)))};
    tb.innerHTML=`<input id="sq" placeholder="${T('search')}"><p class="muted">${(data||[]).length} ${T('students').toLowerCase()}</p><div class="list"></div>`;draw('');$('#sq').oninput=e=>draw(e.target.value.toLowerCase().trim());}
  if(tMode=='ai'){const [{data:st},{data,error}]=await Promise.all([sb.from('app_settings').select('ai_enabled').eq('id',1).maybeSingle(),sb.from('ai_checks').select('*,profiles(nickname,avatar)').order('created_at',{ascending:false}).limit(100)]);if(error)return err(error);
    const on=!!(st&&st.ai_enabled);
    tb.innerHTML=`<div class="card"><div class="setrow"><span>🤖 ${T('aiSwitch')}</span><label class="sw"><input type="checkbox" id="aion" ${on?'checked':''}><i></i></label></div><p class="muted">${T('aiSwitchT')}</p><button class="cta2" id="aitest">${T('aiTest')}</button><p class="muted" id="aitr"></p></div>
      <p class="muted">${T('aiLatest')}</p><div class="list">${(data||[]).map(a=>`<button class="row" data-ai="${a.id}"><span>${av(a.profiles&&a.profiles.avatar,34)}</span><span class="nm"><b>${esc(a.profiles&&a.profiles.nickname)}${a.flagged?' ⚠️':''}</b><small>${a.kind=='x'?T('tWrite').split(' ·')[0]:T('tSpeak').split(' ·')[0]} · ${T('day')} ${a.day+1} · ${a.words} ${T('aiWords')} · ${ago(a.created_at)}${a.overridden?' · ✋':''}</small></span><span class="sc ${a.passed?'qok':'qno'}">${a.score}/10<br><small>${esc(a.level_est||'')} ${a.passed?'✅':'❌'}</small></span></button>`).join('')||'<p class="muted">—</p>'}</div>`;
    $('#aion').onchange=async ev=>{const {error}=await sb.rpc('admin_set_ai',{b:ev.target.checked});if(error){ev.target.checked=!ev.target.checked;return err(error)}AI_ON=ev.target.checked;for(const k in QZ)delete QZ[k];toast(T('ok'))};
    $('#aitest').onclick=async()=>{$('#aitr').textContent='⏳';const {data,error}=await sb.functions.invoke('check-answer',{body:{test:true}});let r=data;if(error){try{r=await error.context.json()}catch(x){r={error:'server_error'}}}
      $('#aitr').textContent=r&&r.ok?'✅ '+T('aiTestOk')+' ('+r.model+')':'❌ '+(r&&r.error=='not_configured'?T('aiNoKey'):(r&&(r.error||r.detail))||T('error'))};
    tb.querySelectorAll('[data-ai]').forEach(b=>b.onclick=()=>{const a=data.find(x=>x.id==b.dataset.ai);const f=a.feedback||{};
      const sh=sheet(`<h3>${esc(a.profiles&&a.profiles.nickname)} · ${T('day')} ${a.day+1}</h3>${a.flagged?`<div class="warn">⚠️ ${T('aiFlagged')}</div>`:''}<div class="card"><p class="muted">${esc(a.task)}</p></div><div class="card"><h3>${T('aiYour')} (${a.words} ${T('aiWords')}${a.seconds?', '+a.seconds+'s':''})</h3><p class="ans">${esc(a.response)}</p></div>`+aiFeedback({...f,score:a.score,level:a.level_est,target:a.level_target,passed:a.passed})+
        `<div class="row2"><button class="cta sm" id="ovp">✅ ${T('aiMarkPass')}</button><button class="chip" id="ovf">❌ ${T('aiMarkFail')}</button></div>`);
      const ov=async p=>{const {error}=await sb.rpc('admin_ai_override',{cid:a.id,p});if(error)return err(error);toast(T('ok'));closeSheet();rTeacher()};sh.querySelector('#ovp').onclick=()=>ov(true);sh.querySelector('#ovf').onclick=()=>ov(false)});}
  if(tMode=='quizzes'){const {data,error}=await sb.from('quiz_attempts').select('*,profiles(nickname,avatar)').order('created_at',{ascending:false}).limit(150);if(error)return err(error);
    const nm={w:T('tWords'),r:T('tRead').split(' ·')[0],l:T('tListen').split(' ·')[0]};
    tb.innerHTML=`<p class="muted">${T('lastAttempts')}</p><div class="list">${(data||[]).map(a=>`<div class="row"><span>${av(a.profiles&&a.profiles.avatar,34)}</span><span class="nm"><b>${esc(a.profiles&&a.profiles.nickname)}</b><small>${esc(a.plan_id)} · ${T('day')} ${a.day+1} · ${nm[a.kind]} · ${T('tryN')} ${a.variant+1} · ${ago(a.created_at)}</small></span><span class="sc ${a.passed?'qok':'qno'}">${a.score}/${a.total}<br><small>${a.passed?'✅':'❌'}</small></span></div>`).join('')||'<p class="muted">—</p>'}</div>`;}
  if(tMode=='reports'){const {data}=await sb.from('reports').select('*,profiles!reports_user_id_fkey(nickname)').eq('done',false).order('created_at',{ascending:false});
    const pid=(data||[]).filter(r=>r.target=='post').map(r=>+r.target_id),cid=(data||[]).filter(r=>r.target=='comment').map(r=>+r.target_id);
    const [{data:ps},{data:cs}]=await Promise.all([pid.length?sb.from('posts').select('id,body,user_id,hidden,profiles!posts_user_id_fkey(nickname)').in('id',pid):{data:[]},cid.length?sb.from('comments').select('id,body,user_id,hidden,profiles!comments_user_id_fkey(nickname)').in('id',cid):{data:[]}]);
    const get=r=>(r.target=='post'?ps:cs).find(x=>x.id==+r.target_id);
    tb.innerHTML=(data||[]).length?data.map(r=>{const t=get(r);return `<div class="card rep"><small class="muted">${r.target} · ${T('report')}: ${esc(r.profiles&&r.profiles.nickname)} · ${ago(r.created_at)}</small><p><b>${esc(t&&t.profiles&&t.profiles.nickname||'?')}:</b> ${t?esc(t.body):'(deleted)'}</p>
      <div class="row2">${t?`<button class="chip" data-h="${r.target}|${t.id}|${t.hidden}">${t.hidden?T('unhide'):T('hide')}</button><button class="chip" data-x="${r.target}|${t.id}">${T('del')}</button>`:''}<button class="cta sm" data-done="${r.id}">${T('markDone')}</button></div></div>`}).join(''):`<p class="muted c">${T('noReports')}</p>`;
    tb.querySelectorAll('[data-h]').forEach(b=>b.onclick=async()=>{const [ty,id,h]=b.dataset.h.split('|');const {error}=await sb.from(ty=='post'?'posts':'comments').update({hidden:h!='true'}).eq('id',+id);if(error)return err(error);rTeacher()});
    tb.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{if(!confirm(T('confirmDel')))return;const [ty,id]=b.dataset.x.split('|');const {error}=await sb.from(ty=='post'?'posts':'comments').delete().eq('id',+id);if(error)return err(error);rTeacher()});
    tb.querySelectorAll('[data-done]').forEach(b=>b.onclick=async()=>{const {error}=await sb.from('reports').update({done:true}).eq('id',+b.dataset.done);if(error)return err(error);rTeacher()});}
  if(tMode=='news'){tb.innerHTML=`<div class="card"><h3>${T('postNews')}</h3><input id="nt" maxlength="80" placeholder="${T('title')}"><textarea id="nx" placeholder="${T('text')}"></textarea><button class="cta" id="np">${T('postNews')}</button></div>`;
    $('#np').onclick=async()=>{const t=$('#nt').value.trim(),x=$('#nx').value.trim();if(!t||!x)return;const {error}=await sb.from('news').insert({title:t,body:x});if(error)return err(error);toast(T('ok'));$('#nt').value=$('#nx').value='';newsBadge()};}
  if(tMode=='plans'){const {data}=await sb.from('plans').select('*').order('kind');
    tb.innerHTML=`<div class="list">${(data||[]).map(p=>`<div class="row"><span class="nm"><b>${esc(p.title)}</b><small>${p.id} · ${p.kind} · ${p.days} ${T('days')}</small></span></div>`).join('')}</div>
      <div class="card"><h3>${T('addPlan')}</h3><input id="pi" placeholder="${T('planId')}"><input id="pti" placeholder="${T('planTitle')}"><input id="ps" placeholder="${T('planSrc')}"><input id="pd" type="number" value="91" placeholder="${T('planDays')}"><button class="cta" id="pa">${T('add')}</button></div>`;
    $('#pa').onclick=async()=>{const {error}=await sb.rpc('admin_add_plan',{p_id:$('#pi').value.trim(),p_title:$('#pti').value.trim(),p_src:$('#ps').value.trim(),p_days:+$('#pd').value||91});if(error)return err(error);toast(T('ok'));rTeacher()};}
  if(tMode=='badwords'){const {data}=await sb.from('badwords').select('word').order('word');
    tb.innerHTML=`<div class="card"><h3>${T('addWord')}</h3><div class="row2"><input id="bw"><button class="cta sm" id="ba">${T('add')}</button></div><div class="tags">${(data||[]).map(w=>`<button class="chip" data-w="${esc(w.word)}">${esc(w.word)} ×</button>`).join('')}</div></div>`;
    $('#ba').onclick=async()=>{const w=$('#bw').value.trim().toLowerCase();if(!w)return;const {error}=await sb.from('badwords').insert({word:w});if(error)return err(error);rTeacher()};
    tb.querySelectorAll('[data-w]').forEach(b=>b.onclick=async()=>{const {error}=await sb.from('badwords').delete().eq('word',b.dataset.w);if(error)return err(error);rTeacher()});}
}
async function adminUser(p){const {data:pl}=await sb.from('plans').select('id,title').order('kind');
  const s=sheet(`<div class="pcard">${av(p.avatar,60)}<h2>${esc(p.nickname)}</h2><p class="muted">${p.level} · ${p.xp} XP · 🔥 ${p.streak} · ${T('lastActive')}: ${p.last_active||T('never')}</p></div>
   <label>${T('assignPlan')}<select id="ap">${(pl||[]).map(x=>`<option value="${x.id}" ${x.id==p.plan_id?'selected':''}>${esc(x.title)}</option>`).join('')}</select></label><button class="cta" id="apb">${T('assignPlan')}</button>
   <h3>${T('quizzes')}</h3><div class="list" id="uqa"><p class="muted">…</p></div>
   <div class="row2 wrap"><button class="chip" id="gc">🪙 ${T('giveCoins')}</button><button class="chip" id="rp">🔑 ${T('resetPw')}</button><button class="chip" id="bl">${p.blocked?T('unblock'):'⛔ '+T('block')}</button><button class="chip" id="vp">👤 ${T('profile')}</button></div>`);
  const done_=async r=>{if(r.error)return err(r.error);toast(T('ok'));closeSheet();if(tab=='teacher')rTeacher()};
  s.querySelector('#apb').onclick=async()=>done_(await sb.rpc('admin_set_plan',{uid:p.id,p_plan:s.querySelector('#ap').value}));
  s.querySelector('#gc').onclick=async()=>{const n=parseInt(prompt(T('howMany'),'10'));if(!n)return;done_(await sb.rpc('admin_coins',{uid:p.id,n}))};
  s.querySelector('#rp').onclick=async()=>{const pw=prompt(T('newPw'));if(!pw)return;done_(await sb.rpc('admin_reset_password',{uid:p.id,newpass:pw}))};
  s.querySelector('#bl').onclick=async()=>done_(await sb.rpc('admin_block',{uid:p.id,b:!p.blocked}));
  s.querySelector('#vp').onclick=()=>{closeSheet();openProfile(p.id)};
  const {data:qa}=await sb.from('quiz_attempts').select('*').eq('user_id',p.id).order('created_at',{ascending:false}).limit(30);
  const nm={w:T('tWords'),r:T('tRead').split(' ·')[0],l:T('tListen').split(' ·')[0]};
  const passed=(qa||[]).filter(a=>a.passed).length;
  s.querySelector('#uqa').innerHTML=(qa||[]).length?`<p class="muted">${passed} ${T('passed').toLowerCase()} · ${(qa||[]).length-passed} ❌</p>`+qa.map(a=>`<div class="row"><span class="nm"><b>${T('day')} ${a.day+1} · ${nm[a.kind]}</b><small>${esc(a.plan_id)} · ${T('tryN')} ${a.variant+1} · ${ago(a.created_at)}</small></span><span class="sc ${a.passed?'qok':'qno'}">${a.score}/${a.total} ${a.passed?'✅':'❌'}</span></div>`).join(''):'<p class="muted">—</p>';
}

// ================= ICONS + START =================
const sv=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICON={cal:sv('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),trophy:sv('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
  chat:sv('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),user:sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),shield:sv('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
  bell:sv('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>'),moon:sv('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>'),sun:sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>'),
  sword:sv('<path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>'),lock:sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  ig:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.8a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>',
  tg:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.6 8.2l-1.9 9c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-3 5.4-4.9c.2-.2 0-.3-.4-.1l-6.7 4.2-2.9-.9c-.6-.2-.6-.6.1-.9l11.3-4.4c.5-.2 1 .1.8.9z"/></svg>'};
sb.auth.onAuthStateChange((ev)=>{if(ev==='SIGNED_OUT'&&me){me=null;authScreen('in')}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&me&&tab=='today'){loadMe().then(()=>rToday());newsBadge()}});
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}
boot();
})();
