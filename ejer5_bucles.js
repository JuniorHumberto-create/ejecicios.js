// --- Suma Condicional de Múltiplos ---

// 1. Solicitamos el límite N
let n = parseInt(prompt("Ingresa un número límite (N):"));

let suma = 0;
let multiplosEncontrados = [];

// 2. Recorremos los números desde 1 hasta N
for (let i = 1; i <= n; i++) {
    // Verificamos si es múltiplo de 3 O de 5
    if (i % 3 === 0 || i % 5 === 0) {
        suma += i; // Sumamos el número
        multiplosEncontrados.push(i); // Lo guardamos en la lista
    }
}

// 3. Mostramos los resultados
console.log(`--- Resultados hasta el número ${n} ---`);
console.log(`Múltiplos encontrados: ${multiplosEncontrados.join(", ")}`);
console.log(`Suma total de los múltiplos: ${suma}`);