import { getPlants } from "./services/plantService.js";
import { renderKpis } from "./ui/renderKpis.js";
import { renderPlants } from "./ui/renderPlants.js";

async function init(){
    let plants = await getPlants()
    renderPlants(plants)
    renderKpis(plants)
}
init()