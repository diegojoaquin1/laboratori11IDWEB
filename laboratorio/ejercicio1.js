let presupuesto = parseFloat(prompt("Ingresa tu presupuesto:"));
let carrito = [];
let total = 0;
let continuar = true;

while (continuar && total < presupuesto) {
    let precio = parseFloat(prompt("Ingresa el precio del producto:"));
    
    if (total + precio <= presupuesto) {
        carrito.push(precio);
        total += precio;
        alert(`Producto agregado. Total actual: S/.${total.toFixed(2)}`);
    } else {
        alert("No puedes agregar este producto, excede tu presupuesto");
    }
    
    if (total < presupuesto) {
        continuar = confirm("¿Deseas agregar otro producto?");
    } else {
        alert("Has alcanzado tu presupuesto máximo");
    }
}

let descuento = 0;
let mensaje = "";

if (total > 100) {
    descuento = total * 0.10;
    mensaje = "Tiene un descuento del 10%";
} else if (total >= 50 && total <= 100) {
    descuento = total * 0.05;
    mensaje = "Gana un cupón de 5%";
} else {
    mensaje = "No aplica descuento";
}

let totalFinal = total - descuento;

alert(
    `Resumen de compra:\n` +
    `Presupuesto: S/.${presupuesto.toFixed(2)}\n` +
    `Total productos: S/.${total.toFixed(2)}\n` +
    `${mensaje}\n` +
    `Descuento: S/.${descuento.toFixed(2)}\n` +
    `Total final: S/.${totalFinal.toFixed(2)}`
);