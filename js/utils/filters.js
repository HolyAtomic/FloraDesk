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
export function categoryAndSorting(plants){
    let categorySrc = document.getElementById("category")
    let sortSrc = document.getElementById("trie")
    if (!categorySrc || !sortSrc) return

    function update(){
        let searching = categorySrc.value.toLowerCase()
        let sorting = sortSrc.value
        let result

        if(searching === "toutes les catégories"){
            result = [...plants]
        }else{
            result = plants.filter(plant => {
                return plant.category.toLowerCase().includes(searching)
            })
        }
        if(sorting === "name-asc"){
            result.sort((a, b) => a.name.localeCompare(b.name))
        }else if(sorting === "name-desc"){
            result.sort((a, b) => b.name.localeCompare(a.name))
        }else if(sorting === "price-asc"){
            result.sort((a, b) => a.price - b.price)
        }else if(sorting === "price-desc"){
            result.sort((a, b) => b.price - a.price)
        }else if(sorting === "quantite-croissante"){
            result.sort((a, b) => a.quantity - b.quantity)
        }else if(sorting === "quantite-decroissante"){
            result.sort((a, b) => b.quantity - a.quantity)
        }
        renderPlants(result)
    }

    categorySrc.addEventListener("change", update)
    sortSrc.addEventListener("change", update)
}