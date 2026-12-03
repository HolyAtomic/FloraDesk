import { getTotalQuantity , getTotalstockvalue, getTotalReferences , gettotalcriticalstock} from "../utils/kpi.js";

export function renderKpis(plants){
    let totalreferences = document.getElementById("total-references")
    let totalquantity = document.getElementById("total-quantity")
    let totalstockvalue = document.getElementById("total-stock-value")
    let totalcriticalstock = document.getElementById("total-critical-stock")
    if(!totalquantity || !totalreferences || !totalstockvalue){
        return
    }
    totalreferences.textContent = getTotalReferences(plants)
    totalquantity.textContent = getTotalQuantity(plants)
    totalstockvalue.textContent = getTotalstockvalue(plants) + ' MAD'
    totalcriticalstock.textContent = gettotalcriticalstock(plants)
}