class MiErrorPersonalizado extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'MiErrorPersonalizado';
    }
}

function verificarEdad(edad) {
    if (edad < 0) {
        throw new MiErrorPersonalizado('La edad no puede ser negativa');
    }
    console.log('Edad válida:', edad);
}

try {
    verificarEdad(1242351245324);
} catch (error) {
    if (error instanceof MiErrorPersonalizado) {
        console.error('Error personalizado:', error.message);
    } else {
        console.error('Otro tipo de error:', error.message);
    }
}