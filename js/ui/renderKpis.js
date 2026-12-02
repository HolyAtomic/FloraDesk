import { getTotalQuantity , getTotalstockvalue, getTotalReferences} from "../utils/kpi.js";

export function renderKpis(plants){
    let totalreferences = document.getElementById("total-references")
    let totalquantity = document.getElementById("total-quantity")
    let totalstockvalue = document.getElementById("total-stock-value")
    if(!totalquantity || !totalreferences || !totalstockvalue){
        return
    }
    totalreferences.textContent = getTotalReferences(plants)
    totalquantity.textContent = getTotalQuantity(plants)
    totalstockvalue.textContent = getTotalstockvalue(plants) + ' MAD'
}