import { getPlants , addplants} from "./services/plantService.js";
import { renderKpis } from "./ui/renderKpis.js";
import { renderPlants } from "./ui/renderPlants.js";
import { openmodal, closemodal } from "./ui/modal.js";


document.getElementById("add-plant-btn")?.addEventListener("click", openmodal);
document.getElementById("close-btn")?.addEventListener("click", closemodal);

async function init(){
    let plants = await getPlants()
    document.getElementById("plantform")?.addEventListener("submit", event => {
        event.preventDefault()
        let formdata = new FormData(event.target)
        let plant = {
            name: formdata.get("name"),
            scientificName: formdata.get("scientificName"),
            category: formdata.get("category"),
            exposition: formdata.get("exposition"),
            watering: formdata.get("watering"),
            quantity: parseInt(formdata.get("quantity")),
            price: parseFloat(formdata.get("price")),
            image: formdata.get("image")
        }
        addplants(plants , plant)
        renderPlants(plants);
        renderKpis(plants);
        closemodal();
        event.target.reset()
    })
        renderPlants(plants)
        renderKpis(plants)
}
init()