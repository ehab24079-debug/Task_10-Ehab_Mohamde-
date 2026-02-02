const display = document.querySelector(".display");
const lcdTemp = document.getElementById("lcdTemp");
const lcdSpeed = document.getElementById("lcdSpeed");

function renderdd() {
  if (AdaptationStat == false) {
    display.classList.add("off");
    lcdTemp.textContent = "--";
    lcdSpeed.textContent = "SPEED --";
  } else {
    display.classList.remove("off");
    lcdTemp.textContent = temp;
    lcdSpeed.textContent = "SPEED " + fanSpeed;
  }
}

let AdaptationStat = false;
let fanSpeed = 0;
let temp = 0;

function toggleAdapt() {
  if (AdaptationStat == false) {
    AdaptationStat = true;
    fanSpeed = 1;
    temp = 16;
    console.log("Adaptation is open and fan speed is :1");
    console.log("temp is : " + temp);
  } else {
    AdaptationStat = false;
    fanSpeed = 0;
    console.log("Adaptation is closed");
  }
  renderdd();
}
function incresSpeed() {
  if (AdaptationStat == true && fanSpeed < 3) {
    fanSpeed++;
    console.log("Fan speed is : " + fanSpeed);
  }
  renderdd();
}
function decresPeed() {
  if (AdaptationStat == true && fanSpeed > 1) {
    fanSpeed--;
    console.log("Fan speed is : " + fanSpeed);
  }
  renderdd();
}
function toggleTemp() {
  if (AdaptationStat == true && temp >= 16 && temp < 29) {
    temp++;
    console.log("Temperature is :" + temp);
  } else if (AdaptationStat == true && temp == 29) {
    temp = 16;
    console.log("Temperature is :" + temp);
  }
  renderdd();
}
renderdd();

// Mobile Recharge

function calcRecharge() {
  let price = +prompt("Enter amount");
  if (price > 0) {
    console.log("Amount is : " + price);
    let service = price * (2 / 100);
    console.log("Service is : 2%");
    let sumSP = service + price;
    console.log("Price after service is :" + sumSP);
    let vat = sumSP * (14 / 100);
    console.log("Vat is : 14%");
    let finalprice = vat + sumSP;
    console.log(" Total is :" + finalprice);
  } else {
    console.log("invaled number");
  }
}
