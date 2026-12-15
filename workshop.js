// Six views of one fictional project. All actions stay in memory on this page.
(() => {
 const slides = [
  ['pc','Desktop','Loop Harness','A test caught a mistake. Ask the team to fix it, then open the review on your phone.'],
  ['phone','Phone','Harness on the go','Check the numbers before breakfast. Your decision goes back to the same desktop session.'],
  ['cloud','Cloud','Loop Cloud','Look inside the shared library. Pick a part and see which apps would be affected by a change.'],
  ['shop','Market','Marketplace','Browse the shelves and add a part. The terminal can show you what’s in your project.'],
  ['box','Kit','Loop Kit playground','Change the inputs on the left. The recipe and grocery list share the very same calculator.'],
  ['cli','CLI','Loop in the terminal','Try a command to inspect the project. This little simulation never runs anything on your computer.']
 ];
 const stage=$('#slide');
 const views=[harness,mobile,cloud,market,kit,terminal];
 const state={page:0,tab:0,job:'failed',mobile:0,part:0,version:1,category:0,installed:new Set([1]),batch:2,view:0,cmd:'loop parts'};
 const items=[['clock','Kitchen timer','Kitchen','Tiny Tools','1.4.0','A countdown with a bell.','Notifications'],['cart','Shopping list','Kitchen','Lakeside','2.0.1','Turn ingredients into a checklist.','Local storage'],['star','Star rating','Display','Pixel Pantry','1.2.0','Save a family favorite.','Local storage'],['book','Recipe card','Display','Lakeside','3.1.0','A print-friendly recipe layout.','None'],['heart','Favorites','Display','Moss Studio','1.0.0','Pin your most-used recipes.','Local storage'],['box','Unit converter','Kitchen','Tiny Tools','1.8.1','Switch between cups and ounces.','None']];
 const parts=[['box','Batch calculator','scale.ts','1.0','1.1','Support fractional cups','Recipe box','Grocery list'],['book','Recipe card','card.ts','3.0','3.1','Add print layout','Recipe box','Meal planner'],['clock','Kitchen timer','timer.ts','1.3','1.4','Add a quiet mode','Tea timer','Bread journal']];
 function cloud(){
  const a=parts[state.part],v=state.version;
  return chrome('cloud','Loop Cloud',`<div class="browserline">◆　cloud.loop.example / isaac / library</div><div class="dashboard"><div class="spread"><h4>Isaac’s library</h4><small>● Synced just now</small></div><div class="stats">${['3 shared parts','6 versions','5 apps'].map((s,i)=>`<div>${stamp(['box','clock','pc'][i])}${s}</div>`).join('')}</div><div class="library"><div>${label('Components')}${parts.map(([ic,n],i)=>button('part:'+i,stamp(ic)+n,state.part===i)).join('')}</div><div><div class="spread"><b>${a[1]}</b>${group('version',['v'+a[3],'v'+a[4]],v)}</div><p>${v?a[5]:'First release'} · ${a[2]}</p>${label('Apps using this release')}<div class="links">${stamp(a[0])}<span>→</span><div>${a.slice(6,7+v).map(s=>`<div>${stamp('pc')}${s}</div>`).join('')}</div></div></div></div></div>`);
 }
 function market(){
  return chrome('shop','Loop Marketplace',`<div class="markethead"><h4>Parts for your pantry</h4><b>${state.installed.size} installed</b></div><div class="catalog">${group('category',['All','Kitchen','Display','Installed'],state.category)}<div class="shelves">${items.map(([ic,n,cat,author,ver,desc,perm],i)=>{
   const has=state.installed.has(i);if(state.category===3?!has:state.category&&cat!==['','Kitchen','Display'][state.category])return '';
   return `<article><div class="product"><div>${stamp(ic)}</div><div><b>${n}</b><small>${author} · v${ver}</small></div></div><p>${desc}</p><div class="spread"><small>Access: ${perm}</small>${button('install:'+i,has?'Remove':'+ Add',has)}</div></article>`;
  }).join('')||'<p>No parts installed. Try the Kitchen shelf.</p>'}</div></div>`);
 }
 function kit(){
  return chrome('box','Loop Kit / Playground',`<div class="kitgrid"><div class="source"><div class="filetab">◆　BatchCalculator.ts</div><pre><span>01</span>  <b>import</b> { scale } from 'kitchen'\n<span>02</span>\n<span>03</span>  <b>const</b> servings = <em id="qty"></em>\n<span>04</span>  <b>const</b> list = scale(recipe,\n<span>05</span>    servings / 4)\n<span>06</span>\n<span>07</span>  <b>return</b> <em id="renderer"></em>(list)</pre><div class="knobs"><label for="amount" class="spread">Servings <output id="portion"></output></label><input type="range" id="amount" min="4" max="16" step="4" value="${state.batch*4}">${group('view',['Recipe','Grocery list'],state.view)}</div></div><div class="kitpreview">${label('Live preview')}<div class="miniapp">${figure('stack')}<h4>${state.view?'Grocery list':'Pancakes'}</h4><div id="values" aria-live="polite"></div></div></div></div><div class="footstrip">● Ready　 /　 1 component · 2 views</div>`,true);
 }
 function updateKit(){
  $('#qty').textContent=$('#portion').textContent=state.batch*4;$('#renderer').textContent=state.view?'GroceryList':'Recipe';cakes($('#stack'),state.batch,!!state.view);
  $('#values').innerHTML=scale(state.batch).map((v,i)=>`<div class="spread">${state.view?'<label><input type="checkbox"> '+names[i]+'</label>':names[i]}<b>${v}</b></div>`).join('');
 }
 const commands=['loop parts','loop test','loop build','help'];
 function terminal(){
  const partsList=['Batch calculator',...[...state.installed].map(i=>items[i][1])];
  const out=[`Recipe box / dependencies\n${partsList.map((s,i)=>(i===partsList.length-1?'└─ ':'├─ ')+s).join('\n')}\n\n${partsList.length} parts linked`, `PASS  flour   1 → 2 cups\nPASS  milk    ¾ → 1½ cups\n${fixed()?'PASS  eggs    2 → 4\n\n3 checks passed':'FAIL  eggs    2 → 2\n\nExpected 4 eggs. Ask Harness for a fix.'}`,fixed()?'✓ Compiled Recipe.tsx\n✓ Bundled local preview\n\nReady: Pancakes for 8':'Build paused: egg check failed.\nOpen Desktop to request a fix.', 'loop parts   List dependencies\nloop test    Run recipe checks\nloop build   Make a preview'][commands.indexOf(state.cmd)]||'Unknown demo command. Type help for the list.';
  return chrome('cli','Terminal / recipe-box',`<div class="terminal"><div class="spread"><b>LOOP　/　TUI</b><span>SIMULATION</span></div><div class="shellgrid"><div><code>isaac@lake:~/recipe-box $ </code><b id="echo"></b><pre aria-live="polite">${out}</pre></div><div>${label('Quick commands')}${commands.map((s,i)=>button('cmd:'+i,s,state.cmd===s)).join('')}</div></div><form id="shell"><label for="command">$</label><input id="command" maxlength="42" placeholder="Type help or pick a command" autocomplete="off" spellcheck="false"><button>Run ↵</button></form></div>`,true);
 }
 const statuses={failed:'1 check failed',ready:'Ready for review',approved:'Approved',changes:'Changes requested'};
 const button=(a,label,on=false,extra='')=>`<button class="control ${extra}" data-do="${a}" ${on?'aria-pressed="true"':''}>${label}</button>`;
 const group=(key,labels,value)=>`<div class="choices">${labels.map((t,i)=>button(key+':'+i,t,value===i)).join('')}</div>`;
 const chrome=(ic,name,body,dark=false)=>`<div class="app ${dark?'nightapp':''}"><div class="chrome">${stamp(ic)}<b>${name}</b><span class="winctrl" aria-hidden="true">–　□　×</span></div>${body}</div>`;
 const who=(id)=>`<span class="avatar who${id}">${stamp(['bot','box','check','star'][id])}</span>`;
 const label=(text)=>`<div class="micro">${text}</div>`;
 const status=()=>`<span class="state ${state.job==='failed'||state.job==='changes'?'bad':''}">${statuses[state.job]}</span>`;
 const figure=(id)=>`<canvas id="${id}" width="156" height="73" aria-hidden="true"></canvas>`;
 const fixed=()=>state.job!=='failed';
 function transcript(){
  const lines=[['Isaac',3,'8:12','Add a button to double Grandma’s pancake recipe. Make sure it works for fractions too.'],['Pip',0,'8:13','I found a calculator we already use in Grocery List. I’ll have Maple connect it to the recipe.'],['Maple',1,'8:14','Added the ×2 button. Flour and milk both scale correctly.'],['Scout',2,'8:15',fixed()?'I ran all three checks again. Two eggs now become four.':'The eggs stayed at 2. The calculator only scales ingredients with a unit like “cups.”']];
  if(state.job==='changes')lines.push(['Isaac',3,'8:18','Please double-check the milk before I approve.']);
  return lines.map(([name,id,time,text],i)=>`<div class="message">${who(id)}<div><b>${name}</b> <time>${time} AM</time><div>${text}</div>${i===2?'<code>Edited Recipe.tsx　+14 −2</code>':''}${i===3?`<code class="${fixed()?'pass':'fail'}">${fixed()?'PASS　3 / 3':'FAIL　expected 4 eggs · got 2'}</code>`:''}</div></div>`).join('');
 }
 function diff(){return `<div class="patch"><b>src / scale.ts</b><pre>  function scale(item, factor) {\n<span>−   if (!item.unit) return item;</span>    return { ...item,\n<em>+     amount: item.amount * factor</em>    };\n  }</pre><p>${fixed()?'Applied to working copy':'Suggested fix'} · Count individual items even when there’s no unit.</p></div>`}
 function tests(){return `<div class="checks">${label('scale.test.ts · local runner')}${names.map((name,i)=>`<div class="testline"><strong>${name}</strong><span>${scale(1)[i]} → ${i===2&&!fixed()?2:scale(2)[i]}</span><code class="${i===2&&!fixed()?'fail':'pass'}">${i===2&&!fixed()?'FAIL':'PASS'}</code></div>`).join('')}<p>${fixed()?'The recipe now feeds eight people.':'Expected 4 eggs. Got 2. Hold this change for a fix.'}</p></div>`}
 function harness(){
  const prompt={failed:'Fix the egg count and run the tests again.',changes:'Recheck the milk and rerun the tests.',ready:'Send the update to my phone.',approved:'Start the example over.'}[state.job];
  const agents=['Pip · Planner','Maple · Builder','Scout · Tester'];
  return chrome('bot','Loop Harness',`<div class="workbench">
   <aside class="rail"><b>${stamp('book')} Recipe box</b>${label('Workspace')}${['Conversation','Changes','Test results'].map((t,i)=>button('tab:'+i,stamp(['bot','box','check'][i])+t,state.tab===i)).join('')}${label('Team · 3 agents')}${agents.map((a,i)=>`<div class="member">${who(i)}${a}</div>`).join('')}<div class="railfoot">● Local workspace<br>main / feat-double</div></aside>
   <div class="thread"><div class="spread"><b>Double the recipe</b>${status()}</div><div class="narrowtabs">${group('tab',['Chat','Changes','Tests'],state.tab)}</div>
   <div class="threadbody">${[transcript,diff,tests][state.tab]()}</div>
   <form id="ask" class="composer"><small>${state.job==='ready'?'Review on phone':state.job==='approved'?'Replay demo':'Suggested reply'} · simulated</small><button aria-label="${prompt}"><span>${prompt}</span>${stamp('arrow')}</button></form></div>
   <div class="inspector">${label('Live preview')}<div class="miniapp">${figure('stack')}<h4>Pancakes</h4>8 servings${names.map((n,i)=>`<div class="spread">${n}<b class="${i===2&&!fixed()?'fail':''}">${i===2&&!fixed()?2:scale(2)[i]}</b></div>`).join('')}</div>${button('tab:2',fixed()?'3 checks passed':'Inspect failed test')}${label('Working tree')}<code>Recipe.tsx　+14<br>scale.ts　　 ${fixed()?'−1':'draft'}</code></div>
  </div><div class="footstrip"><span>● Local model</span><span>2 files · ${fixed()?'3/3':'2/3'} checks</span><span>Run #084</span></div>`,true);
 }
 $('#stops').innerHTML=slides.map(([ic,name],i)=>`<button data-page="${i}">${stamp(ic)}${name}</button>`).join('');
 function render(){
  const p=state.page;
  $('#title').textContent=slides[p][2];
  document.querySelectorAll('[data-page]').forEach((b,i)=>b.setAttribute('aria-pressed',p===i));
  const guide=p===0?({failed:slides[0][3],ready:'The eggs doubled. Send the update to the phone to review it.',approved:'Approved on the phone. You can replay the session below.',changes:'The reviewer sent it back. Ask the team to check the fix.'})[state.job]:slides[p][3];
  stage.innerHTML=`<div class="guide" aria-live="polite">${guide}</div><div class="screen">${views[p]()}</div>`;
  if(p===4)updateKit();else if($('#stack'))cakes($('#stack'),2);
  if(p===5)$('#echo').textContent=state.cmd;
 }
 function go(to,e){
  const dir=Math.sign(to-state.page);
  if(!dir)return;
  const title=$('#title');
  title.getAnimations().forEach(a=>a.cancel());
  state.page=(to+slides.length)%slides.length;render();
  if(e.detail&&!reduced()){
   const easing='cubic-bezier(.16,1,.3,1)';
   const enter=(node,offset,duration)=>node.animate([
    {transform:`translateX(${dir*offset}px)`,opacity:.35},
    {transform:'none',opacity:1}
   ],{duration,easing});
   enter(title,12,190);enter(stage.querySelector('.guide'),22,230);
   const screen=stage.querySelector('.screen');
   enter(screen,48,340);
   // A stepped pixel wipe advances from the navigation side.
   const edge=dir>0?'0 0 0 70%':'0 70% 0 0';
   screen.animate([{clipPath:`inset(${edge})`},{clipPath:'inset(0 0 0 0)'}],{duration:170,easing:'steps(10,end)'});
  }
  if(stage.getBoundingClientRect().top<0) $('.bar').scrollIntoView({block:'start'});
 }
 $('#prev').onclick=e=>go(state.page-1,e);$('#next').onclick=e=>go(state.page+1,e);
 $('#stops').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.page,e)};
 stage.oninput=e=>{if(e.target.id==='amount'){state.batch=+e.target.value/4;updateKit()}};
 stage.onsubmit=e=>{
  e.preventDefault();
  if(e.target.id==='shell'){
   state.cmd=$('#command').value.trim()||'help';render();$('#command').focus({preventScroll:true});return;
  }
  if(state.job==='ready'){go(1,e);focusTitle();return}
  state.job=state.job==='approved'?'failed':'ready';state.tab=0;render();
  $('#ask button').focus({preventScroll:true});
 };
 function focusTitle(){$('#title').tabIndex=-1;$('#title').focus({preventScroll:true})}
 stage.onclick=e=>{
  const b=e.target.closest('[data-do]');if(!b)return;
  const [key,id]=b.dataset.do.split(':'),n=+id;
  if(key==='goto'){go(n,e);focusTitle();return}
  if(key==='install'){if(!state.installed.delete(n))state.installed.add(n)}
  else if(key==='cmd')state.cmd=commands[n];
  else if(['approve','changes','fix','undo'].includes(key))state.job=({approve:'approved',changes:'changes',fix:'ready',undo:'ready'})[key];
  else state[key]=n;
  render();const next=[...stage.querySelectorAll(`[data-do="${b.dataset.do}"]`)].find(el=>el.offsetWidth)||stage.querySelector('.actions button,.choices button');next?.focus({preventScroll:true});
 };
 render();
 function mobile(){
  const pending=state.job==='ready';
  const action=pending?button('approve','Approve',false,'primary')+button('changes','Send back'):state.job==='approved'?button('undo','Undo approval'):button('fix','Ask for a fix',false,'primary');
  return `<div class="paired"><div class="handset"><div class="glass"><div class="phonebar">8:17 <span></span>▮▮▮ ▰</div><div class="phonehead">${stamp('bot')} Harness <small>#084</small></div>${label('Recipe box / Review')}<h4>Double the recipe</h4>${status()}${group('mobile',['Preview','Checks'],state.mobile)}${state.mobile?tests():`<div class="servings">${figure('stack')}<b>Pancakes for 8</b>${names.map((n,i)=>`<div class="spread">${n}<b>${i===2&&!fixed()?'2 ⚠':scale(2)[i]}</b></div>`).join('')}</div>`}<div class="actions">${action}</div></div></div>
  <div class="paired-info">${label('Paired with desktop')}<h4>One shared session</h4><div class="notification">${who(2)}<div><b>Scout · Test runner</b><p>${fixed()?'All three checks passed.':'The egg count needs a fix.'}</p></div></div><div class="notification">${who(0)}<div><b>Pip · Coordinator</b><p>${{failed:'I’ll wait for the fix before asking you to approve.',ready:'The change is ready. Keep it or ask for another pass.',changes:'Got it. I’ll ask for an extra check.',approved:'Approved on your phone. I’ve updated the desktop session.'}[state.job]}</p></div></div>${button('goto:0','Open desktop '+stamp('arrow'))}</div></div>`;
 }
})();
