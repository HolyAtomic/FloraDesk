export function renderPlants(plants){
    const container = document.getElementById("plants-container")
    console.log(container)
    let i = 0
    while(i < plants.length){
        let card = document.createElement("div")
        card.textContent = plants[i].name
        let scientificName = document.createElement("p")
        scientificName.textContent = plants[i].scientificName
        card.classList.add("bg-white", "p-5", "rounded-xl", "shadow-sm", "border")
        container.appendChild(card);
        card.appendChild(scientificName)
        i++
    }
}