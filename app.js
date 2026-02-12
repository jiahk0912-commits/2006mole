

const squares=document.querySelectorAll(".square");
const mole = document.querySelector("mole");
const score =document.querySelector("#score");
const timeleft = document.querySelector("#time-left");

let hitPosition;
let result =0;
let timerId=null;
let currenttime = 60;

function randomSquare() {
    squares.forEach((square)=> {
         square.classList.remove("mole");
    });
    let randomSquare=squares[Math.floor(Math.random()*9)]   
    randomSquare.classList.add("mole");
    hitPosition = randomSquare.id
}

squares.forEach((square) => {
    square.addEventListener("mousedown",()=>{
        if(square.id == hitPosition) {
            result++;
            score.textContent =result;
            hitPosition=null
        }
    })
})

function moveMole() {
    timerId= setInterval(randomSquare,500);
}


moveMole();

function countDown(){
      currenttime--;
      timeleft.textContent = currenttime;
      if(currenttime == 0) {
        clearInterval(countDownTimerId);
        clearInterval(timerId);
        alert("Game Over! Your final score is " + result);
      }
      }

let countDownTimerId = setInterval(countDown,1000);