

document.addEventListener("DOMContentLoaded", () => {

    const letterEnvelope = document.getElementById("letterEnvelope");
    const openLetterButton = document.getElementById("openLetter");
    const continueButton = document.getElementById("continueToFinal");

    const letterRecipient = document.getElementById("letterRecipient");
    const letterName = document.getElementById("letterName");
    const letterSender = document.getElementById("letterSender");
    const letterMessage = document.getElementById("letterMessage");

    if (typeof birthdayConfig !== "undefined") {
        if (letterRecipient) letterRecipient.textContent = birthdayConfig.recipientName;
        if (letterName) letterName.textContent = birthdayConfig.recipientName;
        if (letterSender) letterSender.textContent = birthdayConfig.senderName;
        if (letterMessage && birthdayConfig.letterMessage) {
            letterMessage.textContent = birthdayConfig.letterMessage;
        }
    }

    if (openLetterButton && letterEnvelope) {
        openLetterButton.addEventListener("click", () => {

            letterEnvelope.classList.add("opened");

            openLetterButton.disabled = true;
            openLetterButton.textContent = "A Letter Filled With Love 💜";

            setTimeout(() => {
                if (continueButton) {
                    continueButton.hidden = false;
                    continueButton.style.display = "block";
                    continueButton.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }
            }, 1300);

            if (typeof createStarBurst === "function") {
                createStarBurst(
                    window.innerWidth / 2,
                    window.innerHeight / 2,
                    40
                );
            }
        });
    }

    if (continueButton) {
        continueButton.addEventListener("click", () => {
            window.location.href = "final-surprise.html";
        });
    }

});
