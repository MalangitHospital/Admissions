/* ===============================
   AUTO LOGOUT SECURITY SYSTEM
================================*/


let logoutTimer;
let inactivityTimer;
let countdownInterval;


const SESSION_TIME = 300000; // 5 minutes (8hours)
const INACTIVITY_TIME = 120000; // 2 minutes (10minutes)


let sessionRemaining = SESSION_TIME;


/* SESSION TIMER (8 HOURS) */


function startSessionTimer(){


clearTimeout(logoutTimer);


logoutTimer=setTimeout(function(){


alert("Session expired. You have been logged out.");


logout();


},SESSION_TIME);


}


/* SESSION COUNTDOWN DISPLAY */


function startSessionCountdown(){


clearInterval(countdownInterval);


sessionRemaining=SESSION_TIME;


countdownInterval=setInterval(function(){


sessionRemaining-=1000;


let hours=Math.floor(sessionRemaining/3600000);
let minutes=Math.floor((sessionRemaining%3600000)/60000);
let seconds=Math.floor((sessionRemaining%60000)/1000);


let timerDisplay=
"Session Time Left: "+
String(hours).padStart(2,'0')+":"+
String(minutes).padStart(2,'0')+":"+
String(seconds).padStart(2,'0');


let timerElement=document.getElementById("sessionTimer");


if(timerElement){
timerElement.innerText=timerDisplay;
}


if(sessionRemaining<=0){
clearInterval(countdownInterval);
}


},1000);


}


/* INACTIVITY TIMER (10 MINUTES) */


function resetInactivityTimer(){


clearTimeout(inactivityTimer);


inactivityTimer=setTimeout(function(){


alert("Logged out due to 10 minutes of inactivity.");


logout();


},INACTIVITY_TIME);


}


function startInactivityListeners(){


document.addEventListener("mousemove",resetInactivityTimer);
document.addEventListener("keypress",resetInactivityTimer);
document.addEventListener("click",resetInactivityTimer);
document.addEventListener("scroll",resetInactivityTimer);


resetInactivityTimer();


}


/* ===============================
   MRN COUNTER
================================*/


let mrnCounter=localStorage.getItem("mrnCounter")||1;


/* LOGIN */


function login(){
  
  function startShiftTimer(){

  setInterval(function(){

    let shiftStart = localStorage.getItem("shiftStart");

    if(!shiftStart) return;

    let now = Date.now();
    let shiftLimit = 8 * 60 * 60 * 1000; // 8 hours

    if(now - shiftStart >= shiftLimit){

      alert("Your 8-hour shift has ended.");
      localStorage.removeItem("shiftStart");
      logout();

    }

  }, 60000);

}

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if(username === "nurse" && password === "1234"){

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainSystem").style.display = "block";

    // CHECK IF SHIFT START EXISTS
    let shiftStart = localStorage.getItem("shiftStart");

    // SAVE SHIFT START ONLY FIRST TIME
    if(!shiftStart){
        localStorage.setItem("shiftStart", Date.now());
    }

    startShiftTimer();
    startInactivityTimer();

  } else {

    document.getElementById("loginError").innerText = "Invalid username or password";

  }

}



    generateMRN();


    // START SESSION TIMER & COUNTDOWN
    startSessionTimer();
    startSessionCountdown();
    startInactivityListeners(); // optional
   {
    document.getElementById("loginError").innerText="Invalid login";
  }

/* LOGOUT */


function logout(){


document.getElementById("loginPage").style.display="flex";
document.getElementById("mainSystem").style.display="none";


document.getElementById("username").value="";
document.getElementById("password").value="";


}


/* MRN GENERATOR */


function generateMRN(){


let mrn="MRN-"+String(mrnCounter).padStart(4,'0');


document.getElementById("mrn").value=mrn;


}


/* ADD PATIENT */


function addPatient(){


let mrn=document.getElementById("mrn").value;
let firstName=document.getElementById("firstName").value;
let lastName=document.getElementById("lastName").value;
let age=document.getElementById("age").value;
let gender=document.getElementById("gender").value;
let civilStatus=document.getElementById("civilStatus").value;
let diagnosis=document.getElementById("diagnosis").value;
let admissionDate=document.getElementById("admissionDate").value;
let nurseOnDuty=document.getElementById("nurseOnDuty").value;
let physician=document.getElementById("physician").value;
let philhealth=document.getElementById("philhealth").value;
let address=document.getElementById("address").value;


let table=document.getElementById("patientTable").getElementsByTagName('tbody')[0];


let row=table.insertRow();


row.insertCell(0).innerText=mrn;
row.insertCell(1).innerText=firstName;
row.insertCell(2).innerText=lastName;
row.insertCell(3).innerText=age;
row.insertCell(4).innerText=gender;
row.insertCell(5).innerText=civilStatus;
row.insertCell(6).innerText=diagnosis;
row.insertCell(7).innerText=admissionDate;
row.insertCell(8).innerText=nurseOnDuty;
row.insertCell(9).innerText=physician;
row.insertCell(10).innerText=philhealth;
row.insertCell(11).innerText=address;


row.insertCell(12).innerHTML=
'<button onclick="deletePatient(this)" style="background:#ff6b6b;color:white;border:none;padding:5px 10px;border-radius:5px;">Delete</button>';


mrnCounter++;
localStorage.setItem("mrnCounter",mrnCounter);


generateMRN();


clearForm();


document.getElementById("totalPatients").innerText=table.rows.length;


savePatients();


}


/* CLEAR FORM */


function clearForm(){


document.getElementById("firstName").value="";
document.getElementById("lastName").value="";
document.getElementById("age").value="";
document.getElementById("gender").value="Male";
document.getElementById("civilStatus").value="Single";
document.getElementById("diagnosis").value="";
document.getElementById("admissionDate").value="";
document.getElementById("physician").value="";
document.getElementById("address").value="";
document.getElementById("nurseOnDuty").value="";


}


/* DELETE PATIENT */


function deletePatient(btn){


let row=btn.parentNode.parentNode;


row.remove();


let table=document.getElementById("patientTable").getElementsByTagName('tbody')[0];


document.getElementById("totalPatients").innerText=table.rows.length;


savePatients();


}


/* SEARCH PATIENT */


function searchPatient(){


let input=document.getElementById("searchPatient").value.toLowerCase();


let rows=document.querySelectorAll("#patientTable tbody tr");


rows.forEach(row=>{


if(row.innerText.toLowerCase().includes(input)){


row.style.display="";


}else{


row.style.display="none";


}


});


}


/* SAVE DATA */


function savePatients(){


let table=document.querySelectorAll("#patientTable tbody tr");


let data=[];


table.forEach(row=>{


let rowData=[];


for(let i=0;i<11;i++){


rowData.push(row.cells[i].innerText);


}


data.push(rowData);


});


localStorage.setItem("patients",JSON.stringify(data));


}


/* LOAD DATA */


window.onload=function(){


generateMRN();


let saved=JSON.parse(localStorage.getItem("patients"))||[];


let table=document.getElementById("patientTable").getElementsByTagName('tbody')[0];


saved.forEach(p=>{


let row=table.insertRow();


for(let i=0;i<p.length;i++){


row.insertCell(i).innerText=p[i];


}


row.insertCell(11).innerHTML=
'<button onclick="deletePatient(this)" style="background:#ff6b6b;color:white;border:none;padding:5px 10px;border-radius:5px;">Delete</button>';


});


document.getElementById("totalPatients").innerText=table.rows.length;


}


/* EXPORT TO EXCEL */


function exportToExcel(){


let table=document.getElementById("patientTable");


let csv=[];


for(let i=0;i<table.rows.length;i++){


let row=[];


let cols=table.rows[i].querySelectorAll("td,th");


cols.forEach(col=>row.push(col.innerText));


csv.push(row.join(","));


}


let file=new Blob([csv.join("\n")],{type:"text/csv"});


let link=document.createElement("a");


link.href=URL.createObjectURL(file);


link.download="WardPatients.csv";


link.click();


}