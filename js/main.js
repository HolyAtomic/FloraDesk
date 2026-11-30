import { getPlants } from "./services/plantService.js";
import { renderPlants } from "./ui/renderPlants.js";

async function init(){
    let plants = await getPlants()
    renderPlants(plants)
}
init()