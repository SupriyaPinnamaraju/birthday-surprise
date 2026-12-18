
document.addEventListener("DOMContentLoaded", () => {

    const finalRecipient = document.getElementById("finalRecipient");
    const finalSender = document.getElementById("finalSender");
    const finalMessage = document.getElementById("finalMessage");

    const celebrateButton = document.getElementById("celebrateButton");
    const celebrationMessage = document.getElementById("celebrationMessage");


    // Load personalized birthday details
    if (typeof birthdayConfig !== "undefined") {

        if (finalRecipient) {
            finalRecipient.textContent = birthdayConfig.recipientName;
        }

        if (finalSender) {
            finalSender.textContent = birthdayConfig.senderName;
        }

        if (finalMessage && birthdayConfig.finalMessage) {
            finalMessage.textContent = birthdayConfig.finalMessage;
        }

    }


    // Final celebration
    if (celebrateButton) {

        celebrateButton.addEventListener("click", () => {

            celebrateButton.disabled = true;
            celebrateButton.textContent = "Celebrating You! ✨";

            if (celebrationMessage) {
                celebrationMessage.hidden = false;
            }

            // Create a magical star burst
            if (typeof createStarBurst === "function") {

                for (let i = 0; i < 5; i++) {

                    setTimeout(() => {

                        createStarBurst(
                            Math.random() * window.innerWidth,
                            Math.random() * window.innerHeight,
                            35
                        );

                    }, i * 350);

                }

            }

        });

    }

});
