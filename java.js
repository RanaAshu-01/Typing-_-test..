let textArea = document.querySelector("#textArea");
let countdown = document.querySelector("#countdown");
let timeSelect = document.querySelector("#timeSelect");
let popUp = document.querySelector(".popup");
let dltBtn = document.querySelector(".dltBtn");
let allP = document.querySelectorAll(".allpara");
let stop = document.querySelector(".stop");
let wpm = document.querySelector("#wpm");
let acc = document.querySelector("#acc");
let totalWord = document.querySelector("#total");

let interval = null;
let started = false;
let lastNumber = -1;
let activePara = null;
let paused = false;

/*TIME SELECT*/
timeSelect.addEventListener("change", () => {
    countdown.innerHTML = Number(timeSelect.value);
});

/* TEXTAREA INPUT */
textArea.addEventListener("input", () => {

    if (!activePara) return;
    let userType = textArea.value;
    let originalText = activePara.innerText;

    let typedChars = userType.length;
    let correctChars = 0;

    for (let i = 0; i < userType.length; i++) {
        if (userType[i] === originalText[i]) {
            correctChars++;
        }
    }
    totalWord.innerHTML = Math.floor(correctChars / 5);

    let totalTime = Number(timeSelect.value);
    let remainingTime = Number(countdown.innerHTML);
    let timeSpent = (totalTime - remainingTime) / 60;

    if (timeSpent > 0) {
        wpm.innerHTML = Math.round((correctChars / 5) / timeSpent);
        acc.innerHTML = Math.round((correctChars / typedChars) * 100) || 0;
    }




    if (!started) {
        started = true;
        paused = false;
        timeSelect.disabled = true;
        startTimer();
    }

    if (paused) {
        paused = false;
        startTimer();
    }

    let spans = activePara.querySelectorAll("span");
    let userText = textArea.value;

    spans.forEach((span, i) => {
        if (userText[i] == null) {
            span.classList.remove("correct", "wrong");
        }
        else if (userText[i] === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("wrong");
        }
        else {
            span.classList.add("wrong");
            span.classList.remove("correct");
        }
    });
    stop.style.background = "linear-gradient(135deg, #ef4444, #b91c1c)";
    stop.style.color = "white";
    stop.style.boxShadow = "0 6px 16px rgba(239, 68, 68, 0.35)";

});

/*  RESET / NEXT PARAGRAPH  */
dltBtn.addEventListener("click", () => {

    popUp.style.display = "none";
    clearInterval(interval);
    started = false;

    let selectV = Number(timeSelect.value);
    countdown.innerHTML = selectV;

    textArea.value = "";
    textArea.disabled = false;
    timeSelect.disabled = false;

    allP.forEach(p => p.style.display = "none");

    let random;
    do {
        random = Math.floor(Math.random() * allP.length);
    } while (random === lastNumber);

    lastNumber = random;
    activePara = allP[random];
    activePara.style.display = "initial";

    prepareParagraph(activePara);
});

/*  PARAGRAPH → SPANS  */
function prepareParagraph(p) {
    let text = p.innerText;
    p.innerHTML = "";

    text.split("").forEach(char => {
        let span = document.createElement("span");
        span.innerText = char;
        p.appendChild(span);
    });
}


stop.addEventListener("click", () => {

    if (!started) {
        return
    };

    if (!paused) {
        clearInterval(interval);
        interval = null;
        paused = true;
    } else {
        paused = false;
        startTimer();
    }
    stop.style.background = "linear-gradient(135deg, rgba(239,68,68,0.35), rgba(185,28,28,0.35))";
    stop.style.boxShadow = "0 10px 22px rgba(239, 68, 68, 0.45)";
    stop.style.transform = "scale(1.07)";
});

function startTimer() {

    if (interval) return;

    interval = setInterval(() => {
        countdown.innerHTML = Number(countdown.innerHTML) - 1;

        if (countdown.innerHTML <= 0) {
            clearInterval(interval);
            interval = null;
            started = false;
            paused = false;
            popUp.style.display = "initial";
            textArea.disabled = true;
        }
    }, 1000);
}

activePara = allP[0];
activePara.style.display = "initial";
prepareParagraph(activePara);
countdown.innerHTML = Number(timeSelect.value);