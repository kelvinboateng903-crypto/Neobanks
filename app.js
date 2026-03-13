
let balance = 50000;
let history = [];

function login(){
let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === "user" && pass === "1234"){
document.getElementById("loginPage").style.display="none";
document.getElementById("dashboard").classList.remove("hidden");
}else{
alert("Wrong login");
}
}

function showSection(id){
let sections = document.querySelectorAll(".section");
sections.forEach(s=>s.classList.add("hidden"));
document.getElementById(id).classList.remove("hidden");
}

function updateBalance(){
document.getElementById("balance").innerText = balance;
}

function addHistory(text){
history.push(text);
let list = document.getElementById("historyList");
let li = document.createElement("li");
li.innerText = text;
list.prepend(li);
}

function showReceipt(text){
document.getElementById("dashboard").classList.add("hidden");
document.getElementById("receiptPage").classList.remove("hidden");
document.getElementById("receiptText").innerText = text;
}

function goBack(){
document.getElementById("receiptPage").classList.add("hidden");
document.getElementById("dashboard").classList.remove("hidden");
}

function transferMoney(){
let name = document.getElementById("recipient").value;
let amount = Number(document.getElementById("amount").value);

if(amount > balance){
alert("Insufficient balance");
return;
}

balance -= amount;
updateBalance();

let text = "Transferred ₦"+amount+" to "+name;
addHistory(text);
showReceipt(text);
}

function buyAirtime(){
let number = document.getElementById("airtimeNumber").value;
let amount = Number(document.getElementById("airtimeAmount").value);

if(amount > balance){
alert("Insufficient balance");
return;
}

balance -= amount;
updateBalance();

let text = "Airtime ₦"+amount+" sent to "+number;
addHistory(text);
showReceipt(text);
}

function buyData(){
let plan = Number(document.getElementById("dataPlan").value);

if(plan > balance){
alert("Insufficient balance");
return;
}

balance -= plan;
updateBalance();

let text = "Data plan purchased ₦"+plan;
addHistory(text);
showReceipt(text);
}
