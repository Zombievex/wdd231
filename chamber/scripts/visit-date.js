
const visitText = document.querySelector("#visit-text");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

const millisecondsPerDay = 1000 * 60 * 60 * 24;

if (lastVisit === null) {
    // First visit
    visitText.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const timeDifference = currentVisit - Number(lastVisit);
    const daysDifference = Math.floor(timeDifference / millisecondsPerDay);

    if (daysDifference < 1) {
        // Less than one day
        visitText.textContent = "Back so soon! Awesome!";
    } else {
        // One or more days
        const dayWord = daysDifference === 1 ? "day" : "days";

        visitText.textContent = `You last visited ${daysDifference} ${dayWord} ago.`;
    }
}

// Save the current visit for next time
localStorage.setItem("lastVisit", currentVisit.toString());