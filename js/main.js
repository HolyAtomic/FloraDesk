import { getPlants } from "./services/plantService.js";
import { renderKpis } from "./ui/renderKpis.js";
import { renderPlants } from "./ui/renderPlants.js";
import { openmodal, closemodal } from "./ui/modal.js";


document.getElementById("add-plant-btn")?.addEventListener("click", openmodal);
document.getElementById("close-btn")?.addEventListener("click", closemodal);

async function init(){
    let plants = await getPlants()
    renderPlants(plants)
    renderKpis(plants)
}
init()