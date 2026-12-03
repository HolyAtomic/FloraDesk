import { renderPlants } from "../ui/renderPlants.js"
export function searching(plants){
    let src = document.getElementById("search-input")
    if (!src) return
    src.addEventListener("input", (e) => {
        let search = e.target.value.trim().toLowerCase()
        let result = plants.filter(plant => {
            return plant.name.toLowerCase().includes(search) || plant.scientificName.toLowerCase().includes(search)
        })
        renderPlants(result)
    })
}
export function category(plants){
    let result
    let src = document.getElementById("category")
    if (!src) return
    src.addEventListener("change", (e) => {
        let searching = e.target.value.toLowerCase()
        if(searching === "toutes les catégories"){
            result = plants
        }else{
            result = plants.filter(plant => {
            return plant.category.toLowerCase().includes(searching)
        })
        }
        renderPlants(result)
    })
}
export function sorting(plants){
    let src = document.getElementById("trie")
    if (!src) return
    src.addEventListener("change", (e) => {
        let sorting = e.target.value
        let result = [...plants]
        if(sorting === "name-asc"){
            result.sort((a ,b) => a.name.localeCompare(b.name))
        }else if(sorting === "name-desc"){
            result.sort((a,b) => b.name.localeCompare(a.name))
        }else if(sorting === "price-asc"){
            result.sort((a,b) => a.price - b.price)
        }else if(sorting === "price-desc"){
            result.sort((a,b) => b.price - a.price)
        }else if(sorting === "quantite-decroissante"){
            result.sort((a,b) => a.quantity - b.quantity)
        }else if(sorting === "quantite-croissante"){
            result.sort((a,b) => b.quantity - a.quantity)
        }
        else{
            result = plants
        }
        renderPlants(result)
    })
}