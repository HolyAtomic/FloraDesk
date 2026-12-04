export async function getmeteo(city){
    try {
        let search = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&countryCode=MA`)
        if(!search.ok){
            throw Error("Erreur lors de la recherche de la ville")
        }
        let data = await search.json()
        if(!data.results || data.results.length === 0){
            throw Error("Ville introuvable")
        }
        return data.results[0]
    } catch (error) {
        throw error
    }

}