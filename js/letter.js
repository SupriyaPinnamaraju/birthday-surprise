
document.addEventListener("DOMContentLoaded", () => {

    const letterEnvelope = document.getElementById("letterEnvelope");
    const openLetterButton = document.getElementById("openLetter");
    const continueButton = document.getElementById("continueToFinal");

    const letterRecipient = document.getElementById("letterRecipient");
    const letterName = document.getElementById("letterName");
    const letterSender = document.getElementById("letterSender");
    const letterMessage = document.getElementById("letterMessage");


    // Load personalized details
    if (typeof birthdayConfig !== "undefined") {

        if (letterRecipient) {
            letterRecipient.textContent = birthdayConfig.recipientName;
        }

        if (letterName) {
            letterName.textContent = birthdayConfig.recipientName;
        }

        if (letterSender) {
            letterSender.textContent = birthdayConfig.senderName;
        }

        if (letterMessage && birthdayConfig.letterMessage) {
            letterMessage.textContent = birthdayConfig.letterMessage;
        }

    }


    // Open the envelope
    if (openLetterButton && letterEnvelope) {

        openLetterButton.addEventListener("click", () => {

            letterEnvelope.classList.add("opened");

            openLetterButton.disabled = true;
            openLetterButton.textContent = "A Letter Filled With Love 💜";

            setTimeout(() => {

                continueButton.hidden = false;

                continueButton.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 1300);


            // Magical star effect
            if (typeof createStarBurst === "function") {

                createStarBurst(
                    window.innerWidth / 2,
                    window.innerHeight / 2,
                    40
                );

            }

        });

    }


    // Navigate to final surprise
    if (continueButton) {

        continueButton.addEventListener("click", () => {

            window.location.href = "final-surprise.html";

        });

    }

});
