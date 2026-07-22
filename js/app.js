const botones = document.querySelectorAll(".card button");
botones.forEach((boton) => {
    boton.addEventListener("click", () => {
        const producto = boton.parentElement.querySelector("h3").textContent;
        const precio = boton.parentElement.querySelector("p").textContent;
        const mensaje = 
        `Hola Speed Wheels SV %0A Quiero realizar un pedido:%0A%0A Producto: ${producto}%0A ${precio}%0A%0A Me confirma por favor si lo tiene disponible. ¡Gracias`;
        const numero = "50375735058";
        const url = `https://wa.me/${numero}?text=${mensaje}`;
        window.open(url, "_blank");
    });
});