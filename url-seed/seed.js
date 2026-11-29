const address=decodeURIComponent(location.pathname)||'/lost';
let hash=2166136261;for(const c of address)hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;
const types=[['Puddlefern','Gets theatrical when the soil is dry.'],['Pocket Comet','Wanders off, then remembers the way back.'],['Mossmallow','Very good at keeping a quiet secret.'],['Button Bloom','Thrives between one thought and the next.'],['Cloudberry','Keeps a little piece of sky in its leaves.'],['Lantern Sprout','Glows when somebody finds the exit.'],['Wigglevine','Cannot keep still in a flowerpot.'],['Moonbean','Says it is asleep. It is not.']];
const picked=types[hash%types.length];const specimen=String(hash%10000).padStart(4,'0');
document.querySelector('#source').textContent=address;document.querySelector('#serial').textContent=specimen;document.querySelector('#species').textContent=picked[0];document.querySelector('#mood').textContent=picked[1];
const key=`seed-visits-${specimen}`;const visits=Number(localStorage.getItem(key)||0)+1;localStorage.setItem(key,String(visits));
const status=document.querySelector('#status');const note=document.querySelector('#note');
if(visits===1){status.textContent='JUST ARRIVED';note.textContent='Your address makes this one-of-a-kind seed.'}
if(visits===2){status.textContent='KNOWS YOUR ADDRESS';note.textContent='It saved a little spot for you.'}
if(visits>=3){status.textContent='FIRST LEAF FOUND';note.textContent='It grew this while you were away.';document.querySelector('#plant').classList.add('grown')}
const fieldNotes=['A comma-shaped leaf appeared overnight.','It waved. Very small, very sincere.','A little pebble has become a friend.','One brave millimetre of growth today.'];
let watered=false;document.querySelector('#water').addEventListener('click',()=>{watered=!watered;document.querySelector('#terrarium').classList.toggle('watered',watered);document.querySelector('#plant').classList.toggle('grown',watered||visits>=3);document.querySelector('#status').textContent=watered?'A LITTLE TALLER':'RESTING';document.querySelector('#note').textContent=watered?fieldNotes[hash%fieldNotes.length]:'The seed is resting in its address-shaped soil.';document.querySelector('#water').textContent=watered?'LET IT REST':'ADD A CLOUD OF RAIN'});
document.querySelector('#peek').addEventListener('click',()=>{const secret=document.querySelector('#secret');secret.hidden=!secret.hidden;document.querySelector('#peek').textContent=secret.hidden?'Look behind the pot':'Put the pot back'});
