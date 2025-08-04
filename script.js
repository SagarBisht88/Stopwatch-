let startTime = 0;           
let timePassed = 0;          
let timerWorking = null;     


function updateTime() {
  let currentTime = Date.now();
  let timeRunning = currentTime - startTime + timePassed;

  let hrs = Math.floor(timeRunning / (1000 * 60 * 60));
  let mins = Math.floor((timeRunning / (1000 * 60)) % 60);
  let secs = Math.floor((timeRunning / 1000) % 60);
  let msec = timeRunning % 1000;

  let niceTime = 
    String(hrs).padStart(2, '0') + ':' +
    String(mins).padStart(2, '0') + ':' +
    String(secs).padStart(2, '0') + '.' +
    String(msec).padStart(3, '0');

  document.getElementById("display").textContent = niceTime;
}

// ▶️ Start
function startStopwatch() {
  startTime = Date.now();
  timerWorking = setInterval(updateTime, 10);
}

// ⏸️ Pause
function pauseStopwatch() {
  clearInterval(timerWorking);
  timePassed += Date.now() - startTime;
}

function resetStopwatch() {
  clearInterval(timerWorking);
  startTime = 0;
  timePassed = 0;
  document.getElementById("display").textContent = "00:00:00.000";
document.getElementById("laps").innerHTML = "";
}

