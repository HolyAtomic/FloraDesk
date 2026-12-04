import { openEditModal } from "./modal.js";
import { deleteplants } from "../services/plantService.js";
import { renderKpis } from "./renderKpis.js";
export function renderPlants(plants){
    const container = document.getElementById("plants-container")
    if(!container){
        return
    }
    container.textContent = ""
    if(plants.length === 0){
        let empty = document.createElement("p")
        empty.textContent = "Aucune plante trouvée 🌱"
        empty.classList.add("text-center","col-span-full","gap-20", "text-grey-500", "py-10", "text-lg")
        container.appendChild(empty)
        return
    }
    plants.forEach((plant) => {
        let card = document.createElement("div")
        card.classList.add("bg-white", "p-5", "rounded-xl", "shadow-sm", "border", "flex", "flex-col", "gap-2")

        let image = document.createElement("img")
        image.src = plant.image
        image.alt = plant.name
        image.classList.add("w-full", "h-48", "object-cover", "rounded-lg", "mb-2")

        let name = document.createElement("h3")
        name.textContent = plant.name
        name.classList.add("text-lg", "font-bold", "text-gray-800")

        let scientificName = document.createElement("p")
        scientificName.textContent = plant.scientificName
        scientificName.classList.add("text-sm", "italic", "text-gray-500")

        let category = document.createElement("p")
        category.textContent = "Catégorie : " + plant.category
        category.classList.add("text-sm", "text-green-700", "font-semibold")

        let exposition = document.createElement("p")
        exposition.textContent = "Exposition : " + plant.exposition
        exposition.classList.add("text-sm", "text-gray-600")

        let watering = document.createElement("p")
        watering.textContent = "Arrosage : " + plant.watering
        watering.classList.add("text-sm", "text-gray-600")

        let quantity = document.createElement("p")
        quantity.textContent = "Quantité : " + plant.quantity
        quantity.classList.add("text-sm", "text-gray-600")
        if(plant.quantity <= 5){
            let alert = document.createElement("span")
            alert.textContent += "Stock critique !"
            alert.classList.add("text-red-700", "font-bold", "px-2", "py-1", "rounded-lg", "bg-red-100")
            card.appendChild(alert)
        }
        let price = document.createElement("p")
        price.textContent = "Prix : " + plant.price + " MAD"
        price.classList.add("text-lg", "font-bold", "text-green-700", "mt-1")

        let buttons = document.createElement("div")
        buttons.classList.add("flex", "gap-3", "mt-auto", "pt-3")

        let editebtn = document.createElement("button")
        editebtn.textContent = "Modifier"
        editebtn.classList.add("flex-1", "border", "border-green-700", "text-green-700", "px-4", "py-2", "rounded-lg", "hover:bg-green-700", "hover:text-white")

        editebtn.addEventListener("click", () => {
            document.getElementById("edit-id").value = plant.id
            document.getElementById("edit-name").value = plant.name
            document.getElementById("edit-scientificName").value = plant.scientificName
            document.getElementById("edit-category").value = plant.category
            document.getElementById("edit-exposition").value = plant.exposition
            document.getElementById("edit-watering").value = plant.watering
            document.getElementById("edit-quantity").value = plant.quantity
            document.getElementById("edit-price").value = plant.price
            document.getElementById("edit-img").value = plant.image
            openEditModal()
        })
        let deletebtn = document.createElement("button")
        deletebtn.textContent = "Supprimer"
        deletebtn.classList.add("flex-1", "border", "border-red-700", "text-red-700", "px-4", "py-2", "rounded-lg", "hover:bg-red-700", "hover:text-white")
        deletebtn.addEventListener("click", () => {
            if (confirm("Êtes-vous sûr de vouloir supprimer cette plante ?")) {
                deleteplants(plants, plant.id)
                renderPlants(plants)
                renderKpis(plants)
            }
        })
        buttons.appendChild(editebtn)
        buttons.appendChild(deletebtn)

        card.appendChild(image)
        card.appendChild(name)
        card.appendChild(scientificName)
        card.appendChild(category)
        card.appendChild(exposition)
        card.appendChild(watering)
        card.appendChild(quantity)
        card.appendChild(price)
        card.appendChild(buttons)

        container.appendChild(card)
    })
}