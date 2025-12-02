// archivo: ./scripts/encuestaCine.js

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado - script listo para ejecutarse');
    
    // PASO 2: Referencias a los elementos del formulario
    const formulario = document.getElementById('form');
    const botonEnviar = document.getElementById('submit');
    const campoNombre = document.getElementById('nombre');
    const campoEmail = document.getElementById('email');
    const campoTelefono = document.getElementById('telefono');
    const campoServicios = document.getElementById('servicios');
    const areaTexto = document.getElementById('textArea');
    const divErrores = document.getElementById('divErrores');
    
    // Variable para almacenar mensajes de error
    let mensajesError = [];
    
    // Prevenir el envío por defecto del formulario
    formulario.addEventListener('submit', function(evento) {
        evento.preventDefault(); // Evita que se envíe el formulario
        // Llamar a la función de validación
        validarFormulario();
    });
    
    // Función principal para validar el formulario según punto 1 del PDF
    function validarFormulario() {
        console.log('Validando formulario...');
        
        // Reiniciar variables
        mensajesError = [];
        divErrores.innerHTML = '';
        
        // Limpiar estilos de error previos (para el punto 2.1)
        limpiarEstilosError();
        
        // 1.1. Validar nombre (obligatorio)
        if (!campoNombre.checkValidity()) {
            if (campoNombre.validity.valueMissing) {
                mensajesError.push('El campo Nombre es obligatorio');
                campoNombre.classList.add('error');
            }
        }
        
        // 1.2. Validar email (obligatorio y formato)
        if (!campoEmail.checkValidity()) {
            if (campoEmail.validity.valueMissing) {
                mensajesError.push('El campo Email es obligatorio');
                campoEmail.classList.add('error');
            } else if (campoEmail.validity.typeMismatch) {
                mensajesError.push('El campo Email no tiene un formato correcto');
                campoEmail.classList.add('error');
            }
        }
        
        // 1.3. Validar teléfono (opcional, pero si se introduce: 9 dígitos)
        if (campoTelefono.value && campoTelefono.value.trim() !== '') {
            if (!campoTelefono.checkValidity()) {
                mensajesError.push('El campo teléfono, de incluirse, debe tener 9 dígitos');
                campoTelefono.classList.add('error');
            }
        }
        
        // 1.5. Validar lista desplegable (no puede ser "Seleccione uno")
        // Esto ya lo hace HTML5 con el atributo required
        // No mostramos mensaje específico según el PDF
        
        // Mostrar errores si los hay
        if (mensajesError.length > 0) {
            mostrarErrores();
            console.log('Errores encontrados:', mensajesError.length);
            return false; // Formulario inválido
        } else {
            console.log('Formulario válido');
            // Punto 3 del PDF: Si todo es correcto, alert y reset
            alert('Todos los campos se han introducido de forma correcta');
            formulario.reset();
            return true; // Formulario válido
        }
    }
    
    // Función para limpiar los estilos de error (necesaria para punto 2.1)
    function limpiarEstilosError() {
        campoNombre.classList.remove('error');
        campoEmail.classList.remove('error');
        campoTelefono.classList.remove('error');
    }
    
    // Función para mostrar errores en el divErrores
    function mostrarErrores() {
        mensajesError.forEach(function(mensaje) {
            const parrafoError = document.createElement('p');
            parrafoError.textContent = mensaje;
            divErrores.appendChild(parrafoError);
        });
    }

    // 4.1 Efecto hover en los checkbox
const labelOfertas = document.getElementById('labelOfertas');
const checks = document.querySelectorAll('.checks');

// Aplicar el efecto hover a cada checkbox con su label
checks.forEach(function(elemento) {
    elemento.addEventListener('mouseenter', function() {
        // Cuando el ratón entra en el checkbox o su label
        labelOfertas.classList.add('hover-activo');
    });
    
    elemento.addEventListener('mouseleave', function() {
        // Cuando el ratón sale del checkbox o su label
        labelOfertas.classList.remove('hover-activo');
    });

    // 5. Detección de la tecla X
document.addEventListener('keyup', function(evento) {
    // Verificar si la tecla soltada es 'x' o 'X'
    if (evento.key === 'x' || evento.key === 'X') {
        // Avisar al usuario
        alert('Se ha pulsado la letra X');
    }
});
});
});