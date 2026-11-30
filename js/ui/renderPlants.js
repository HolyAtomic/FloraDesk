export function renderPlants(plants){
    const container = document.getElementById("plants-container")
    console.log(container)
    let i = 0
    while(i < plants.length){
        let card = document.createElement("div")
        let name = document.createElement("h3")
        name.textContent = plants[i].name
        name.classList.add("text-lg", "font-bold", "text-gray-800", "mb-2")
        let scientificName = document.createElement("p")
        scientificName.textContent = 'ScientificName: '+ plants[i].scientificName
        let quantity = document.createElement("p")
        quantity.textContent = 'Quantity: ' + plants[i].quantity
        let category = document.createElement("p")
        category.textContent = 'Category: ' + plants[i].category
        let price = document.createElement("p")
        price.textContent = 'Prix: ' + plants[i].price + ' MAD'
        let image = document.createElement("img")
        image.src = plants[i].image
        image.alt = plants[i].name
        image.classList.add("w-full", "h-48", "object-cover", "rounded-lg")
        card.classList.add("bg-white", "p-5", "rounded-xl", "shadow-sm", "border")
        let exposition = document.createElement("p")
        exposition.textContent = 'Exposition: ' + plants[i].exposition 
        let watering = document.createElement("p")
        watering.textContent = 'Watering: ' + plants[i].watering
        card.appendChild(name)
        card.appendChild(image)
        container.appendChild(card)
        card.appendChild(scientificName)
        card.appendChild(category)
        card.appendChild(exposition)
        card.appendChild(watering)
        card.appendChild(quantity)
        card.appendChild(price)
        i++
    }
}