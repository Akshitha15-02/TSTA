const form = document.getElementById("playerRegisterForm");

form.addEventListener("submit", function(e){

e.preventDefault();

const player = {

name: document.getElementById("name").value,
father: document.getElementById("father").value,
dob: document.getElementById("dob").value,
club: document.getElementById("club").value,
aadhar: document.getElementById("aadhar").value,
passport: document.getElementById("passport").value,

status: "pending"

};

let players = JSON.parse(localStorage.getItem("players")) || [];

players.push(player);

localStorage.setItem("players", JSON.stringify(players));

alert("Registration Submitted. Waiting for Admin Approval");

form.reset();

});
