// --- Verificación de Año Bisiesto y Edad ---

// 1. Obtenemos el año de nacimiento y definimos el año actual
const anioActual = 2026;
let anioNacimiento = parseInt(prompt("¿En qué año naciste?"));

// 2. Lógica para determinar si el año es bisiesto
// Un año es bisiesto si es divisible por 4 Y (no por 100 O sí por 400)
let esBisiesto = (anioNacimiento % 4 === 0 && anioNacimiento % 100 !== 0) || (anioNacimiento % 400 === 0);

if (esBisiesto) {
    console.log(`🌟 El año ${anioNacimiento} fue un año bisiesto.`);
} else {
    console.log(`📅 El año ${anioNacimiento} no fue un año bisiesto.`);
}

// 3. Cálculo de la edad
let edad = anioActual - anioNacimiento;
console.log(`Tienes (o vas a cumplir) ${edad} años.`);

// 4. Verificación de mayoría de edad
if (edad >= 18) {
    console.log("✅ Eres mayor de edad. Tienes acceso total.");
} else {
    let faltan = 18 - edad;
    console.log(`🚫 Eres menor de edad. Te faltan ${faltan} años para la mayoría de edad.`);
}