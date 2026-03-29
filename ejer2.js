// --- Sistema de Validación de Acceso ---

// Simulamos una base de datos de usuarios registrados
const usuarioRegistrado = "admin_user";
const passwordRegistrado = "token2026";

// 1. Solicitamos las credenciales
let user = prompt("Ingrese su nombre de usuario:");
let pass = prompt("Ingrese su contraseña:");
let rol = prompt("Ingrese su rol (admin, editor, visitante):").toLowerCase();

// 2. Primer nivel: Verificación de Identidad (Credenciales)
if (user === usuarioRegistrado && pass === passwordRegistrado) {
    
    console.log("✅ Autenticación exitosa. Evaluando permisos...");

    // 3. Segundo nivel: Verificación de Roles y Permisos (Lógica anidada)
    if (rol === "admin") {
        console.log("Acceso total concedido:");
        console.log("- Crear, Leer, Actualizar y Eliminar registros.");
        console.log("- Gestión de usuarios y configuración del sistema.");
        
    } else if (rol === "editor") {
        console.log("Acceso intermedio concedido:");
        console.log("- Leer y Actualizar contenido existente.");
        console.log("- No tienes permisos para eliminar ni gestionar usuarios.");
        
    } else if (rol === "visitante") {
        console.log("Acceso restringido concedido:");
        console.log("- Solo lectura de contenido.");
        console.log("- Todas las demás funciones están bloqueadas.");
        
    } else {
        // En caso de que el usuario exista pero el rol no sea válido
        console.log("⚠️ Usuario validado, pero el rol ingresado no existe en el sistema.");
    }

} else {
    // Error en el primer nivel de seguridad
    console.log("❌ Error de acceso: Usuario o contraseña incorrectos.");
}