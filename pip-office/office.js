const path = decodeURIComponent(location.pathname);
const address = document.querySelector('#address');
address.textContent = path === '/404.html' ? '/a-page-that-went-missing' : path;
const hash = Array.from(address.textContent).reduce((n,c)=>(n*33+c.charCodeAt(0))>>>0,5381);
document.querySelector('#caseNo').textContent = String(hash%999+1).padStart(3,'0');
const things=[[/garden|plant|seed/,'✿','a pocket-sized sprout'],[/music|song|sound/,'♪','a tune in a paper bag'],[/contact|mail|letter/,'✉','a letter looking for its mailbox'],[/about|team|profile/,'⌑','one very chatty mitten'],[/photo|image|picture/,'▧','a picture without its frame'],[/price|cost|plan/,'◉','a coin that rolled away'],[/home|start|main/,'⌂','a tiny house key']];
const thing=things.find(([re])=>re.test(path.toLowerCase()))||things[hash%things.length];
document.querySelector('#itemMark').textContent=thing[1];
document.querySelector('#itemName').textContent=thing[2];
const visits=Number(localStorage.getItem('pip-visits')||0)+1;
localStorage.setItem('pip-visits',String(visits));
if(visits===2)document.querySelector('#clerkLine').textContent='Pip remembers you! Your last ticket is tucked safely in the drawer.';
if(visits>=3){document.querySelector('#clerkLine').textContent='Pip found your little lost item while you were away.';document.querySelector('#foundLine').textContent='It was waiting right here at the front desk.';document.querySelector('#itemMark').classList.add('found')}
const links=[['01','Front desk','A confirmed way home.','/','Go home'],['02','Meet Pip','The small clerk with a large drawer.','/about','Meet Pip'],['03','Office directory','Three useful shelves, all accounted for.','/directory','Browse'],['04','Note drawer','Read what the last visitor left behind.','/drawer','Open drawer']];
function distance(a,b){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=old}}return row[b.length]}
const area=document.querySelector('#links');
for(const [num,title,desc,href,action] of links){const a=document.createElement('a');a.className='shelf-link';a.href=href;a.innerHTML=`<span>${num}</span><span><strong>${title}</strong><small>${desc}</small></span><span>${action}</span>`;const words={'/':['home','start','front'],'/about':['about','team','story','profile'],'/directory':['directory','shelf','shelves','browse'],'/drawer':['drawer','note','letter','mail']}[href]||[];const addressWord=path.toLowerCase().replaceAll('/','');if(words.some(word=>addressWord.includes(word)||distance(addressWord,word)<=2)){a.setAttribute('aria-current','true');a.querySelector('small').textContent='Pip thinks this may be the place you meant.';a.querySelector('span:last-child').textContent='Pip’s guess'}area.append(a)}
document.querySelector('#inspect').addEventListener('click',()=>{const p=document.querySelector('#backTag');p.hidden=!p.hidden;document.querySelector('#inspect').textContent=p.hidden?'Turn the tag over':'Turn the tag back'});
document.querySelector('#finder').addEventListener('submit',e=>{e.preventDefault();const q=document.querySelector('#search').value.trim().toLowerCase();const target=links.find(([,title])=>q&&title.toLowerCase().includes(q))||links.find(([,title])=>q&&distance(q,title.toLowerCase().replaceAll(' ',''))<=2);const out=document.querySelector('#answer');out.replaceChildren(document.createTextNode(target?`Pip found a shelf that might fit. `:`No exact shelf, but Pip can always take you home. `));const a=document.createElement('a');a.href=target?target[3]:'/';a.textContent=target?target[1]:'Go to front desk';out.append(a)});
const prior=localStorage.getItem('pip-note');if(prior)document.querySelector('#savedNote').textContent=`Last note in this browser: “${prior}”`;
document.querySelector('#noteForm').addEventListener('submit',e=>{e.preventDefault();const input=document.querySelector('#note');if(!input.value.trim())return;localStorage.setItem('pip-note',input.value.trim());document.querySelector('#savedNote').textContent='Pip filed your note in this browser’s drawer.';input.value=''})
