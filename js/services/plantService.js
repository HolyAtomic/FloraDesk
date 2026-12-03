export async function getPlants() {
    try {
        let data = await fetch("./data/plants.json");
        if(!data.ok){
            throw new Error("Impossible de charger les plantes");
        }
        let plant = await data.json();
        return plant.plants
        
    } catch (error) {
        throw error
    }
}
export function addplants(plants, plant){
    plants.push(plant)
}
export function deleteplants(plants, plantid){
    let index = plants.findIndex(plant => plant.id === plantid);
    if (index !== -1) {
        plants.splice(index, 1);
    }
}
export function editplant(plants, plantid, newplant){
    let i = 0
    while(i < plants.length){
        if(plants[i].id === plantid){
            plants[i] = newplant
            break
        }
        i++
    }
}