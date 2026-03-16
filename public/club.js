// ======================
// SHOW SECTIONS
// ======================

function showSection(id){

document.querySelectorAll(".content-section").forEach(sec=>{
sec.style.display="none"
})

document.getElementById(id).style.display="block"

}



// ======================
// PAGE LOAD
// ======================

window.onload=()=>{

showSection("players")

loadPlayers()

loadClubProfile()

}



// ======================
// LOAD PLAYERS
// ======================

function loadPlayers(){

let clubName=sessionStorage.getItem("clubName")

let table=document.getElementById("playersTable")

table.innerHTML=""

let count=0

for(let i=0;i<localStorage.length;i++){

let key=localStorage.key(i)

if(key.startsWith("playerProfile_")){

let player=JSON.parse(localStorage.getItem(key))

if(player.club===clubName){

count++

table.innerHTML+=`

<tr>

<td>${player.name || "-"}</td>
<td>${player.father || "-"}</td>
<td>${player.belt || "-"}</td>
<td>${player.weight || "-"}</td>
<td>${player.club || "-"}</td>

</tr>

`

}

}

}

}



// =======================
// SAVE CLUB PROFILE
// =======================

document.getElementById("clubForm").addEventListener("submit",function(e){

e.preventDefault()

let clubData={

name:clubName.value,
address:address.value,
dob:dob.value,
email:email.value,
phone:phone.value

}

localStorage.setItem("clubProfile",JSON.stringify(clubData))

alert("Club Profile Saved")

loadClubProfile()

})



// =======================
// LOAD CLUB PROFILE
// =======================

function loadClubProfile(){

let data=JSON.parse(localStorage.getItem("clubProfile"))

if(!data) return

clubNameText.innerText=data.name
addressText.innerText=data.address
emailText.innerText=data.email
phoneText.innerText=data.phone

}



// =======================
// CLUB LOGO UPLOAD
// =======================

document.getElementById("clubLogo").addEventListener("change",function(){

let file=this.files[0]

let reader=new FileReader()

reader.onload=function(){

clubPhoto.src=reader.result

localStorage.setItem("clubLogo",reader.result)

}

reader.readAsDataURL(file)

})



// LOAD SAVED LOGO

let savedLogo=localStorage.getItem("clubLogo")

if(savedLogo){

clubPhoto.src=savedLogo

}



// =======================
// GENERATE CERTIFICATE
// =======================

function generateCertificate(){

let data=JSON.parse(localStorage.getItem("clubProfile"))

if(!data) return

document.getElementById("certificateBox").style.display="block"

document.getElementById("certClubName").innerText=data.name

document.getElementById("certAddress").innerText=data.address

let today=new Date().toLocaleDateString()

document.getElementById("certDate").innerText=today

}



// ======================
// LOGOUT
// ======================

function logout(){

sessionStorage.clear()

window.location.href="index.html"

}