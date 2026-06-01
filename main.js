let inputValue = document.querySelector(".hero__input");
let resetBtn = document.querySelector(".hero__second-btn");
let form = document.querySelector(".hero__form");
let textFoot = document.querySelector(".hero__text-foot");
let textBike = document.querySelector(".hero__text-bike");
let textCar = document.querySelector(".hero__text-car");
let textPlane = document.querySelector(".hero__text-plane");
let humanSpeed = 5;
let bikeSpeed = 20;
let carSpeed = 110;
let planeSpeed = 900;

function counterSpeed(distance, speed) {
  let totalSpeed = (distance / speed) * 3600;
  console.log(totalSpeed);
  let hours = Math.floor(totalSpeed / 3600);
  console.log(hours);
  let minutes = Math.floor(totalSpeed % 3600) / 60;
  console.log(minutes);
  let seconds = Math.floor(totalSpeed % 60);
  console.log(seconds);
  let miniseconds = Math.floor(totalSpeed % 1) * 1000;
  console.log(miniseconds);
  return `${hours}h, ${minutes}min, ${seconds}sec, ${miniseconds}mini`;
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let input = +inputValue.value.trim();
  textFoot.textContent = counterSpeed(input, humanSpeed);
  textBike.textContent = counterSpeed(input, bikeSpeed);
  textCar.textContent = counterSpeed(input, carSpeed);
  textPlane.textContent = counterSpeed(input, planeSpeed);
});

resetBtn.addEventListener("click", () => {
  textFoot.textContent = "";
  textBike.textContent = "";
  textCar.textContent = "";
  textPlane.textContent = "";
})

