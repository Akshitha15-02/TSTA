function showSection(id){

document.querySelectorAll(".content-section").forEach(sec=>{
sec.style.display="none"
})

document.getElementById(id).style.display="block"

}

window.onload=()=>{

showSection("profile")

loadProfile()

}

document.getElementById("profileForm").addEventListener("submit",function(e){

e.preventDefault()

let user=sessionStorage.getItem("username")

let profile={

name:name.value,
father:father.value,
dob:dob.value,
belt:belt.value,
weight:weight.value,
aadhar:aadhar.value,
passport:passport.value,
club:club.value

}

// SAVE PROFILE
localStorage.setItem("playerProfile_"+user,JSON.stringify(profile))


// SAVE PHOTO
let photoFile=document.getElementById("photo").files[0]

if(photoFile){

let reader=new FileReader()

reader.onload=function(){

localStorage.setItem("playerPhoto_"+user,reader.result)

}

reader.readAsDataURL(photoFile)

}


// SAVE AADHAR DOC
let aadharFile=document.getElementById("aadharDoc").files[0]

if(aadharFile){

let reader=new FileReader()

reader.onload=function(){

localStorage.setItem("aadharDoc_"+user,reader.result)

}

reader.readAsDataURL(aadharFile)

}


// SAVE PASSPORT DOC
let passportFile=document.getElementById("passportDoc").files[0]

if(passportFile){

let reader=new FileReader()

reader.onload=function(){

localStorage.setItem("passportDoc_"+user,reader.result)

}

reader.readAsDataURL(passportFile)

}

alert("Profile Saved")

setTimeout(loadProfile,500)

})


function loadProfile(){

let user=sessionStorage.getItem("username")

let data=JSON.parse(localStorage.getItem("playerProfile_"+user))

if(!data) return


playerNameText.innerText=data.name
fatherNameText.innerText=data.father
dobText.innerText=data.dob
beltText.innerText=data.belt
weightText.innerText=data.weight
aadharText.innerText=data.aadhar
passportText.innerText=data.passport
clubText.innerText=data.club


// LOAD PHOTO
let savedPhoto=localStorage.getItem("playerPhoto_"+user)

if(savedPhoto){
document.getElementById("profilePhoto").src=savedPhoto
}


// DOCUMENT LINKS
let aadharDoc=localStorage.getItem("aadharDoc_"+user)
let passportDoc=localStorage.getItem("passportDoc_"+user)

if(aadharDoc){
document.getElementById("aadharView").href=aadharDoc
}

if(passportDoc){
document.getElementById("passportView").href=passportDoc
}


// QR CODE
let qr=`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${data.name}`

document.getElementById("qrCode").src=qr


// AUTO GENERATE ID CARD
generatePlayerID()

}


function generatePlayerID(){

let name=document.getElementById("playerNameText").innerText
let belt=document.getElementById("beltText").innerText
let club=document.getElementById("clubText").innerText
let photo=document.getElementById("profilePhoto").src

document.getElementById("playerIDCard").style.display="block"

document.getElementById("idName").innerText=name
document.getElementById("idBelt").innerText="Belt : "+belt
document.getElementById("idClub").innerText="Club : "+club
document.getElementById("idPhoto").src=photo

let qr=`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${name}`

document.getElementById("idQR").src=qr

}


function logout(){

sessionStorage.clear()

window.location.href="index.html"

}