
document.addEventListener("DOMContentLoaded", () => {

    const giftBox = document.getElementById("giftBox");
    const giftScene = document.getElementById("giftScene");
    const unwrapButton = document.getElementById("unwrapGift");
    const giftMessage = document.getElementById("giftMessage");
    const continueButton = document.getElementById("continueToCake");

    if (
        !giftBox ||
        !giftScene ||
        !unwrapButton ||
        !giftMessage ||
        !continueButton
    ) {
        console.error("Gift section elements are missing.");
        return;
    }

    // Open the gift box
    unwrapButton.addEventListener("click", () => {

        giftBox.classList.add("opened");
        giftScene.classList.add("opened");

        unwrapButton.disabled = true;
        unwrapButton.textContent = "Your Surprise Is Here! 💜";

        // Reveal the personalized message
        setTimeout(() => {
            giftMessage.hidden = false;

            giftMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 900);

        // Golden star burst
        if (typeof createStarBurst === "function") {
            createStarBurst(
                window.innerWidth / 2,
                window.innerHeight / 2,
                35
            );
        }
    });

   
// Continue to the birthday cake page
continueButton.addEventListener("click", () => {
    window.location.href = "cake.html";
});


});
