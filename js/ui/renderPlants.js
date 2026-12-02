export function renderPlants(plants){
    const container = document.getElementById("plants-container")
    if(!container){
        return
    }
    plants.forEach((plant) => {
        let card = document.createElement("div");

        let name = document.createElement("h3");
        name.textContent = plant.name;
        name.classList.add("text-lg", "font-bold", "text-gray-800", "mb-2");

        let scientificName = document.createElement("p");
        scientificName.textContent = "Scientific Name: " + plant.scientificName;

        let quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + plant.quantity;

        let category = document.createElement("p");
        category.textContent = "Category: " + plant.category;

        let price = document.createElement("p");
        price.textContent = "Prix: " + plant.price + " MAD";

        let image = document.createElement("img");
        image.src = plant.image;
        image.alt = plant.name;
        image.classList.add("w-full", "h-48", "object-cover", "rounded-lg");

        let exposition = document.createElement("p");
        exposition.textContent = "Exposition: " + plant.exposition;

        let watering = document.createElement("p");
        watering.textContent = "Watering: " + plant.watering;
        card.classList.add("bg-white", "p-5", "rounded-xl", "shadow-sm", "border");

        let editebtn = document.createElement("button")
        editebtn.textContent = "Modifier"
        editebtn.classList.add("border", "border-green-700", "text-green-700", "px-4", "py-2", "rounded-lg");

        let deletebtn = document.createElement("button")
        deletebtn.textContent = "Supprimer"
        deletebtn.classList.add("border", "border-red-700", "text-red-700", "px-4", "py-2", "rounded-lg");

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(scientificName);
        card.appendChild(category);
        card.appendChild(exposition);
        card.appendChild(watering);
        card.appendChild(quantity);
        card.appendChild(price);
        card.appendChild(editebtn);
        card.appendChild(deletebtn)

        container.appendChild(card);
    });
}