// Sistema de clasificación de rendimiento

// 1. Solicitamos los datos al usuario
let nota = parseFloat(prompt("Ingresa la nota (0-20):"));
let asistencia = parseFloat(prompt("Ingresa el porcentaje de asistencia (0-100):"));

// 2. Evaluamos las condiciones
if (nota >= 11 && asistencia >= 70) {
    // El estudiante aprobó, ahora verificamos si merece mención especial
    if (nota > 17 && asistencia === 100) {
        console.log("¡Excelente! Aprobado con Mención Especial por rendimiento destacado y asistencia perfecta. 🏆");
    } else {
        console.log("Felicidades, has aprobado el curso. ✅");
    }
} else {
    // No cumplió uno de los dos requisitos (o ninguno)
    console.log("Lo sentimos, has desaprobado. Recuerda que necesitas nota ≥ 11 y asistencia ≥ 70%. ❌");
}