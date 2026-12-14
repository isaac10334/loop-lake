const $=s=>document.querySelector(s);
// Small two-colour stamps share the same pixel grid as the landscape.
const icons={
 arrow:'....#..|....##.|.....##|#######|.....##|....##.|....#..',
 heart:'.##.##.|#######|#######|#######|.#####.|..###..|...#...',
 bot:'....#....|....#....|.#######.|.#ooooo#.|##o#o#o##|##ooooo##|.#o###o#.|.#######.',
 box:'...###...|.##ooo##.|#ooooooo#|###ooo###|#oo###oo#|#ooo#ooo#|#ooo#ooo#|.##o#o##.|...###...',
 cart:'##.......|.#.......|.########|.#ooooo#.|..######.|..#......|..######.|...#..#..',
 pc:'#########|#ooooooo#|#o##oooo#|#ooooooo#|#########|....#....|..#####..',
 phone:'.#####.|.#ooo#.|.#ooo#.|.#ooo#.|.#ooo#.|.#ooo#.|.##o##.',
 cloud:'...###...|..#ooo#..|.#oooo#..|#oooooo##|#ooooooo#|.#######.',
 shop:'.#######.|#o#o#o#o#|#o#o#o#o#|.#.#.#.#.|.#ooooo#.|.#o##oo#.|.#o##oo#.|.#######.',
 cli:'#########|#ooooooo#|#o#ooooo#|#oo#oooo#|#o#o###o#|#ooooooo#|#########',
 check:'.......##|......##.|.....##..|##..##...|.####....|..##.....',
 clock:'..#####..|.#oo#oo#.|#ooo#ooo#|#ooo#ooo#|#ooo###o#|#ooooooo#|#ooooooo#|.#ooooo#.|..#####..',
 star:'....#....|...###...|...###...|#########|.#######.|..#####..|.#######.|.##...##.',
 book:'####.####|#ooo#ooo#|#ooo#ooo#|#ooo#ooo#|#ooo#ooo#|####.####|....#....'};
function icon(name){let rows=icons[name==='back'?'arrow':name].split('|'),paths=['',''];rows.forEach((s,y)=>[...s].forEach((v,x)=>{if(v!=='.')paths[+(v==='o')]+=`M${x} ${y}h1v1h-1Z`}));return `<svg aria-hidden="true" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" ${name==='back'?'style="transform:rotate(180deg)"':''}><path fill="currentColor" d="${paths[0]}"/><path fill="var(--fill,#ffad68)" d="${paths[1]}"/></svg>`}
function stamp(name){return `<i>${icon(name)}</i>`}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const reduced=()=>document.body.classList.contains('paused')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const scale=n=>[n+' cup'+(n===1?'':'s'),['','¾ cup','1½ cups','2¼ cups','3 cups'][n],2*n];
const names=['Flour','Milk','Eggs'];
function cakes(canvas,n,shopping=false){
 const c=canvas.getContext('2d'),dark='#411e38';c.clearRect(0,0,156,73);
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function oval(x,y,w,h,color){for(let j=-h;j<=h;j++){let d=Math.round(w*Math.sqrt(1-(j/(h+.5))**2));rect(x-d,y+j,d*2+1,1,color)}}
 oval(78,62,53,7,'#deb586');
 if(shopping){
  rect(46,11,23,36,dark);rect(48,13,19,30,'#fff1c9');rect(48,17,19,5,'#ff7959');rect(51,25,13,10,'#eda349');
  rect(74,10,21,39,dark);rect(76,12,17,33,'#99ded8');rect(74,10,21,5,dark);rect(77,11,15,2,'#48a9bd');rect(78,22,13,12,'#fff5da');
  for(let i=0;i<2*n;i++){let x=96+i*6;oval(x,32-i%2*5,6,9,dark);oval(x,32-i%2*5,5,8,'#ffe0ac')}
  for(let j=0;j<25;j++){let d=Math.floor(j/4);rect(33+d,39+j,90-2*d,1,dark);if(j>1&&j<23)rect(35+d,39+j,86-2*d,1,'#e66051')}
  for(let j=0;j<9;j++)rect(44+8*j,45,4,13,dark);rect(30,36,96,6,dark);rect(32,37,92,3,'#ffb05a');return;
 }
 oval(78,57,59,10,dark);oval(78,56,57,9,'#79bcca');oval(78,54,56,8,'#fff9da');
 let y=0;for(let i=0;i<n+2;i++){y=48-i*6;let x=78+(i%2)*2;oval(x,y+4,39,8,dark);oval(x,y+3,38,7,'#b95334');oval(x,y,39,8,dark);oval(x,y,37,7,'#ffbb54');oval(x-2,y-1,32,5,'#dd7a36')}
 oval(75,y,22,5,'#9e3926');rect(57,y+2,5,12,'#9e3926');rect(58,y+4,1,8,'#ff9953');rect(89,y+2,6,17,'#9e3926');rect(90,y+3,1,13,'#ff9953');rect(69,y-6,16,7,dark);rect(70,y-6,14,6,'#f3bd43');rect(70,y-7,14,4,'#fff698');
 for(let [x,v] of [[100,y-5],[106,y-3],[103,y-9],[49,55],[42,56]]){oval(x,v,4,4,dark);oval(x,v,3,3,'#4b498b');rect(x-2,v-2,2,1,'#a5b6ef')}
}
let shopping=false,servings=1;
function recipe(animate){
 $('.picnic').classList.toggle('shopping',shopping);$('#book').textContent=shopping?'Saturday market':'Family recipe box';$('#dish').textContent=shopping?'Grocery list':'Pancakes';
 $('#ingredients').innerHTML=scale(servings).map((q,i)=>`<div class="row">${shopping?`<label><input type="checkbox"> ${names[i]}</label>`:names[i]}<b>${q}</b></div>`).join('');
 $('#double').textContent=servings===2?'Back to four':shopping?'Double the list':'Double the recipe';$('#serves').textContent=(shopping?'Shopping for ':'Serves ')+4*servings;
 $('#switch span').textContent=shopping?'Back to the recipe':'Try it in a grocery list';$('#switch i').innerHTML=icon(shopping?'book':'cart');cakes($('#cakes'),servings,shopping);
 if(animate&&!reduced())$('#cakes').animate([{transform:'translateY(-8px)',opacity:.6},{transform:'none',opacity:1}],{duration:270,easing:'cubic-bezier(.16,1,.3,1)'});
}
$('#double').onclick=e=>{servings=3-servings;recipe(e.detail)};$('#switch').onclick=e=>{shopping=!shopping;recipe(e.detail)};recipe();
$('details').ontoggle=e=>requestAnimationFrame(()=>requestAnimationFrame(()=>$('.flip').classList.toggle('on',e.target.open)));
// No network requests or shell execution. The tour shares a single in-memory example project.
const stops=[
 ['pc','Desktop','Loop Harness','Give the team a job','Ask for a bigger batch. One helper changes the button, one handles the math and a separate test checks the result.'],
 ['phone','Phone','Harness on the go','Review it from anywhere','Imagine you’re out for coffee. The work you started at home is ready. You can check the numbers and decide what happens next.'],
 ['cloud','Cloud','Loop Cloud','Find the right version','I want one place to keep track of the parts my projects use. Pick a version of the calculator to see which apps rely on it.'],
 ['shop','Market','Marketplace','Borrow a good idea','Instead of starting from scratch, I could find a part someone else made. Try adding one to the recipe app.'],
 ['box','Kit','Loop Kit playground','Play with a single part','I’d like to try out a piece of software on its own before putting it into an app. Change the number of batches and see what the calculator sends back.'],
 ['cli','CLI','Loop in the terminal','A shortcut for programmers','A terminal is a way to talk to a computer by typing. Pick an example command to see how I could check an app without opening it.']];
let page=0,job=0,version=1,addon=0,batch=2,command=-1;
const btn=(action,label,active=false)=>`<button data-act="${action}" class="mini ${active?'selected':''}">${label}</button>`;
const apps=['Kitchen timer','Shopping list','Star rating'],marks=['clock','cart','star'];
function demo(){
 const stage=['Ready to start','Ready for review','Approved','Changes requested'][job];
 switch(page){
 case 0:return `<div class="window"><div class="chrome">${stamp('bot')} Harness / Recipe box</div><div class="desk"><aside>Workspace<b>Tasks</b>Tests<br>History</aside><div class="pane"><small>Task 08 · ${stage}</small><h4>Double the recipe</h4>${['Add the button','Scale the ingredients','Check all three quantities'].map((v,i)=>`<div class="task ${job?'done':''}">${stamp(job?'check':i===2?'clock':'bot')}${v}</div>`).join('')}${btn('job',['Start the job','Review on phone','Start over','Revise & recheck'][job])}</div></div></div>`;
 case 1:return `<div class="phone"><div class="line"><b>9:41</b><span>▮▮▮</span></div><div class="badge">${stamp('bot')} Harness</div><h4>Breakfast for 8</h4><small>${job===0?'Sample review':stage}</small>${names.map((x,i)=>`<div class="row">${x}<b>${scale(2)[i]}</b></div>`).join('')}<div class="actions">${job<2?btn('approve','Approve')+btn('changes','Send back'):btn('undo','Undo decision')}</div></div>`;
 case 2:return `<div class="window"><div class="chrome">${stamp('cloud')} Cloud / My library</div><div class="pane"><small>Shared component</small><h4>Batch calculator</h4><div class="actions">${btn('v0','v1.0',version===0)}${btn('v1','v1.1',version===1)}</div><p>${version?'Adds shopping list support':'Original recipe calculator'}</p><div class="meters">${['Recipe box','Grocery list'].map((v,i)=>`<div class="row">${stamp(i?'cart':'book')} ${v}<strong>${i>version?'Not used':'Linked'}</strong></div>`).join('')}</div></div></div>`;
 case 3:return `<div class="window"><div class="chrome">${stamp('shop')} Market / Kitchen tools</div><div class="pane">${apps.map((app,i)=>`<div class="item">${stamp(marks[i])}<b>${app}</b>${btn('add'+i,addon===i?'Remove':'Add',addon===i)}</div>`).join('')}<div class="sample">Pancakes ${addon===-1?'':stamp(marks[addon])+['05:00','3 items','5 / 5'][addon]}</div></div></div>`;
 case 4:return `<div class="window"><div class="chrome">${stamp('box')} Kit / Playground</div><div class="pane"><div class="line"><label for="batch">Batches</label><b id="count">${batch}</b></div><input id="batch" type="range" value="${batch}" min="1" max="4" step="1"><canvas width="156" height="73" id="preview" aria-hidden="true"></canvas><div class="results" aria-live="polite"></div></div></div>`;
 case 5:return `<div class="window terminal"><div class="chrome">${stamp('cli')} loop / recipe-box</div><div class="pane"><div class="prompt">$ ${command<0?'Choose a command':commands[command]}</div><div class="output">${command<0?'Recipe box\nReady for input ▌':[`✓ Flour: 1 → 2 cups\n✓ Milk: ¾ → 1½ cups\n✓ Eggs: 2 → 4\n\n3 tests passed`,`Recipe box\n├─ Batch calculator\n└─ ${apps[addon]||'No extra parts'}`,`Preview built\n4 servings → 8 servings\nReady for your review`][command]}</div><div class="actions">${commands.map((v,i)=>btn('cmd'+i,v,command===i)).join('')}</div></div></div>`;
 }
}
const commands=['loop test','loop parts','loop build'];
$('#stops').innerHTML=stops.map(([ic,label],i)=>`<button data-page="${i}">${stamp(ic)}${label}</button>`).join('');
function drawBatch(){cakes($('#preview'),batch);$('#count').textContent=batch;$('.results').innerHTML=scale(batch).map((n,i)=>`<div>${names[i]}<b>${n}</b></div>`).join('')}
function render(){
 $('#title').textContent=stops[page][2];document.querySelectorAll('[data-page]').forEach((el,i)=>el.setAttribute('aria-pressed',page===i));
 $('#slide').innerHTML=`<div class="caption"><span>Preview 0${page+1} / 06</span><h3>${stops[page][3]}</h3><p>${stops[page][4]}</p></div><div class="screen">${demo()}</div>`;
 if(page===4){drawBatch();$('#batch').oninput=e=>{batch=Number(e.target.value);drawBatch()}}
}
function go(i,event){let dir=i-page;page=(i+6)%6;render();if(event.detail&&!reduced())$('#slide').animate([{transform:`translateX(${Math.sign(dir)*26}px)`,opacity:.55},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'})}
$('#prev').onclick=e=>go(page-1,e);$('#next').onclick=e=>go(page+1,e);$('#stops').onclick=e=>{let b=e.target.closest('button');if(b)go(+b.dataset.page,e)};
$('#slide').onclick=e=>{let b=e.target.closest('[data-act]');if(!b)return;let a=b.dataset.act;
 if(a==='job'&&job===1){go(1,e);$('#title').tabIndex=-1;$('#title').focus({preventScroll:true});return}
 if(a==='job')job=job===2?0:1;if(a==='approve')job=2;if(a==='changes')job=3;if(a==='undo')job=1;
 if(a.startsWith('v'))version=+a[1];if(a.startsWith('add'))addon=addon===+a[3]?-1:+a[3];if(a.startsWith('cmd'))command=+a[3];
 render();($(`[data-act="${a}"]`)||$('#slide button')).focus({preventScroll:true});
};
render();