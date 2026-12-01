export async function getPlants() {
    let data = await fetch("./data/plants.json");
    let plant = await data.json();
    return plant.plants
}
