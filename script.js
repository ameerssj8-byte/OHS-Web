const usernameInput = document.getElementById("username");
const ageInput = document.getElementById("age");
const submitBtn = document.getElementById("submit");
const h2 = document.getElementById("welcomemsg");
const h3 = document.getElementById("welcomemsg2");

submitBtn.onclick = function(){
  if(usernameInput.value === "AmeerSSJ" && ageInput.value === "18"){
    h2.textContent = "Welcome AmeerSSJ!";
    h3.textContent = "You are 18 years old.";
}
}