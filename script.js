document.addEventListener("DOMContentLoaded", () => {
    const galleryCards = document.querySelectorAll(".gallery-card");
    const modal = document.getElementById("galleryModal");
    const closeBtn = document.getElementById("closeModal");
    const modalMedia = document.getElementById("modalMedia");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");

    if (!modal || galleryCards.length === 0) return;

    galleryCards.forEach((card) => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h3").textContent;
            const desc = card.querySelector("p").textContent;
            const img = card.querySelector(".gallery-image img");
            const placeholderText = card.querySelector(".gallery-image span");

            modalTitle.textContent = title;
            modalDesc.textContent = desc;
            modalMedia.innerHTML = "";

            if (img) {
                const clonedImg = document.createElement("img");
                clonedImg.src = img.src;
                clonedImg.alt = img.alt || title;
                modalMedia.appendChild(clonedImg);
            } else if (placeholderText) {
                modalMedia.textContent = placeholderText.textContent;
            }

            modal.classList.add("show");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    const closeModal = () => {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
    };

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });
});