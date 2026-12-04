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
export async function getwehather(latitude,longitude){
    try {
        let search = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation&timezone=auto`)
        if(!search.ok){
            throw Error("Impossible de recuperer la meteo");
        }
        let data = await search.json()
        return data.current
    } catch (error) {
        throw error
    }
}