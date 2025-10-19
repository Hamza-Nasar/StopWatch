const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");

let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer = null;
let running = false;

function showTime() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;
    display.textContent = `${h}:${m}:${s}:${ms}`;
}

function toggleTimer() {
    if (!running) {
        timer = setInterval(() => {
            milliseconds++;
            if (milliseconds === 100) {
                milliseconds = 0;
                seconds++;
            }
            if (seconds === 60) {
                seconds = 0;
                minutes++;
            }
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
            showTime();
        }, 10);
        running = true;
        startBtn.innerHTML = "⏸ Pause";
    } else {
        clearInterval(timer);
        timer = null;
        running = false;
        startBtn.innerHTML = "▶ Resume";
    }
}

function resetTimer() {
    clearInterval(timer);
    timer = null;
    running = false;
    hours = minutes = seconds = milliseconds = 0;
    startBtn.innerHTML = "⏯ Start";
    showTime();
}

startBtn.onclick = toggleTimer;
resetBtn.onclick = resetTimer;
showTime();
