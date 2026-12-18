
document.addEventListener("DOMContentLoaded", () => {

    // Memory details
    const memories = {
       1: {
    title: "A Beautiful Beginning 💜",
    message: "Every wonderful story has a beginning.",
    image: "assets/photos/memory1.jpg"
},
        2: {
            title: "Little Moments ✨",
            message: "Sometimes the smallest moments create the biggest happiness. Keep collecting these beautiful memories.",
            background: "linear-gradient(145deg, #b879a8, #50325e)"
        },

        3: {
            title: "Forever Treasured ♡",
            message: "Some memories never fade. They stay in our hearts and become stories we tell forever.",
            background: "linear-gradient(145deg, #34406e, #17172f)"
        }
    };


    // Elements
    const memoryCards = document.querySelectorAll(".memory-card");
    const memoryModal = document.getElementById("memoryModal");
    const closeMemory = document.getElementById("closeMemory");

    const modalPhoto = document.getElementById("modalPhoto");
    const modalTitle = document.getElementById("modalTitle");
    const modalMessage = document.getElementById("modalMessage");

    const continueButton = document.getElementById("continueToLetter");


    // Open individual memories
    memoryCards.forEach(card => {

        const openButton = card.querySelector(".memory-open");

        openButton.addEventListener("click", () => {

            const memoryId = card.dataset.memory;
            const selectedMemory = memories[memoryId];

            if (!selectedMemory) return;

            modalTitle.textContent = selectedMemory.title;
            modalMessage.textContent = selectedMemory.message;
            modalPhoto.style.backgroundImage =
    `url("${selectedMemory.image}")`;

modalPhoto.style.backgroundSize = "cover";
modalPhoto.style.backgroundPosition = "center";

            memoryModal.hidden = false;

            document.body.style.overflow = "hidden";

            if (typeof createStarBurst === "function") {
                createStarBurst(
                    window.innerWidth / 2,
                    window.innerHeight / 2,
                    20
                );
            }
        });

    });


    // Close popup
    function closePopup() {
        memoryModal.hidden = true;
        document.body.style.overflow = "";
    }

    closeMemory.addEventListener("click", closePopup);

    memoryModal.addEventListener("click", event => {

        if (event.target === memoryModal) {
            closePopup();
        }

    });


    // Close popup using Escape key
    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && !memoryModal.hidden) {
            closePopup();
        }

    });


    // Continue to letter page
    continueButton.addEventListener("click", () => {

        window.location.href = "letter.html";

    });

});
