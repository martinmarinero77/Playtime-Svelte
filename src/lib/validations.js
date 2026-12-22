// Límites sincronizados 1 a 1 con PlayTimeAPI (Validators.cs y DTOs.cs)
export const LIMITES = {
    // Auth y Perfil (RegisterRequestValidator / LoginRequestValidator)
    nombre: { min: 2, max: 100 },
    apellido: { min: 2, max: 100 },
    email: { max: 100 },
    password: { min: 6, max: 100 },
    telefono: { max: 20 },
    direccion: { max: 255 },
    localidad: { max: 100 },
    provincia: { max: 100 },

    // Eventos / Partidos (CrearEventoDto / ActualizarEventoDto)
    tituloEvento: { min: 3, max: 80 },
    descripcionEvento: { max: 500 },
    ubicacionEvento: { max: 150 },
    cupoEvento: { min: 2, max: 50 },

    // Disponibilidad (ActualizarDisponibilidadDto)
    notaDisponibilidad: { max: 200 },

    // Equipos y Desafíos (CrearEquipoDto / CrearDesafioDto)
    nombreEquipo: { min: 2, max: 60 },
    siglaEquipo: { min: 2, max: 4 },
    ubicacionDesafio: { max: 150 },
    mensajeDesafio: { max: 300 },

    // Búsqueda y contacto
    busquedaUsuario: { min: 2, max: 100 },
    contacto: { max: 100 },
};

// Expresiones regulares sincronizadas con FluentValidation del backend
export const PATRONES = {
    soloLetras: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    telefono: /^[0-9\s\-+()]+$/,
    sigla: /^[A-Za-z0-9]+$/,
};

/**
 * Sanitiza un texto eliminando espacios en los extremos
 * y colapsando múltiples espacios internos en uno solo.
 */
export function limpiarTexto(valor = "") {
    return String(valor).trim().replace(/\s+/g, " ");
}

/**
 * Valida la contraseña con las mismas reglas que RegisterRequestValidator.
 * Devuelve el mensaje de error o "" si es válida.
 */
export function validarPasswordRegistro(password = "") {
    if (password.length < LIMITES.password.min) {
        return `La contraseña debe tener al menos ${LIMITES.password.min} caracteres.`;
    }
    if (password.length > LIMITES.password.max) {
        return `La contraseña no puede superar los ${LIMITES.password.max} caracteres.`;
    }
    if (!/[A-Z]/.test(password)) {
        return "La contraseña debe incluir al menos una letra mayúscula.";
    }
    if (!/[a-z]/.test(password)) {
        return "La contraseña debe incluir al menos una letra minúscula.";
    }
    if (!/[0-9]/.test(password)) {
        return "La contraseña debe incluir al menos un número.";
    }
    return "";
}

// Helpers reutilizables para bloquear fechas/horas pasadas en inputs date/time
export function obtenerFechaLocalHoy() {
    const ahora = new Date();
    const offsetMs = ahora.getTimezoneOffset() * 60000;
    return new Date(ahora.getTime() - offsetMs).toISOString().slice(0, 10);
}

export function obtenerHoraLocalActual() {
    return new Date().toTimeString().slice(0, 5);
}