
/* =========================
   COUNTDOWN TIMER
========================= */

// Ubah tanggal sesuai acara
const birthdayDate = new Date("December 20, 2026 13:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = birthdayDate - now;

    if (distance <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector(".countdown-note").textContent =
            "THE MYSTERY NIGHT IS HERE!  🎂︎ ";

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);



/* =========================
   RSVP FORM
========================= */

const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const guestName =
        document.getElementById("guestName").value;

    const attendance =
        document.getElementById("attendance").value;

    const responseMessage =
        document.getElementById("responseMessage");

    if (attendance === "Yes, I'll be there!") {

        responseMessage.innerHTML = `
            <div class="success-message">
                <p>
                    🔍︎ Case accepted! See you at the party,
                    ${guestName}! 🥃︎
                </p>

                <p>
                    One more step, Pandavvarna!
                    Please complete your guest registration below.
                </p>

                <a
                    href="https://forms.gle/6oxAEf5wHCkLFWXH9"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="gform-button">
                    COMPLETE YOUR REGISTRATION ↗
                </a>
            </div>
        `;

    } else {

        responseMessage.textContent =
            "Thank you for your response, " +
            guestName + "! We will miss you. 💛";

    }

    rsvpForm.reset();

});
