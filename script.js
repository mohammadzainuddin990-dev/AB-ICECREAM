const get=()=>{try{return JSON.parse(localStorage.abCart2)||{}}catch{return{}}};
let cart=get();
const bar=document.createElement('button');bar.id='cart';bar.className='btn';document.body.append(bar);
const box=document.createElement('dialog');document.body.append(box);
function save(){try{localStorage.abCart2=JSON.stringify(cart)}catch{}const n=Object.values(cart).reduce((a,b)=>a+b,0);bar.textContent='🛒 My order ('+n+')';bar.hidden=!n}
function sprinkle(n){for(let i=0;i<n;i++){const d=document.createElement('i');d.className='drop';d.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 90% 60%);animation-delay:${Math.random()}s`;document.body.append(d);setTimeout(()=>d.remove(),4200)}}
let price={};document.querySelectorAll('.add').forEach(b=>price[b.dataset.item]=+b.dataset.price);try{price={...JSON.parse(localStorage.abPrice||'{}'),...price};localStorage.abPrice=JSON.stringify(price)}catch{}
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{const k=b.dataset.item;cart[k]=(cart[k]||0)+1;save();sprinkle(25);b.textContent='✓';setTimeout(()=>b.textContent='+',900)});
bar.onclick=()=>{const list=Object.entries(cart).map(([k,v])=>v+' x '+k+' = Rs '+v*price[k]);const total='Total: Rs '+Object.entries(cart).reduce((t,[k,v])=>t+v*price[k],0);box.innerHTML='<h2>Your order</h2>'+list.map(x=>'<p>'+x+'</p>').join('')+'<h3>'+total+'</h3><button class="btn" id="send">Send on WhatsApp</button><button class="btn alt" id="clear">Clear</button><button class="btn" id="shut">Close</button>';box.showModal();
box.querySelector('#send').onclick=()=>wa('I want to order:\n'+list.join('\n')+'\n'+total);box.querySelector('#clear').onclick=()=>{cart={};save();box.close()};box.querySelector('#shut').onclick=()=>box.close()};
function wa(t){window.open('https://wa.me/923141087149?text='+encodeURIComponent(t),'_blank')}
const f=document.querySelector('#msg');if(f)f.onsubmit=e=>{e.preventDefault();wa('Name: '+f.n.value+'\n'+f.m.value)};
const p=document.querySelector('#pop');if(p){p.querySelector('.x').onclick=()=>p.close();let seen;try{seen=sessionStorage.abPop}catch{}if(!seen)setTimeout(()=>{p.showModal();try{sessionStorage.abPop=1}catch{}},2500);sprinkle(50)}
save();