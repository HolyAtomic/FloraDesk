import { getPlants, addplants, editplant } from "./services/plantService.js";
import { renderKpis } from "./ui/renderKpis.js";
import { renderPlants } from "./ui/renderPlants.js";
import { openmodal, closemodal, closeEditModal } from "./ui/modal.js";


document.getElementById("add-plant-btn")?.addEventListener("click", openmodal);
document.getElementById("close-btn")?.addEventListener("click", closemodal);
document.getElementById("close-edit-btn")?.addEventListener("click", closeEditModal);

async function init(){
    let plants = await getPlants()

    // Form 1 : Ajouter une plante
    document.getElementById("plantform")?.addEventListener("submit", event => {
        event.preventDefault()
        let formdata = new FormData(event.target)
        let plant = {
            id: "plt-" + Date.now(),
            name: formdata.get("name"),
            scientificName: formdata.get("scientificName"),
            category: formdata.get("category"),
            exposition: formdata.get("exposition"),
            watering: formdata.get("watering"),
            quantity: parseInt(formdata.get("quantity")),
            price: parseFloat(formdata.get("price")),
            image: formdata.get("image")
        }
        addplants(plants, plant)
        renderPlants(plants)
        renderKpis(plants)
        closemodal()
        event.target.reset()
    })

    // Form 2 : Modifier une plante
    document.getElementById("editform")?.addEventListener("submit", event => {
        event.preventDefault()
        let formdata = new FormData(event.target)
        let plant = {
            id: formdata.get("id"),
            name: formdata.get("name"),
            scientificName: formdata.get("scientificName"),
            category: formdata.get("category"),
            exposition: formdata.get("exposition"),
            watering: formdata.get("watering"),
            quantity: parseInt(formdata.get("quantity")),
            price: parseFloat(formdata.get("price")),
            image: formdata.get("image")
        }
        editplant(plants, plant.id, plant)
        renderPlants(plants)
        renderKpis(plants)
        closeEditModal()
    })

    renderPlants(plants)
    renderKpis(plants)
}
init()