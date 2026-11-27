/* Vesper Loom: shared data, bag, header/footer and page logic */
const WA="923001234567"; // CHANGE to the client's WhatsApp number (digits only, with country code)
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const money=n=>"$"+n.toLocaleString();
const esc=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const COLS={essentials:["Essentials","Everyday cotton and linen","#3f62a0","#1f3a78"],tailoring:["Tailoring","Wool and linen, cut by hand","#6f8a3b","#3c4d1c"],outerwear:["Outerwear","Coats built for real winters","#a8321f","#5e170c"],festive:["Festive edit","Embroidery for weddings and Eid","#e3a21a","#a8730a"]};
const P=[
{id:1,n:"Linen overshirt",c:"essentials",p:78,a:"#d8d3c4",b:"#a9a28b"},
{id:2,n:"Heavyweight tee",c:"essentials",p:34,a:"#3f62a0",b:"#1f3a78"},
{id:3,n:"Wool blazer",c:"tailoring",p:190,a:"#1c2f5e",b:"#0a142b"},
{id:4,n:"Pleated trouser",c:"tailoring",p:98,a:"#6f8a3b",b:"#3c4d1c"},
{id:5,n:"Quilted field jacket",c:"outerwear",p:165,a:"#a8321f",b:"#5e170c"},
{id:6,n:"Merino long coat",c:"outerwear",p:240,a:"#2b2f3a",b:"#0e1118"},
{id:7,n:"Embroidered kurta",c:"festive",p:110,a:"#e3a21a",b:"#a8730a"},
{id:8,n:"Silk waistcoat",c:"festive",p:125,a:"#7a1f2b",b:"#3d0e15"}];
const OPTS=[["jacket","Matching jacket",95],["fabric","Premium fabric upgrade",30],["fit","Made-to-measure fit",25],["mono","Hand monogram",12],["gift","Gift wrap",6]];
const SIZES={S:0,M:0,L:0,XL:0,XXL:8},NOTE_FEE=10,FREE_SHIP=250,SHIP=12;
const hasOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const norm=i=>{if(!i||!prod(i.id)||!hasOwn(SIZES,i.size))return null;return{id:+i.id,size:i.size,opts:[...new Set((Array.isArray(i.opts)?i.opts:[]).filter(k=>OPTS.some(o=>o[0]==k)))].sort(),note:String(i.note||"").replace(/[\r\n]+/g," ").trim().slice(0,200),q:Math.min(20,Math.max(1,parseInt(i.q)||1))}};
const key=i=>JSON.stringify([i.id,i.size,i.opts,i.note]);
const cart=()=>{try{const c=JSON.parse(localStorage.getItem("vl")||"[]");return Array.isArray(c)?c.map(norm).filter(Boolean):[]}catch{return[]}};
const save=c=>{localStorage.setItem("vl",JSON.stringify(c));badge(1)};
const prod=id=>P.find(x=>x.id==id),opt=k=>OPTS.find(o=>o[0]==k);
// unit price = base + size fee + each extra + custom-request fee when instructions are written
const unit=i=>prod(i.id).p+SIZES[i.size]+i.opts.reduce((s,k)=>s+opt(k)[2],0)+(i.note?NOTE_FEE:0);
const art=p=>`<div class="art" style="--a:${p.a};--b:${p.b}"></div>`;
function badge(pop){const b=$("#bc");if(!b)return;b.textContent=cart().reduce((t,i)=>t+i.q,0);if(pop){b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),300)}}
function toast(t){let e=$("#toast");if(!e){e=document.createElement("div");e.id="toast";document.body.append(e)}e.textContent=t;e.classList.add("on");clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove("on"),2300)}
function layout(){
 const here=location.pathname.split("/").pop()||"index.html",l=(h,t)=>`<a href="${h}"${here==h?' class="on"':""}>${t}</a>`;
 document.body.insertAdjacentHTML("afterbegin",`<header class="nav"><a class="logo" href="index.html">Vesper Loom</a><nav>${l("index.html","Home")}${l("explore.html","Explore")}${l("index.html#about","Our story")}${l("checkout.html","Checkout")}</nav><a class="bag" href="checkout.html">Bag<b id="bc">0</b></a></header>`);
 document.body.insertAdjacentHTML("beforeend",`<footer class="foot"><div class="wrap"><div class="fg"><div><a class="logo" href="index.html">Vesper Loom</a><p>Slow-dyed clothing from a small studio in Karachi. Made in limited runs, fitted to order.</p><form class="nl" id="nl"><input type="email" required placeholder="Your email" aria-label="Email"><button>Subscribe</button></form></div>
 <div><h4>Shop</h4>${Object.entries(COLS).map(([k,v])=>`<a href="explore.html#${k}">${v[0]}</a>`).join("")}<a href="explore.html#all">Everything</a></div>
 <div><h4>Company</h4><a href="index.html#about">Our story</a><a href="index.html#achievements">Achievements</a><a href="index.html#goals">Goals</a><a href="index.html#make">Custom orders</a></div>
 <div><h4>Help</h4><a href="checkout.html">Payment options</a><a href="client.html">For the studio team</a><p>Free delivery over ${money(FREE_SHIP)}</p><p>14-day returns on ready-made pieces</p><p>Made-to-measure takes 10 days</p></div>
 <div><h4>Visit the studio</h4><p>Studio 4, Block 5, Clifton, Karachi</p><p>hello@vesperloom.example</p><p>Monday to Saturday, 10am to 7pm</p><a href="#">Instagram</a><a href="#">Pinterest</a></div></div>
 <div class="fb"><span>© 2026 Vesper Loom. Demo website for a fictional brand.</span><span>We accept card, cash on delivery, bank transfer and WhatsApp orders</span></div></div></footer>`);
 $("#nl").onsubmit=e=>{e.preventDefault();e.target.reset();toast("You're on the list")}}
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;
 if(t.dataset.n){const n=+t.dataset.n,s=t.dataset.s||"",t0=performance.now(),f=now=>{const p=Math.min((now-t0)/1400,1);t.textContent=Math.round(n*(1-(1-p)**3)).toLocaleString()+s;p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
 if(t.dataset.w)t.style.width=t.dataset.w+"%";io.unobserve(t)}),{threshold:.3});$$("[data-n],[data-w]").forEach(e=>io.observe(e))}
function home(){$("#pl").innerHTML=[...OPTS.map(o=>`<li><span>${o[1]}</span><b>+${money(o[2])}</b></li>`),`<li><span>Extra instructions or a custom request</span><b>+${money(NOTE_FEE)}</b></li>`,`<li><span>Size XXL</span><b>+${money(SIZES.XXL)}</b></li>`].join("")}
function explore(){
 const key=()=>COLS[location.hash.slice(1)]?location.hash.slice(1):"all";let tab=key();
 const draw=()=>{$("#tabs").innerHTML=["all",...Object.keys(COLS)].map(k=>`<button data-k="${k}" class="${k==tab?"on":""}">${k=="all"?"All":COLS[k][0]}</button>`).join("");
  $("#grid").innerHTML=P.filter(p=>tab=="all"||p.c==tab).map((p,i)=>`<article class="card" data-id="${p.id}" style="animation-delay:${i*50}ms">${art(p)}<h3>${p.n}</h3><div class="row"><small>${COLS[p.c][0]}</small><b>From ${money(p.p)}</b></div></article>`).join("")};
 $("#tabs").onclick=e=>{const b=e.target.closest("button");if(b)location.hash=b.dataset.k};
 addEventListener("hashchange",()=>{tab=key();draw()});
 $("#grid").onclick=e=>{const c=e.target.closest(".card");if(c)openP(+c.dataset.id)};draw()}
function openP(id){
 const p=prod(id),d=$("#dlg");
 d.innerHTML=`<form method="dialog" class="dh"><button class="x" aria-label="Close">×</button></form>${art(p)}<div class="dc"><div><h3>${p.n}</h3><p class="mut small">${COLS[p.c][0]}, base price ${money(p.p)}</p></div>
 <label>Size<select id="sz">${Object.keys(SIZES).map(s=>`<option value="${s}">${s}${SIZES[s]?" (+"+money(SIZES[s])+")":""}</option>`).join("")}</select></label>
 <div style="display:grid;gap:.5rem">${OPTS.map(o=>`<label class="ck"><input type="checkbox" value="${o[0]}">${o[1]}<em>+${money(o[2])}</em></label>`).join("")}</div>
 <label>Extra instructions (+${money(NOTE_FEE)} when you add a note)<textarea id="nt" rows="2" placeholder="Sleeve length, colour change, embroidery text"></textarea></label>
 <div class="tot"><span>Total</span><span id="pt"></span></div><button class="btn" id="add">Add to bag</button></div>`;
 const calc=()=>{const it={id:p.id,size:$("#sz").value,opts:$$("input:checked",d).map(i=>i.value).sort(),note:$("#nt").value.trim()};$("#pt").textContent=money(unit(it));return it};
 d.oninput=d.onchange=calc;calc();d.onclick=e=>{if(e.target==d)d.close()};
 $("#add").onclick=()=>{const it=calc(),c=cart(),f=c.find(x=>key(x)==key(it));f?f.q=Math.min(20,f.q+1):c.push({...it,q:1});save(c);d.close();toast(p.n+" added to your bag")};
 d.showModal()}
const PAY={cod:["Cash on delivery","Pay the rider in cash when your order arrives. We confirm your address and live location on WhatsApp before dispatch."],pos:["Card on delivery","The rider brings a card machine to your door. We confirm your address and live location on WhatsApp before dispatch."],online:["Online payment","We send you the account or wallet details on WhatsApp. Your order is confirmed first and dispatched only after we receive your payment."],chat:["WhatsApp chat","Our team agrees the payment with you in the chat. Your order is dispatched only after payment is received."]};
const PREPAID=m=>m=="online"||m=="chat";
const one=s=>String(s||"").replace(/[\r\n\u2028\u2029]+/g," ").trim().slice(0,200);
// Builds the WhatsApp message the client reads. Free text is forced onto one line so a customer can't fake extra lines such as a different total.
function orderMsg(o){
 const L=o.c.map((i,n)=>`${n+1}. ${i.q} x ${prod(i.id).n}, size ${i.size}, ${money(unit(i))} each = ${money(unit(i)*i.q)}`+(i.opts.length?`\n   Extras: ${i.opts.map(k=>opt(k)[1]+" +"+money(opt(k)[2])).join(", ")}`:"")+(i.note?`\n   Note (+${money(NOTE_FEE)}): ${one(i.note)}`:"")),pre=PREPAID(o.m);
 return[`*NEW ORDER ${o.id}*`,`Placed: ${o.when}`,pre?"*Status: PAYMENT PENDING. Do not dispatch until payment is confirmed.*":"*Status: PAY ON DELIVERY. Confirm address and live location before dispatch.*","","*Customer*",`Name: ${one(o.name)}`,`Phone: ${one(o.phone)}`,`Address: ${one(o.addr)}`,`Location pin: ${o.loc?`https://maps.google.com/?q=${o.loc[0]},${o.loc[1]}`:"Not shared"}`,"","*Items*",...L,"",`Subtotal: ${money(o.s)}`,`Delivery: ${o.sh?money(o.sh):"Free"}`,`*TOTAL: ${money(o.s+o.sh)}*`,"",`*Payment method:* ${PAY[o.m][0]}`,"","*Next steps for the team*",pre?"1. Send the payment details and wait for the receipt.":"1. Message the customer to confirm the order.","2. Ask the customer to share a live location in this chat.",pre?"3. Dispatch only after the payment is received.":"3. Dispatch after the address is confirmed."].join("\n")}
function checkout(){
 let m="cod",loc=null;
 const sum=()=>{const s=cart().reduce((t,i)=>t+unit(i)*i.q,0),sh=s&&s<FREE_SHIP?SHIP:0;return[s,sh,s+sh]};
 const draw=()=>{const c=cart();
  $("#lines").innerHTML=c.length?c.map((i,x)=>`<li><div><b>${prod(i.id).n}</b><small>Size ${i.size}${i.opts.map(k=>", "+opt(k)[1].toLowerCase()).join("")}</small>${i.note?`<small>Note: "${esc(i.note)}" (+${money(NOTE_FEE)})</small>`:""}</div><div class="qc"><button data-x="${x}" data-d="-1" aria-label="Remove one">−</button>${i.q}<button data-x="${x}" data-d="1" aria-label="Add one">+</button></div><b>${money(unit(i)*i.q)}</b></li>`).join(""):`<li class="mut">Your bag is empty. <a href="explore.html"><u>Explore the collections</u></a></li>`;
  const[s,sh,g]=sum();$("#st").textContent=money(s);$("#sh").textContent=s&&!sh?"Free":money(sh);$("#gt").textContent=money(g)};
 const tab=()=>{$("#pm").innerHTML=Object.entries(PAY).map(([k,v])=>`<button data-m="${k}" class="${k==m?"on":""}">${v[0]}</button>`).join("");$("#pp").innerHTML=`<p class="mut">${PAY[m][1]}</p>`};
 $("#lines").onclick=e=>{const b=e.target.closest("button");if(!b)return;const c=cart(),i=c[b.dataset.x];i.q+=+b.dataset.d;if(i.q<1)c.splice(b.dataset.x,1);save(c);draw()};
 $("#pm").onclick=e=>{const b=e.target.closest("button");if(b){m=b.dataset.m;tab()}};
 $("#loc").onclick=()=>{const st=$("#ls");if(!navigator.geolocation)return st.textContent="This browser can't share location. Choose online payment or WhatsApp chat.";st.textContent="Getting your location...";
  navigator.geolocation.getCurrentPosition(p=>{loc=[p.coords.latitude.toFixed(5),p.coords.longitude.toFixed(5)];st.textContent="Location added, accurate to about "+Math.round(p.coords.accuracy)+" m."},()=>{loc=null;st.textContent="Location not shared. Allow location access in your browser and try again."},{enableHighAccuracy:true,timeout:15000})};
 $("#pay").onclick=()=>{const c=cart();if(!c.length)return toast("Your bag is empty. Add a piece first.");
  let ok=1;[["#nm",v=>one(v).length>2],["#ph",v=>/^[+\d][\d\s-]{7,}$/.test(one(v))],["#ad",v=>one(v).length>9]].forEach(([s,t])=>{const el=$(s),r=t(el.value);el.classList.toggle("bad",!r);if(!r)ok=0});
  if(!ok)return toast("Fix the highlighted fields to place your order");
  if(!PREPAID(m)&&!loc)return toast("Share your location to order with pay on delivery");
  if(!$("#ok").checked)return toast("Tick the box to confirm your order details");
  const[s,sh]=sum(),id="VL-"+Math.floor(1e4+Math.random()*9e4),pre=PREPAID(m),
  url=`https://wa.me/${WA}?text=`+encodeURIComponent(orderMsg({id,when:new Date().toLocaleString(),c,name:$("#nm").value,phone:$("#ph").value,addr:$("#ad").value,loc,m,s,sh}));
  window.open(url,"_blank","noopener");save([]);
  $("#co").innerHTML=`<section class="done"><h2>Order ${id} sent to WhatsApp.</h2><p>${pre?"Our team will reply with payment details. Your order is dispatched only after your payment is received.":"Our team will confirm your address and ask for your live location before dispatch."} If WhatsApp didn't open, use the button below.</p><div class="btns"><a class="btn" href="${url}" target="_blank" rel="noopener noreferrer">Open WhatsApp</a><a class="btn alt" href="explore.html">Keep exploring</a></div></section>`};
 draw();tab()}
function tools(){
 const v=i=>one($("#"+i).value),id=()=>v("tid")||"your order",n=()=>v("tn")||"there",a=()=>v("ta");
 const T={pay:()=>`Hello ${n()}, thank you for your Vesper Loom order ${id()}. Your order is confirmed and your total is ${a()}.\nPlease send your payment to:\n${$("#tpd").value.trim().slice(0,400)}\nSend the receipt here. We dispatch your order as soon as the payment is received.`,
 loc:()=>`Hello ${n()}, to confirm delivery for order ${id()}, please share your live location in this chat: tap +, choose Location, then Share live location. Please also reply CONFIRM if your delivery address is correct.`,
 got:()=>`Hello ${n()}, we have received your payment ${a()} for order ${id()}. Thank you! Your order is being prepared and will be dispatched soon.`,
 hold:()=>`Hello ${n()}, we have not received payment for order ${id()} yet, so it is on hold and will not be dispatched. Please send the receipt here once you have paid.`};
 $("#tb").onclick=e=>{const b=e.target.closest("button");if(b)$("#out").value=T[b.dataset.t]()};
 $("#cp").onclick=()=>navigator.clipboard.writeText($("#out").value).then(()=>toast("Message copied"),()=>toast("Select the text and copy it"));
 $("#go").onclick=()=>{const d=v("tp").replace(/\D/g,"");if(d.length<8||!$("#out").value)return toast("Add the customer's phone and choose a message first");window.open(`https://wa.me/${d}?text=`+encodeURIComponent($("#out").value),"_blank","noopener")}}
layout();badge();reveal();const pg={home,explore,checkout,tools}[document.body.dataset.page];pg&&pg();
