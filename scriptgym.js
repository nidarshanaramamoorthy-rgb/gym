
// Helper function
function getValue(id) {
    return Number(document.getElementById(id).value);
}

function valid(...values) {
    return values.every(v => Number.isFinite(v) && v > 0);
}

// BMI Calculator
function calculateBMI() {
    const h = getValue("height") / 100;
    const w = getValue("weight");
    const result = document.getElementById("bmiResult");

    if (!valid(h, w)) {
        result.textContent = "Enter valid height and weight.";
        return;
    }

    const bmi = w / (h * h);
    result.textContent = "Your BMI: " + bmi.toFixed(1);
}

// BMR Calculator
function calculateBMR() {
    const age = getValue("bmrAge");
    const h = getValue("bmrHeight");
    const w = getValue("bmrWeight");
    const sex = document.getElementById("bmrSex").value;
    const result = document.getElementById("bmrResult");

    if (!valid(age, h, w) || age > 120) {
        result.textContent = "Enter valid details.";
        return;
    }

    const bmr = 10*w + 6.25*h - 5*age +
                (sex === "male" ? 5 : -161);

    result.textContent =
        "Estimated resting energy: " + Math.round(bmr) + " kcal/day";
}

// Daily Calorie Estimator
function calculateCalories() {
    const age = getValue("calAge");
    const h = getValue("calHeight");
    const w = getValue("calWeight");
    const sex = document.getElementById("calSex").value;
    const activity = getValue("activity");
    const result = document.getElementById("calResult");

    if (!valid(age, h, w) || age > 120) {
        result.textContent = "Enter valid details.";
        return;
    }

    const bmr = 10*w + 6.25*h - 5*age +
                (sex === "male" ? 5 : -161);

    const calories = bmr * activity;

    result.textContent =
        "Estimated daily energy needs: " +
        Math.round(calories) + " kcal";
}

// Water Estimator
function calculateWater() {
    const w = getValue("waterWeight");
    const result = document.getElementById("waterResult");

    if (!valid(w)) {
        result.textContent = "Enter a valid weight.";
        return;
    }

    result.textContent =
        "Weight-based reference estimate: " +
        (w * 30).toFixed(0) +
        " ml/day. Actual needs vary with age, health, weather and activity.";
}

// Workout Timer
let timerSeconds = 0;
let timerInterval = null;

function displayTimer() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const s = String(timerSeconds % 60).padStart(2, "0");

    document.getElementById("timer").textContent = m + ":" + s;
}

function startTimer() {
    if (timerInterval) return;

    timerInterval = setInterval(() => {
        timerSeconds++;
        displayTimer();
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timerSeconds = 0;
    displayTimer();
}

// Stopwatch
let watchSeconds = 0;
let watchInterval = null;

function displayWatch() {
    const m = String(Math.floor(watchSeconds / 60)).padStart(2, "0");
    const s = String(watchSeconds % 60).padStart(2, "0");

    document.getElementById("stopwatch").textContent = m + ":" + s;
}

function startStopwatch() {
    if (watchInterval) return;

    watchInterval = setInterval(() => {
        watchSeconds++;
        displayWatch();
    }, 1000);
}

function stopStopwatch() {
    clearInterval(watchInterval);
    watchInterval = null;
}

function resetStopwatch() {
    stopStopwatch();
    watchSeconds = 0;
    displayWatch();
}

// Exercise Tracker
let exercises = JSON.parse(
    localStorage.getItem("fitExercises") || "[]"
);

function renderExercises() {
    const list = document.getElementById("exerciseList");
    list.innerHTML = "";

    exercises.forEach((exercise, index) => {
        const li = document.createElement("li");
        li.textContent = exercise + " ";

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => {
            exercises.splice(index, 1);
            saveExercises();
        };

        li.appendChild(remove);
        list.appendChild(li);
    });

    document.getElementById("progress").textContent =
        "Exercises recorded: " + exercises.length;
}

function saveExercises() {
    localStorage.setItem("fitExercises", JSON.stringify(exercises));
    renderExercises();
}

function addExercise() {
    const input = document.getElementById("exerciseName");
    const name = input.value.trim();

    if (!name) return;

    exercises.push(name);
    input.value = "";
    saveExercises();
}

// Goal Tracker
let goals = JSON.parse(
    localStorage.getItem("fitGoals") || "[]"
);

function renderGoals() {
    const list = document.getElementById("goalList");
    list.innerHTML = "";

    goals.forEach((goal, index) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.done;
        checkbox.style.width = "auto";

        checkbox.onchange = () => {
            goals[index].done = checkbox.checked;
            saveGoals();
        };

        const label = document.createElement("span");
        label.textContent = " " + goal.name +
            (goal.done ? " - Completed" : "");

        li.append(checkbox, label);
        list.appendChild(li);
    });
}

function saveGoals() {
    localStorage.setItem("fitGoals", JSON.stringify(goals));
    renderGoals();
}

function addGoal() {
    const input = document.getElementById("goalName");
    const name = input.value.trim();

    if (!name) return;

    goals.push({ name, done: false });
    input.value = "";
    saveGoals();
}

// Demo Signup
function signup() {
    const name = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
        document.getElementById("accountResult").textContent =
            "Please enter your name and email.";
        return;
    }

    document.getElementById("accountResult").textContent =
        "Welcome to FitZone, " + name + "! Demo signup successful.";

    // No real password is stored.
}

// Contact Form Demo
function sendMessage() {
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("contactResult");

    if (!name || !email || !message ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        result.textContent = "Please complete all fields correctly.";
        return;
    }

    result.textContent =
        "Thank you, " + name + "! This demo form does not send messages to a server.";
}

// Load saved data
renderExercises();
renderGoals();
displayTimer();
displayWatch();
