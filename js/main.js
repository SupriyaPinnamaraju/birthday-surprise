
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. LOAD CUSTOMER DETAILS
    // =====================================

    const recipientName = document.getElementById("recipientName");
    const birthdayMessage = document.getElementById("birthdayMessage");

    if (recipientName) {
        recipientName.textContent = birthdayConfig.recipientName;
    }

    if (birthdayMessage) {
        birthdayMessage.textContent = birthdayConfig.birthdayMessage;
    }


    // =====================================
    // 2. MUSIC FUNCTIONALITY
    // =====================================

    const music = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");

    if (music && musicToggle) {

        const musicLabel = musicToggle.querySelector("#musicStatus");

        musicToggle.addEventListener("click", async () => {

            if (music.paused) {

                try {
                    await music.play();

                    if (musicLabel) {
                        musicLabel.textContent = "Music On";
                    }

                    musicToggle.setAttribute(
                        "aria-label",
                        "Turn background music off"
                    );

                } catch (error) {

                    if (musicLabel) {
                        musicLabel.textContent = "Music unavailable";
                    }

                    console.warn("Music playback failed:", error);
                }

            } else {

                music.pause();

                if (musicLabel) {
                    musicLabel.textContent = "Music Off";
                }

                musicToggle.setAttribute(
                    "aria-label",
                    "Turn background music on"
                );
            }
        });
    }


    // =====================================
    // 3. WELCOME PAGE NAVIGATION
    // =====================================

    const startButton = document.getElementById("startJourney");

    if (startButton) {

        startButton.addEventListener("click", () => {

            if (window.createStarBurst) {
                window.createStarBurst();
            }

            window.location.href = "gift.html";
        });
    }

});


// =====================================
// 4. PREVENT CUSTOMER TEXT FROM BECOMING HTML
// =====================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
