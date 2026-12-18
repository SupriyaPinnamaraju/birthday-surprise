
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. LOAD PERSONALIZED DETAILS
    // =====================================

    const wishRecipient = document.getElementById("wishRecipient");
    const wishSender = document.getElementById("wishSender");
    const wishMessage = document.getElementById("wishMessage");

    if (typeof birthdayConfig !== "undefined") {

        if (wishRecipient) {
            wishRecipient.textContent = birthdayConfig.recipientName;
        }

        if (wishSender) {
            wishSender.textContent = birthdayConfig.senderName;
        }

        if (wishMessage) {
            wishMessage.textContent = birthdayConfig.finalMessage;
        }
    }


    // =====================================
    // 2. CONTINUE TO MEMORIES PAGE
    // =====================================

    const continueButton = document.getElementById("continueToMemories");

    if (continueButton) {

        continueButton.addEventListener("click", () => {

            window.location.href = "memories.html";

        });
    }


    // =====================================
    // 3. MAGICAL STAR EFFECT
    // =====================================

    if (typeof createStarBurst === "function") {

        setTimeout(() => {

            createStarBurst(
                window.innerWidth / 2,
                window.innerHeight / 2,
                30
            );

        }, 1000);
    }

});
