let timer;
let isRunning = false;
let seconds = 0;

document.getElementById("start").addEventListener("click", () => {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(updateTime, 1000);
    }
});

document.getElementById("stop").addEventListener("click", () => {
    isRunning = false;
    clearInterval(timer);
});

document.getElementById("reset").addEventListener("click", () => {
    isRunning = false;
    clearInterval(timer);
    seconds = 0;
    document.getElementById("display").innerText = "00:00:00";
    document.getElementById("laps").innerHTML = "";
});

document.getElementById("lap").addEventListener("click", () => {
    if (isRunning) {
        let lapTime = document.getElementById("display").innerText;
        let li = document.createElement("li");
        li.textContent = "Lap: " + lapTime;
        document.getElementById("laps").appendChild(li);
    }
});

function updateTime() {
    seconds++;
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    document.getElementById("display").innerText =
        `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function pad(unit) {
    return ("0" + unit).slice(-2);
}
