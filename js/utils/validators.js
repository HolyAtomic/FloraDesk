export function validateName(name) {
    let nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,}$/;
    return nameRegex.test(name.trim());
}

export function validateText(text) {
    let textRegex = /^[A-Za-zÀ-ÿ\s'-]{2,}$/;
    return textRegex.test(text.trim());
}

export function validateQuantity(quantity) {
    let quantityRegex = /^\d+$/;
    return quantityRegex.test(quantity);
}

export function validatePrice(price) {
    let priceRegex = /^(?=.*[1-9])\d+(\.\d{1,2})?$/;
    return priceRegex.test(price);
}
