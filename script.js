let pantalla = document.getElementById('pantalla');
let operacionActual = '';
let resultado = 0;
let operadorAnterior = '';
let esperandoOperando = false;

function agregar(valor) {
    if (esperandoOperando) {
        pantalla.value = valor;
        esperandoOperando = false;
    } else {
        pantalla.value = pantalla.value === '0' ? valor : pantalla.value + valor;
    }
}

function limpiar() {
    pantalla.value = '0';
    operacionActual = '';
    resultado = 0;
    operadorAnterior = '';
    esperandoOperando = false;
}

function borrar() {
    if (pantalla.value.length > 1) {
        pantalla.value = pantalla.value.slice(0, -1);
    } else {
        pantalla.value = '0';
    }
}

// Nueva función para raíz cuadrada
function raizCuadrada() {
    try {
        let numero = parseFloat(pantalla.value);
        if (numero < 0) {
            pantalla.value = 'Error';
        } else {
            pantalla.value = Math.sqrt(numero);
        }
    } catch (error) {
        pantalla.value = 'Error';
    }
    esperandoOperando = true;
}

function calcular() {
    try {
        // Reemplazar × por * para la evaluación
        let expresion = pantalla.value.replace(/×/g, '*');

        // Verificar que la expresión sea válida
        if (/^[\d+\-*/.() ]+$/.test(expresion)) {
            let resultado = eval(expresion);

            // Verificar si el resultado es un número válido
            if (isFinite(resultado)) {
                pantalla.value = resultado;
            } else {
                pantalla.value = 'Error';
            }
        } else {
            pantalla.value = 'Error';
        }
    } catch (error) {
        pantalla.value = 'Error';
    }
    esperandoOperando = true;
}

// Soporte para teclado
document.addEventListener('keydown', function(event) {
    const key = event.key;

    // Números y operadores
    if ('0123456789+-*/.'.includes(key)) {
        event.preventDefault();
        if (key === '*') {
            agregar('×');
        } else {
            agregar(key);
        }
    }

    // Enter o = para calcular
    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calcular();
    }

    // Escape o c para limpiar
    if (key === 'Escape' || key.toLowerCase() === 'c') {
        event.preventDefault();
        limpiar();
    }

    // Backspace para borrar
    if (key === 'Backspace') {
        event.preventDefault();
        borrar();
    }

    // R o r para raíz cuadrada
    if (key.toLowerCase() === 'r') {
        event.preventDefault();
        raizCuadrada();
    }
});

// Inicializar con 0 cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    pantalla.value = '0';
});
