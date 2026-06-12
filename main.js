const num = document.getElementById("num");
const convertBtn = document.getElementById("btn");
const lenghtContainer = document.getElementById("lenght-container");
const volumeContainer = document.getElementById("Volume-container");
const massContainer = document.getElementById("mass-container");
const numValue = Number(num.value);
convertBtn.addEventListener("click", convert);
const themeBtn = document.getElementById("themeBtn");
document.body.classList.add("dark");
themeBtn.textContent = "☀️"
themeBtn.addEventListener("click", function (){
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        themeBtn.textContent = "☀️";
    }
    else{
        themeBtn.textContent = "🌙"
    }
})

function convert() {
  const numValue = Number(num.value);
  if (num.value === "" || num.value < "0" || num.value > "9"
  ) {
    alert("Please enter a valid number");
    return;
  }

  const lenghtInFeet = (numValue * 3.281).toFixed(3);
  const lenghtInMeters = (numValue / 3.281).toFixed(3);
  const volumeInGallons = (numValue * 0.264).toFixed(3);
  const volumeInLiters = (numValue / 0.264).toFixed(3);
  const massInPounds = (numValue * 2.204).toFixed(3);
  const massInKilograms = (numValue / 2.204).toFixed(3);

  lenghtContainer.innerHTML = `<h3>Lenght (Meter/Feet)</h3> <p>${numValue} meters = ${lenghtInFeet} feet | ${numValue} feet = ${lenghtInMeters} meters</p>`;

  volumeContainer.innerHTML = `<h3>Volume (Liters/Gallons)</h3> <p>${numValue} liters = ${volumeInGallons} gallons | ${numValue} gallons = ${volumeInLiters} liters</p>`;

  massContainer.innerHTML = `<h3>Mass (Kilograms/Pounds)</h3> <p>${numValue} kilos = ${massInPounds} pounds | ${numValue} pounds = ${massInKilograms} kilos`;
  return;
}

/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
