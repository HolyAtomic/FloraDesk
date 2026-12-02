export async function getPlants() {
    let data = await fetch("./data/plants.json");
    let plant = await data.json();
    return plant.plants
}
export function addplants(plants, plant){
    plants.push(plant)
}
export function deleteplants(plants, plantid){
    let i = 0
    while(i < plants.length){
        if(plants[i].id === plantid){
            plants.splice(i, 1)
            break
        }
        i++
    }
}