export async function getPlants(){
    let data = await fetch("./data/plants.json")
    let plants = await data.json()
    return plants.plants
}
