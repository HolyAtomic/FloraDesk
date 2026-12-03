export function openmodal() {
    const modal = document.getElementById("plant-modal")
    modal.classList.remove("hidden")
    modal.classList.add("flex")
}

export function closemodal() {
    const modal = document.getElementById("plant-modal")
    modal.classList.add("hidden")
    modal.classList.remove("flex")
    document.getElementById("form-error")?.classList.add("hidden")
}

export function openEditModal() {
    const modal = document.getElementById("edit-modal")
    modal.classList.remove("hidden")
    modal.classList.add("flex")
}

export function closeEditModal() {
    const modal = document.getElementById("edit-modal")
    modal.classList.add("hidden")
    modal.classList.remove("flex")
    document.getElementById("edit-error")?.classList.add("hidden")
}