export function openmodal() {
    const modal = document.getElementById("plant-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

export function closemodal() {
    const modal = document.getElementById("plant-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}