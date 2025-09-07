import Cl_Cliente from "./Cl_Cliente.js";
import Cl_Casa from "./Cl_Casa.js";

let cliente1: Cl_Cliente = new Cl_Cliente("Luis", 100, 0, 0, 2);
let cliente2: Cl_Cliente = new Cl_Cliente("Ana", 50, 1, 2, 0);
let cliente3: Cl_Cliente = new Cl_Cliente("José", 100, 2, 4, 0);
let cliente4: Cl_Cliente = new Cl_Cliente("Carmen", 20, 2, 0, 0);
let cliente5: Cl_Cliente = new Cl_Cliente("Eva", 50, 3, 1, 0);

let casa = new Cl_Casa();
casa.procesarCliente(cliente1);
casa.procesarCliente(cliente2);
casa.procesarCliente(cliente3);
casa.procesarCliente(cliente4);
casa.procesarCliente(cliente5);

let salida: HTMLElement | null = document.getElementById("salida");
if(salida){
    salida.innerHTML += `<p>${cliente1.nombre} se lleva ${cliente1.billetesLlevados()} billetes</p>`;
    salida.innerHTML += `<p>${cliente2.nombre} se lleva ${cliente2.billetesLlevados()} billetes</p>`;
    salida.innerHTML += `<p>${cliente3.nombre} se lleva ${cliente3.billetesLlevados()} billetes</p>`;
    salida.innerHTML += `<p>${cliente4.nombre} se lleva ${cliente4.billetesLlevados()} billetes</p>`;
    salida.innerHTML += `<p>${cliente5.nombre} se lleva ${cliente5.billetesLlevados()} billetes</p>`;
    salida.innerHTML += `<p>Se cambiaron ${casa.montoTotal()}$</p>`;
    salida.innerHTML += `<p>Quedaron ${casa.total100()} billetes de 100$</p>`;
    salida.innerHTML += `<p>Quedaron ${casa.total50()} billetes de 50$</p>`;
    salida.innerHTML += `<p>Quedaron ${casa.total20()} billetes de 20$</p>`;
    salida.innerHTML += `<p>Quedaron ${casa.total10()} billetes de 10$</p>`;

}

else console.log("No se encontró el elemento");