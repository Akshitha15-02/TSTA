// ========================
// GLOBAL ROLE
// ========================
let currentLoginRole = "";

// ========================
// OPEN / CLOSE POPUPS
// ========================
function openLogin(role){
  currentLoginRole = role;
  document.getElementById("loginPopup").style.display = "flex";
  document.getElementById("loginTitle").innerText = role + " Login";
}

function closeLogin(){
  document.getElementById("loginPopup").style.display = "none";
}

function openRegister(){
  document.getElementById("registerPopup").style.display = "flex";
}

function closeRegister(){
  document.getElementById("registerPopup").style.display = "none";
}


// ========================
// REGISTER USER
// ========================
function registerUser(){

  let username = document.getElementById("regUsername").value;
  let password = document.getElementById("regPassword").value;
  let role = document.getElementById("regRole").value;

  if(!username || !password){
    alert("Fill all fields");
    return;
  }

  localStorage.setItem(username, password);
  localStorage.setItem(username+"_role", role);

  if(role === "Player"){
    let players = JSON.parse(localStorage.getItem("players")) || [];
    players.push(username);
    localStorage.setItem("players", JSON.stringify(players));
  }

  alert("Registered Successfully as " + role);

  closeRegister();
  openLogin(role);
}


// ========================
// LOGIN USER
// ========================
function loginUser(){

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let storedPassword = localStorage.getItem(username);
  let storedRole = localStorage.getItem(username+"_role");

  if(storedPassword === password && storedRole === currentLoginRole){

    sessionStorage.setItem("username", username);
    sessionStorage.setItem("role", storedRole);

    alert("Login Successful");

    if(storedRole === "Admin"){
      window.location.href = "admin.html";
    }
    else if(storedRole === "Player"){
      window.location.href = "player.html";
    }
  }
  else{
    alert("Invalid Username, Password or Role");
  }

}

// ======================== // SCROLL ANIMATION // ======================== 
 if(typeof AOS !== "undefined"){ AOS.init(); }