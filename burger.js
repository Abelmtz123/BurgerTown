"use strict";

const getElement = selector => document.querySelector(selector);
const getCheckedValue = name => {
    const selected = document.querySelector(`input[name="${name}"]:checked`);
    return selected ? selected.value : "";
};

const formatMoney = amount => `$${amount.toFixed(2)}`;

class MenuItem {
    constructor(category, type, size, price, toppings = []) {
        this.category = category;
        this.type = type;
        this.size = size;
        this.price = price;
        this.toppings = toppings;
    }

    getDescription() {
        if (this.category === "burger") {
            if (this.type === "cheese") {
                return `${this.size} cheeseburger - ${formatMoney(this.price)}`;
            } else {
                return `${this.size} burger - ${formatMoney(this.price)}`;
            }
        } else if (this.category === "drink") {
            return `${this.size} ${this.type} ${formatMoney(this.price)}`;
        } else {
            if (this.type === "curly") {
                return `${this.size} curly fries - ${formatMoney(this.price)}`;
            } else {
                return `${this.size} fries - ${formatMoney(this.price)}`;
            }
        }
    }

    getHtml() {
        let html = `<div class="order-item">`;
        html += `<p>${this.getDescription()}</p>`;

        if (this.toppings.length > 0) {
            html += "<ul>";

            for (let topping of this.toppings) {
                html += `<li>${topping}</li>`;
            }

            html += "</ul>";
        }

        html += "</div>";
        return html;
    }
}

class Order {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    clearOrder() {
        this.items = [];
    }

    getTotal() {
        let total = 0;

        for (let item of this.items) {
            total += item.price;
        }

        return total;
    }

    getHtml() {
        let html = "";

        for (let item of this.items) {
            html += item.getHtml();
        }

        if (this.items.length > 0) {
            html += `<p id="total">Total: ${formatMoney(this.getTotal())}</p>`;
        }

        return html;
    }
}

const order = new Order();

const getBurgerPrice = (type, size) => {
    let price = 0;

    if (size === "single") {
        price = 5.00;
    } else {
        price = 7.00;
    }

    if (type === "cheese") {
        price += 1.00;
    }

    return price;
};

const getDrinkPrice = (type, size) => {
    if (type === "water") {
        return 0;
    }

    if (size === "small") {
        return 2.75;
    } else if (size === "medium") {
        return 3.25;
    } else {
        return 3.75;
    }
};

const getFriesPrice = (type, size) => {
    let price = 0;

    if (size === "small") {
        price = 2.50;
    } else if (size === "medium") {
        price = 3.00;
    } else {
        price = 3.50;
    }

    if (type === "curly") {
        price += 0.25;
    }

    return price;
};

const getBurger = () => {
    let type = getCheckedValue("burger_type");
    let size = getCheckedValue("burger_size");

    const toppingBoxes = document.querySelectorAll("#toppings input[type='checkbox']:checked");
    const toppings = [];

    for (let box of toppingBoxes) {
        toppings.push(box.value);
    }

    // If only toppings are selected, do not add a burger
    if (type === "" && size === "") {
        return null;
    }

    // Default burger values
    if (type === "") {
        type = "regular";
    }

    if (size === "") {
        size = "single";
    }

    const price = getBurgerPrice(type, size);
    return new MenuItem("burger", type, size, price, toppings);
};

const getDrink = () => {
    let type = getCheckedValue("drink_type");
    let size = getCheckedValue("drink_size");

    // Only add drink if the user selected something from the drink section
    if (type === "" && size === "") {
        return null;
    }

    // Default drink values
    if (type === "") {
        type = "water";
    }

    if (size === "") {
        size = "small";
    }

    const price = getDrinkPrice(type, size);
    return new MenuItem("drink", type, size, price);
};

const getFries = () => {
    let type = getCheckedValue("fry_type");
    let size = getCheckedValue("fry_size");

    // Only add fries if the user selected something from the fries section
    if (type === "" && size === "") {
        return null;
    }

    // Default fries values
    if (type === "") {
        type = "regular";
    }

    if (size === "") {
        size = "small";
    }

    const price = getFriesPrice(type, size);
    return new MenuItem("fries", type, size, price);
};

const displayOrder = () => {
    getElement("#order_details").innerHTML = order.getHtml();
};

const clearMenuSelections = () => {
    const selectedInputs = document.querySelectorAll("input:checked");

    for (let input of selectedInputs) {
        input.checked = false;
    }
};

document.addEventListener("DOMContentLoaded", () => {

    getElement("#add_order").addEventListener("click", () => {
        const burger = getBurger();
        const drink = getDrink();
        const fries = getFries();

        if (burger !== null) {
            order.addItem(burger);
        }

        if (drink !== null) {
            order.addItem(drink);
        }

        if (fries !== null) {
            order.addItem(fries);
        }

        displayOrder();
        clearMenuSelections();
    }); 

    getElement("#clear_order").addEventListener("click", () => {
        order.clearOrder();
        displayOrder();
        clearMenuSelections();
    });
    
});