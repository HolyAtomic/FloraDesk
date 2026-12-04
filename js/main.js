import { getPlants, addplants, editplant } from "./services/plantService.js";
import { renderKpis } from "./ui/renderKpis.js";
import { renderPlants } from "./ui/renderPlants.js";
import { openmodal, closemodal, closeEditModal } from "./ui/modal.js";
import { categoryAndSorting , searching } from "./utils/filters.js";
import { validateName, validateText, validateQuantity, validatePrice } from "./utils/validators.js";
import { getmeteo, getwehather } from "./services/weatherService.js";
import { rendermeteo } from "./ui/renderWeather.js";


document.getElementById("add-plant-btn")?.addEventListener("click", openmodal);
document.getElementById("close-btn")?.addEventListener("click", closemodal);
document.getElementById("close-edit-btn")?.addEventListener("click", closeEditModal);

async function init() {
    let plants
    //handling error dyal fetch w kda
    try {
        plants = await getPlants()
    } catch (error) {
        console.log(error)

        let container = document.getElementById("plants-container")
        container.textContent = ""
        let mssg = document.createElement("h1")
        mssg.textContent = "Impossible de charger les plantes. Veuillez réessayer."
        mssg.classList.add("text-center", "text-red-900","col-span-full","py-10","text-lg") 
        container.appendChild(mssg)
        return       
    }
    // Form 1 : Ajouter une plante
    document.getElementById("plantform")?.addEventListener("submit", event => {
        event.preventDefault()
        let error = document.getElementById("form-error")
        let formdata = new FormData(event.target)

        let name = formdata.get("name")
        let scientificName = formdata.get("scientificName")
        let plantCategory = formdata.get("category")
        let exposition = formdata.get("exposition")
        let watering = formdata.get("watering")
        let quantity = formdata.get("quantity")
        let price = formdata.get("price")
        let image = formdata.get("image")

        if (!validateName(name)) {
            error.textContent = "Nom invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(scientificName)) {
            error.textContent = "Nom scientifique invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(plantCategory)) {
            error.textContent = "Catégorie invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(exposition)) {
            error.textContent = "Exposition invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(watering)) {
            error.textContent = "Arrosage invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateQuantity(quantity)) {
            error.textContent = "Quantité invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validatePrice(price)) {
            error.textContent = "Prix invalide !"
            error.classList.remove("hidden")
            return
        }

        error.classList.add("hidden")

        let plant = {
            id: formdata.get("id"),
            name: name,
            scientificName: scientificName,
            category: plantCategory,
            exposition: exposition,
            watering: watering,
            quantity: parseInt(quantity),
            price: parseFloat(price),
            image: image
        }
        addplants(plants, plant)
        renderPlants(plants)
        renderKpis(plants)
        closemodal()
        event.target.reset()
    })

    // Form 2 : Modifier une plante
    document.getElementById("editform")?.addEventListener("submit", event => {
        event.preventDefault()
        let error = document.getElementById("edit-error")
        let formdata = new FormData(event.target)

        let name = formdata.get("name")
        let scientificName = formdata.get("scientificName")
        let plantCategory = formdata.get("category")
        let exposition = formdata.get("exposition")
        let watering = formdata.get("watering")
        let quantity = formdata.get("quantity")
        let price = formdata.get("price")
        let image = formdata.get("image")

        if (!validateName(name)) {
            error.textContent = "Nom invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(scientificName)) {
            error.textContent = "Nom scientifique invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(plantCategory)) {
            error.textContent = "Catégorie invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(exposition)) {
            error.textContent = "Exposition invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateText(watering)) {
            error.textContent = "Arrosage invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validateQuantity(quantity)) {
            error.textContent = "Quantité invalide !"
            error.classList.remove("hidden")
            return
        }
        if (!validatePrice(price)) {
            error.textContent = "Prix invalide !"
            error.classList.remove("hidden")
            return
        }

        error.classList.add("hidden")

        let plant = {
            id: formdata.get("id"),
            name: name,
            scientificName: scientificName,
            category: plantCategory,
            exposition: exposition,
            watering: watering,
            quantity: parseInt(quantity),
            price: parseFloat(price),
            image: image
        }
        editplant(plants, plant.id, plant)
        renderPlants(plants)
        renderKpis(plants)
        closeEditModal()
    })


    let cityInput = document.getElementById("meteo-search");
    let searchBtn = document.getElementById("submit");
    let mssg = document.getElementById("weather-message");

    searchBtn.addEventListener("click", async () => {
        let cityName = cityInput.value.trim();

        if (!cityName) {
            mssg.textContent = "Veuillez saisir une ville.";
            mssg.classList.remove("text-green-100");
            mssg.classList.add("text-red-200");
            return;
        }

        mssg.classList.remove("text-red-200");
        mssg.classList.add("text-green-100");
        mssg.textContent = "Chargement de la météo...";

        try {
            let city = await getmeteo(cityName);

            let weather = await getwehather(
                city.latitude,
                city.longitude
            );

            rendermeteo(weather)

            mssg.textContent = `Météo de ${city.name} mise à jour !`;
            
        } catch (error) {
            console.error(error);
            
            mssg.textContent = error.message;
            mssg.classList.remove("text-green-100");
            mssg.classList.add("text-red-200");
        }
    });
    
    
    renderPlants(plants)
    renderKpis(plants)
    searching(plants)
    categoryAndSorting(plants)

}
init()