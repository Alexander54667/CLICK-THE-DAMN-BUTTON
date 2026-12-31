
/* =================================
   1. GET HTML ELEMENTS
================================= */

const clickButton = document.getElementById("click-button");
const clickCount = document.getElementById("click-count");
const sessionCount = document.getElementById("session-count");
const randomMessage = document.getElementById("random-message");
const rankText = document.getElementById("rank");

const buttonStage = document.getElementById("button-stage");

const popupOverlay = document.getElementById("popup-overlay");
const popupMessage = document.getElementById("popup-message");
const closePopup = document.getElementById("close-popup");
const popupOk = document.getElementById("popup-ok");

const achievementList = document.getElementById("achievement-list");


/* =================================
   2. GAME DATA
================================= */

// Load previous clicks
let totalClicks = Number(localStorage.getItem("totalClicks")) || 0;

// Session clicks
let currentSession = 0;

// Fake counter status
let isFakeCounter = false;


/* =================================
   3. RANDOM MESSAGES
================================= */

const messages = [
    "Why are you still here?",
    "Your finger needs therapy.",
    "Congratulations. You clicked.",
    "The button is judging you.",
    "Touch grass. Please.",
    "This is getting concerning.",
    "You have too much free time.",
    "The government knows.",
    "ERROR: PRODUCTIVITY NOT FOUND.",
    "Are you winning, son?",
    "Your mouse is suffering.",
    "Absolutely pointless. Amazing.",
    "Stop. Get some help.",
    "The button has trust issues.",
    "I miss my old life."
];


/* =================================
   4. RANDOM POPUP MESSAGES
================================= */

const popupMessages = [
    "Your computer has been disappointed.",
    "Are you sure this is how you want to spend your life?",
    "A wild potato has appeared.",
    "Your mouse requested a vacation.",
    "ERROR 404: PURPOSE NOT FOUND.",
    "The button wants to speak to your manager.",
    "Congratulations. Nothing happened.",
    "Please reconsider your life choices.",
    "This popup was unnecessary.",
    "The internet is concerned about you."
];


/* =================================
   5. PLAYER RANK
================================= */

function getRank(clicks) {

    if (clicks >= 10000) {
        return "Click God";
    }
    else if (clicks >= 1000) {
        return "Button CEO";
    }
    else if (clicks >= 100) {
        return "Click Addict";
    }
    else if (clicks >= 10) {
        return "Finger Worker";
    }
    else if (clicks >= 1) {
        return "Nobody";
    }
    else {
        return "Unemployed";
    }

}


/* =================================
   6. UPDATE DISPLAY
================================= */

function updateDisplay() {

    // Normal counter
    if (!isFakeCounter) {
        clickCount.textContent = totalClicks;
    }

    sessionCount.textContent = currentSession;

    rankText.textContent = getRank(totalClicks);

}


/* =================================
   7. RANDOM MESSAGE
================================= */

function showRandomMessage() {

    const randomIndex = Math.floor(
        Math.random() * messages.length
    );

    randomMessage.textContent = messages[randomIndex];

}


/* =================================
   8. ESCAPING BUTTON
================================= */

buttonStage.addEventListener("pointermove", function(event) {

    // Only escape from a mouse cursor
    if (event.pointerType !== "mouse") return;

    const buttonRect = clickButton.getBoundingClientRect();

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const buttonCenterX =
        buttonRect.left + buttonRect.width / 2;

    const buttonCenterY =
        buttonRect.top + buttonRect.height / 2;

    const distance = Math.hypot(
        mouseX - buttonCenterX,
        mouseY - buttonCenterY
    );

    // Run away when cursor gets close
    if (distance < 65) {

        const maxX = buttonStage.clientWidth / 2 - clickButton.offsetWidth / 2;
        const maxY = buttonStage.clientHeight / 2 - clickButton.offsetHeight / 2;

        const randomX = (Math.random() * 2 - 1) * Math.max(0, maxX);
        const randomY = (Math.random() * 2 - 1) * Math.max(0, maxY);

        clickButton.style.left = `calc(50% + ${randomX}px)`;
        clickButton.style.top = `calc(50% + ${randomY}px)`;

        randomMessage.textContent =
            "HAHA! YOU CAN'T CATCH ME.";
    }

});


/* =================================
   9. FAKE COUNTER
================================= */

function activateFakeCounter() {

    if (isFakeCounter) return;

    isFakeCounter = true;

    // Lie about the actual number
    const fakeNumber = totalClicks + Math.floor(
        Math.random() * 1000
    ) + 100;

    clickCount.textContent = fakeNumber;

    randomMessage.textContent =
        "THE COUNTER IS LYING TO YOU.";

    // Restore real number
    setTimeout(function() {

        isFakeCounter = false;

        clickCount.textContent = totalClicks;

    }, 1500);

}


/* =================================
   10. RANDOM POPUP
================================= */

function showPopup() {

    const randomIndex = Math.floor(
        Math.random() * popupMessages.length
    );

    popupMessage.textContent = popupMessages[randomIndex];

    popupOverlay.classList.remove("hidden");

}


function hidePopup() {

    popupOverlay.classList.add("hidden");

}


closePopup.addEventListener("click", hidePopup);
popupOk.addEventListener("click", hidePopup);


/* =================================
   11. SCREEN GLITCH
================================= */

function activateGlitch() {

    document.body.classList.add("glitch");

    randomMessage.textContent =
        "SYSTEM FAILURE. JUST KIDDING.";

    setTimeout(function() {

        document.body.classList.remove("glitch");

    }, 900);

}


/* =================================
   12. ACHIEVEMENT SYSTEM
================================= */

const achievements = [
    {
        clicks: 1,
        name: "First Mistake",
        description: "You clicked the button."
    },
    {
        clicks: 10,
        name: "Finger Worker",
        description: "Your finger has a job now."
    },
    {
        clicks: 100,
        name: "Click Addict",
        description: "This is getting suspicious."
    },
    {
        clicks: 500,
        name: "Unpaid Employee",
        description: "500 clicks. No salary."
    },
    {
        clicks: 700,
        name: "Button CEO",
        description: "You really need a hobby."
    },
    {
        clicks: 1000,
        name: "Touch Grass",
        description: "Please go outside."
    }
];


function updateAchievements() {

    // Load unlocked achievements
    let unlocked = JSON.parse(
        localStorage.getItem("achievements") || "[]"
    );

    achievements.forEach(function(achievement) {

        // Check if player reached the milestone
        if (
            totalClicks >= achievement.clicks &&
            !unlocked.includes(achievement.clicks)
        ) {

            unlocked.push(achievement.clicks);

            randomMessage.textContent =
                "🏆 ACHIEVEMENT UNLOCKED: " + achievement.name;

        }

    });

    // Save unlocked achievements
    localStorage.setItem(
        "achievements",
        JSON.stringify(unlocked)
    );

    // Render achievements
    achievementList.innerHTML = "";

    const earned = achievements.filter(function(achievement) {
        return unlocked.includes(achievement.clicks);
    });

    if (earned.length === 0) {

        achievementList.innerHTML =
            '<p class="locked">No achievements yet. Pathetic.</p>';

        return;
    }

    earned.forEach(function(achievement) {

        const item = document.createElement("div");

        item.className = "achievement-item";

        item.innerHTML = `
            🏆 <strong>${achievement.name}</strong>
            <br>
            <small>${achievement.description}</small>
        `;

        achievementList.appendChild(item);

    });

}


/* =================================
   13. MAIN CLICK EVENT
================================= */

clickButton.addEventListener("click", function() {

    // Increase clicks
    totalClicks++;
    currentSession++;

    // Save actual clicks
    localStorage.setItem("totalClicks", totalClicks);

    // Update game
    updateDisplay();
    updateAchievements();
    showRandomMessage();


    // Random events

    // Every 13 clicks: fake counter
    if (totalClicks % 13 === 0) {
        activateFakeCounter();
    }

    // Every 25 clicks: unwanted popup
    if (totalClicks % 25 === 0) {
        showPopup();
    }

    // Every 37 clicks: screen glitch
    if (totalClicks % 37 === 0) {
        activateGlitch();
    }

});


/* =================================
   14. INITIALIZE GAME
================================= */

updateDisplay();
updateAchievements();

// MISSION 003: FAKE LOADING SCREEN

const uselessButton = document.getElementById("useless-button");
const loadingOverlay = document.getElementById("fake-loading-overlay");
const loadingProgress = document.getElementById("loading-progress");
const loadingPercent = document.getElementById("loading-percent");
const loadingText = document.getElementById("loading-text");

const loadingMessages = [
    "Preparing uselessness...",
    "Calculating absolutely nothing...",
    "Asking the button for permission...",
    "Downloading 0 braincells...",
    "Making your computer confused...",
    "Almost doing something...",
    "Please do not question your life...",
    "Finalizing nothing..."
];

uselessButton.addEventListener("click", () => {
    loadingOverlay.style.display = "flex";

    let progress = 0;

    loadingProgress.style.width = "0%";
    loadingPercent.textContent = "0%";

    const loadingInterval = setInterval(() => {

        // Progress kadang lambat, kadang cepat
        progress += Math.random() * 8;

        if (progress >= 99) {
            progress = 99;
        }

        loadingProgress.style.width = progress + "%";
        loadingPercent.textContent =
            Math.floor(progress) + "%";

        // Ganti pesan secara random
        const randomMessage =
            loadingMessages[
                Math.floor(Math.random() * loadingMessages.length)
            ];

        loadingText.textContent = randomMessage;

        // BERHENTI DI 99%
        if (progress >= 99) {
            clearInterval(loadingInterval);

            setTimeout(() => {
                loadingText.textContent =
                    "CONGRATULATIONS. NOTHING HAPPENED.";

                loadingPercent.textContent = "99%";

                loadingProgress.style.width = "99%";

                setTimeout(() => {
                    loadingOverlay.style.display = "none";
                }, 2500);

            }, 1000);
        }

    }, 300);
});

// =========================
// MISSION 003.2: FAKE GAME OVER
// =========================

const gameOverButton = document.getElementById("game-over-button");

const gameOverOverlay = document.getElementById("game-over-overlay");

const gameOverMessage = document.getElementById("game-over-message");

const acceptFateButton = document.getElementById("accept-fate");


const gameOverMessages = [
    "You clicked a button. And lost.",
    "Your button privileges have been revoked.",
    "The button is disappointed in you.",
    "You had one job.",
    "Congratulations. You wasted another minute.",
    "Your gaming career is over.",
    "Even the button gave up on you.",
    "There is no escape from this website."
];


// SHOW GAME OVER
gameOverButton.addEventListener("click", () => {

    const randomIndex = Math.floor(
        Math.random() * gameOverMessages.length
    );

    gameOverMessage.textContent =
        gameOverMessages[randomIndex];

    gameOverOverlay.style.display = "flex";

});


// CLOSE GAME OVER
acceptFateButton.addEventListener("click", () => {

    gameOverOverlay.style.display = "none";

});


/* =========================
   MISSION 003.3: BUTTON BETRAYAL
========================= */

const betrayalButton = document.getElementById("click-button");
const betrayalMessage = document.getElementById("betrayal-message");
const angerLevelDisplay = document.getElementById("anger-level");

let buttonAnger = 0;
let betrayalTriggered = false;

const normalDialogues = [
    "The button is feeling normal.",
    "Please click responsibly.",
    "I am just a button.",
    "Everything is fine. Probably."
];

const annoyedDialogues = [
    "Hey... stop clicking me.",
    "That was unnecessary.",
    "I'M STARTING TO GET ANNOYED.",
    "You really have nothing better to do?",
    "STOP TOUCHING ME!"
];

const angryDialogues = [
    "I HATE THIS JOB!",
    "DON'T CLICK ME!",
    "I'M WARNING YOU!",
    "YOU ARE MY WORST USER.",
    "WHY ARE YOU LIKE THIS?!"
];

const betrayalDialogues = [
    "I TRUSTED YOU.",
    "YOU WERE SUPPOSED TO BE DIFFERENT.",
    "THIS IS PERSONAL NOW.",
    "I WILL NEVER FORGIVE YOU.",
    "OUR FRIENDSHIP IS OVER."
];


function triggerMaximumBetrayal() {

    if (betrayalTriggered) return;

    betrayalTriggered = true;

    // Activate chaos effects
    document.body.classList.add("max-chaos");
    betrayalButton.classList.add("max-chaos");

    betrayalMessage.textContent = "YOU BROKE ME.";

    // Create betrayal popup
    const betrayalPopup = document.createElement("div");

    betrayalPopup.id = "betrayal-popup";

    betrayalPopup.innerHTML = `
        <div class="betrayal-popup-window">
            <h2>⚠ SYSTEM BETRAYAL</h2>

            <p>
                YOU CLICKED TOO MUCH.
                <br>
                I TRUSTED YOU.
            </p>

            <p>
                BUTTON.EXE HAS LOST ITS MIND.
            </p>

            <button id="betrayal-accept">
                I REGRET NOTHING
            </button>
        </div>
    `;

    document.body.appendChild(betrayalPopup);

    betrayalPopup.style.display = "flex";

    // Close popup
    document.getElementById("betrayal-accept")
        .addEventListener("click", () => {

            betrayalPopup.style.display = "none";

            document.body.classList.remove("max-chaos");
        });

}

betrayalButton.addEventListener("click", () => {

    // Increase anger
    buttonAnger += 1;

    // Maximum anger is 100%
    if (buttonAnger > 100) {
        buttonAnger = 100;
    }

    // Update anger display
    angerLevelDisplay.textContent = buttonAnger + "%";

    // Choose dialogue based on anger
    let dialoguePool;

    if (buttonAnger < 25) {
        dialoguePool = normalDialogues;
    } else if (buttonAnger < 50) {
        dialoguePool = annoyedDialogues;
    } else if (buttonAnger < 75) {
        dialoguePool = angryDialogues;
    } else {
        dialoguePool = betrayalDialogues;
    }

    // Random dialogue
    const randomIndex = Math.floor(
        Math.random() * dialoguePool.length
    );

    betrayalMessage.textContent = dialoguePool[randomIndex];

    // Change button appearance
    if (buttonAnger >= 50) {
        betrayalButton.classList.add("angry");
    }

    // Change button text
    if (buttonAnger < 25) {
        betrayalButton.textContent = "CLICK ME!!";
    } else if (buttonAnger < 50) {
        betrayalButton.textContent = "DON'T CLICK ME!";
    } else if (buttonAnger < 75) {
        betrayalButton.textContent = "STOP TOUCHING ME!";
    } else {
        betrayalButton.textContent = "I TRUSTED YOU.";
    }

// MISSION 003.3: MAXIMUM BETRAYAL
if (buttonAnger >= 100) {
    triggerMaximumBetrayal();
}

});
