export function renderPlants(plants){
    const container = document.getElementById("plants-container")
    if(!container){
        return
    }
    // container.innerHTML = ""
    plants.forEach((plant) => {
        let card = document.createElement("div");
        card.classList.add("bg-white", "p-5", "rounded-xl", "shadow-sm", "border", "flex", "flex-col", "gap-2");

        let image = document.createElement("img");
        image.src = plant.image;
        image.alt = plant.name;
        image.classList.add("w-full", "h-48", "object-cover", "rounded-lg", "mb-2");

        let name = document.createElement("h3");
        name.textContent = plant.name;
        name.classList.add("text-lg", "font-bold", "text-gray-800");

        let scientificName = document.createElement("p");
        scientificName.textContent = plant.scientificName;
        scientificName.classList.add("text-sm", "italic", "text-gray-500");

        let category = document.createElement("p");
        category.textContent = "Catégorie : " + plant.category;
        category.classList.add("text-sm", "text-green-700", "font-semibold");

        let exposition = document.createElement("p");
        exposition.textContent = "Exposition : " + plant.exposition;
        exposition.classList.add("text-sm", "text-gray-600");

        let watering = document.createElement("p");
        watering.textContent = "Arrosage : " + plant.watering;
        watering.classList.add("text-sm", "text-gray-600");

        let quantity = document.createElement("p");
        quantity.textContent = "Quantité : " + plant.quantity;
        quantity.classList.add("text-sm", "text-gray-600");

        let price = document.createElement("p");
        price.textContent = "Prix : " + plant.price + " MAD";
        price.classList.add("text-lg", "font-bold", "text-green-700", "mt-1");

        let buttons = document.createElement("div");
        buttons.classList.add("flex", "gap-3", "mt-auto", "pt-3");

        let editebtn = document.createElement("button");
        editebtn.textContent = "Modifier";
        editebtn.classList.add("flex-1", "border", "border-green-700", "text-green-700", "px-4", "py-2", "rounded-lg", "hover:bg-green-700", "hover:text-white");

        let deletebtn = document.createElement("button");
        deletebtn.textContent = "Supprimer";
        deletebtn.classList.add("flex-1", "border", "border-red-700", "text-red-700", "px-4", "py-2", "rounded-lg", "hover:bg-red-700", "hover:text-white");

        buttons.appendChild(editebtn);
        buttons.appendChild(deletebtn);

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(scientificName);
        card.appendChild(category);
        card.appendChild(exposition);
        card.appendChild(watering);
        card.appendChild(quantity);
        card.appendChild(price);
        card.appendChild(buttons);

        container.appendChild(card);
    });
}