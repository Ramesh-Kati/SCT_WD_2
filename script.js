let timer;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let running = false;
let lapCount = 1;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay(){

    let h = String(hours).padStart(2,"0");
    let m = String(minutes).padStart(2,"0");
    let s = String(seconds).padStart(2,"0");
    let ms = String(milliseconds).padStart(2,"0");

    display.textContent = `${h}:${m}:${s}:${ms}`;
}

document.getElementById("start").addEventListener("click",()=>{

    if(!running){

        running = true;

        timer = setInterval(()=>{

            milliseconds++;

            if(milliseconds === 100){
                milliseconds = 0;
                seconds++;
            }

            if(seconds === 60){
                seconds = 0;
                minutes++;
            }

            if(minutes === 60){
                minutes = 0;
                hours++;
            }

            updateDisplay();

        },10);
    }

});

document.getElementById("pause").addEventListener("click",()=>{

    clearInterval(timer);
    running = false;

});

document.getElementById("reset").addEventListener("click",()=>{

    clearInterval(timer);

    running = false;

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    lapCount = 1;

    laps.innerHTML = "";

    updateDisplay();

});

document.getElementById("lap").addEventListener("click",()=>{

    if(running){

        const li = document.createElement("li");

        li.textContent = `Lap ${lapCount} - ${display.textContent}`;

        laps.appendChild(li);

        lapCount++;
    }

});

updateDisplay();