// --- Clasificación de Productos e Impuestos ---

// 1. Captura de datos
let nombre = prompt("Nombre del producto:");
let precio = parseFloat(prompt("Precio del producto ($):"));
let categoria = prompt("Categoría (tecnología, alimentos, ropa):").toLowerCase();

let impuesto = 0;
let clasificacion = "";
let tasa = 0;

// 2. Lógica de clasificación y cálculo
switch (categoria) {
    case "tecnología":
        if (precio > 1000) {
            clasificacion = "Tecnología de Lujo";
            tasa = 0.25; // 25% de impuesto
        } else {
            clasificacion = "Tecnología Estándar";
            tasa = 0.15; // 15% de impuesto
        }
        break;

    case "alimentos":
        if (precio > 50) {
            clasificacion = "Alimento Premium";
            tasa = 0.05; // 5% de impuesto
        } else {
            clasificacion = "Alimento Básico (Canasta Familiar)";
            tasa = 0;    // Exento de impuestos
        }
        break;

    case "ropa":
        if (precio > 200) {
            clasificacion = "Ropa de Marca / Alta Gama";
            tasa = 0.18; // 18% de impuesto
        } else {
            clasificacion = "Ropa Esencial";
            tasa = 0.10; // 10% de impuesto
        }
        break;

    default:
        console.log("⚠️ Categoría no reconocida. Se aplicará impuesto general del 12%.");
        clasificacion = "Genérico";
        tasa = 0.12;
}

// 3. Cálculos finales
impuesto = precio * tasa;
let precioFinal = precio + impuesto;

// 4. Mostrar resultados
console.log(`--- Recibo de Clasificación ---`);
console.log(`Producto: ${nombre}`);
console.log(`Categoría: ${categoria.toUpperCase()}`);
console.log(`Clasificación: ${clasificacion}`);
console.log(`Precio Base: $${precio.toFixed(2)}`);
console.log(`Impuesto (${(tasa * 100)}%): $${impuesto.toFixed(2)}`);
console.log(`Precio Total: $${precioFinal.toFixed(2)}`);