const categories=[["🌾","Mazao"],["🌱","Pembejeo"],["🚜","Vifaa"],["🏬","Maghala"],["🏭","Processing"],["📦","Packaging"],["🚚","Usafirishaji"],["🛒","Masoko"]];
const listings=[
 {type:"Mazao",name:"Mpunga — Morogoro",detail:"Mfano wa tangazo · tani 5 zinapatikana",price:"TZS 120,000 / gunia"},
 {type:"Pembejeo",name:"Mbegu za mahindi",detail:"Mfano wa tangazo · pakiti mbalimbali",price:"Omba bei"},
 {type:"Maghala",name:"Huduma ya ghala",detail:"Mfano wa huduma · nafasi ya kuhifadhi",price:"Omba quotation"},
 {type:"Processing",name:"Kukoboa mpunga",detail:"Mfano wa huduma · huduma ya processing",price:"Omba quotation"},
 {type:"Usafirishaji",name:"Usafiri wa mazao",detail:"Mfano wa huduma · malori yanapatikana",price:"Omba quotation"},
 {type:"Masoko",name:"Mnunuzi wa mazao",detail:"Mfano wa fursa · buyer connection",price:"Wasiliana"}
];
const catEl=document.querySelector("#categories"), listEl=document.querySelector("#listings"), search=document.querySelector("#searchInput");
let lang="sw", selected="All";
function renderCategories(){catEl.innerHTML=categories.map(([icon,name])=>`<button class="category" data-category="${name}"><b>${icon}</b>${name}</button>`).join("");catEl.querySelectorAll("button").forEach(b=>b.onclick=()=>{selected=b.dataset.category;renderListings()})}
function renderListings(){const q=search.value.toLowerCase();const rows=listings.filter(x=>(selected==="All"||x.type===selected)&&(x.name+" "+x.detail+" "+x.type).toLowerCase().includes(q));listEl.innerHTML=rows.map(x=>`<article class="listing"><span class="tag">${x.type}</span><h3>${x.name}</h3><p>${x.detail}</p><div class="price">${x.price}</div></article>`).join("")||"<p>Hakuna matokeo yaliyopatikana.</p>";document.querySelector("#resultCount").textContent=rows.length+" listings"}
function showInfo(title,text){document.querySelector("#dialogTitle").textContent=title;document.querySelector("#dialogText").textContent=text;document.querySelector("#infoDialog").showModal()}
search.addEventListener("input",renderListings);
document.querySelector("#langBtn").onclick=()=>{lang=lang==="sw"?"en":"sw";document.querySelector("#langBtn").textContent=lang==="sw"?"EN":"SW";document.documentElement.lang=lang;document.querySelectorAll("[data-sw]").forEach(el=>el.textContent=el.dataset[lang]);search.placeholder=lang==="sw"?"Tafuta mazao au huduma...":"Search products or services...";renderCategories()};
document.querySelector("#joinBtn").onclick=()=>showInfo("AGRI-LINK registration","Usajili halisi utaunganishwa na database kwenye hatua ya authentication. Kwa sasa hii ni demo ya interface.");
document.querySelector("#closeDialog").onclick=()=>document.querySelector("#infoDialog").close();
["marketNav","networkNav","accountNav"].forEach((id)=>document.getElementById(id).onclick=()=>showInfo("AGRI-LINK","Sehemu hii itawezeshwa kwenye hatua zinazofuata za development."));
renderCategories();renderListings();