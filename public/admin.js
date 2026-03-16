// ========================
// SIDEBAR TAB SWITCH
// ========================

document.querySelectorAll(".sidebar li").forEach(btn=>{

btn.addEventListener("click",()=>{

const section=btn.getAttribute("data-section");

document.querySelectorAll(".tab-section").forEach(sec=>{
sec.classList.remove("active");
});

document.getElementById(section).classList.add("active");

});

});



// ========================
// LOAD DASHBOARD STATS
// ========================

function loadStats(){

fetch("http://localhost:5000/api/stats")

.then(res=>res.json())

.then(data=>{

document.getElementById("totalPlayers").innerText=data.totalPlayers;
document.getElementById("totalCompetitions").innerText=data.competitions;
document.getElementById("totalNews").innerText=data.news;
document.getElementById("totalDownloads").innerText=data.downloads;

})

.catch(err=>console.log(err));

}



// ========================
// LOAD PLAYERS
// ========================

function loadPlayers(){

fetch("http://localhost:5000/api/players")

.then(res=>res.json())

.then(players=>{

const pending=document.getElementById("pendingPlayers");
const approved=document.getElementById("approvedPlayers");

pending.querySelectorAll("tr:not(:first-child)").forEach(r=>r.remove());
approved.querySelectorAll("tr:not(:first-child)").forEach(r=>r.remove());

players.forEach(p=>{

if(p.status==="pending"){

const row=document.createElement("tr");

row.innerHTML=`
<td>${p.name}</td>
<td>${p.age}</td>
<td>${p.rank}</td>
<td>
<button onclick="approvePlayer(${p.id})">Approve</button>
<button onclick="deletePlayer(${p.id})">Delete</button>
</td>
`;

pending.appendChild(row);

}

else{

const row=document.createElement("tr");

row.innerHTML=`
<td contenteditable="true">${p.name}</td>
<td contenteditable="true">${p.age}</td>
<td contenteditable="true">${p.rank}</td>
<td>
<button onclick="updatePlayer(${p.id},this)">Save</button>
<button onclick="deletePlayer(${p.id})">Delete</button>
</td>
`;

approved.appendChild(row);

}

});

});

}



// ========================
// APPROVE PLAYER
// ========================

function approvePlayer(id){

fetch(`http://localhost:5000/api/players/${id}/approve`,{
method:"PUT"
})

.then(()=>loadPlayers());

}



// ========================
// UPDATE PLAYER
// ========================

function updatePlayer(id,btn){

const row=btn.parentElement.parentElement;

const name=row.children[0].innerText;
const age=row.children[1].innerText;
const rank=row.children[2].innerText;

fetch(`http://localhost:5000/api/players/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({name,age,rank})

})

.then(()=>alert("Player Updated"));

}



// ========================
// DELETE PLAYER
// ========================

function deletePlayer(id){

fetch(`http://localhost:5000/api/players/${id}`,{
method:"DELETE"
})

.then(()=>loadPlayers());

}



// ========================
// LOAD NEWS
// ========================

function loadNews(){

fetch("http://localhost:5000/api/news")

.then(res=>res.json())

.then(data=>{

const table=document.getElementById("newsTable");

table.querySelectorAll("tr:not(:first-child)").forEach(r=>r.remove());

data.forEach(n=>{

const row=document.createElement("tr");

row.innerHTML=`
<td>${n.title}</td>
<td>${n.date}</td>
<td>
<button onclick="deleteNews(${n.id},this)">Delete</button>
</td>
`;

table.appendChild(row);

});

});

}



// ========================
// ADD NEWS
// ========================

function addNews(){

const title=document.getElementById("newsTitle").value;
const date=document.getElementById("newsDate").value;

fetch("http://localhost:5000/api/news",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({title,date})

})

.then(()=>loadNews());

}



// ========================
// DELETE NEWS
// ========================

function deleteNews(id,btn){

fetch(`http://localhost:5000/api/news/${id}`,{
method:"DELETE"
})

.then(()=>btn.parentElement.parentElement.remove());

}



// ========================
// PAGE LOAD
// ========================

window.onload=function(){

loadStats();
loadPlayers();
loadNews();

};