
document.addEventListener("DOMContentLoaded", () => {

    const cakeScene = document.getElementById("cakeScene");
    const lightButton = document.getElementById("lightCandles");
    const wishButton = document.getElementById("makeWish");
    const instruction = document.getElementById("cakeInstruction");
    const surprise = document.getElementById("cakeSurprise");
    const continueButton = document.getElementById("continueToMemories");
    const surpriseMessage = document.getElementById("cakeSurpriseMessage");

    // Check whether cake elements exist
    if (
        !cakeScene ||
        !lightButton ||
        !wishButton ||
        !instruction ||
        !surprise ||
        !continueButton
    ) {
        console.error("Cake page elements are missing.");
        return;
    }

    // STEP 1: Light the candles
    lightButton.addEventListener("click", () => {

        lightButton.hidden = true;

        instruction.textContent =
            "Beautiful! Now close your eyes and make a wish. ✨";

        wishButton.hidden = false;

        
        cakeScene.classList.add("candles-lit");
    });


    // STEP 2: Make a birthday wish
    wishButton.addEventListener("click", () => {

        wishButton.disabled = true;
        wishButton.textContent = "Sending Your Wish... ✨";

        // Blow out the candles
        cakeScene.classList.add("candles-off");

        instruction.textContent =
            "Your wish is travelling through the stars... 💫";

        // Show magical surprise
       
setTimeout(() => {

    if (typeof createStarBurst === "function") {
        createStarBurst(
            window.innerWidth / 2,
            window.innerHeight / 2,
            50
        );
    }

    window.location.href = "wish.html";

}, 1600);
    })

});
