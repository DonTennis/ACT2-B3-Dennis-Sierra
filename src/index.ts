import promptSync from "prompt-sync";
import { subtotal, iva, total } from "./calculos.js";

const prompt = promptSync();

const cantidad = Number(prompt("Cuantos productos va a ingresar? "));

const precios: number[] = [];

for (let i = 0; i < cantidad; i++) {
    const precio = Number(prompt(`Precio del producto ${i + 1}: Q`));
    precios.push(precio);
}

const tasa = Number(prompt("Ingrese el porcentaje de IVA: ")) / 100;

const sub = subtotal(precios);
const impuesto = iva(sub, tasa);
const totalCompra = total(sub, impuesto);

console.log("\nResumen de la compra");
console.log("-----------------");
console.log("Precios:", precios);
console.log("Subtotal: Q" + sub.toFixed(2));
console.log("IVA: Q" + impuesto.toFixed(2));
console.log("Total: Q" + totalCompra.toFixed(2));