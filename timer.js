const currentTime = document.querySelector(".para");
const buttonParent = document.querySelector(".btn-container");

let seconds = 0;
let minutes = 0;
let hours = 0;
let timerId;
const handleButtonCLick = (event) => {
  console.log(event.target);

  const button = event.target.name;
  if (button === "start") {
    timerId = setInterval(() => {
      seconds = seconds + 1;

      if (seconds > 58) {
        seconds = 0;
        minutes++;
        if (minutes > 58) {
          minutes = 0;
          hours++;
        }
      }
      currentTime.textContent = `${hours < 10 ? `0${hours}` : hours}:${
        minutes < 10 ? `0${minutes}` : minutes
      }:${seconds < 10 ? `0${seconds}` : seconds}`;
    }, 10);
  }
  if (button === "stop") {
    clearTimeout(timerId);
  }

  if (button === "reset") {
    seconds = 0;
    minutes = 0;
    hours = 0;
    currentTime.textContent = `${hours < 10 ? `0${hours}` : hours}:${
      minutes < 10 ? `0${minutes}` : minutes
    }:${seconds < 10 ? `0${seconds}` : seconds}`;
  }
};
buttonParent.addEventListener("click", handleButtonCLick);
