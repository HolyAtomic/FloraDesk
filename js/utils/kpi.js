export function getTotalReferences(plants){
    return plants.length
}
export function getTotalQuantity(plants){
    let result = plants.reduce((total, plant) => {
        return total + plant.quantity
    },0)
    return result
}
export function getTotalstockvalue(plants){
    let result = plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price)
    },0)
    return result
}