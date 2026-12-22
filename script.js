
/* =================================
   NAVIDAD MÁGICA - FUNCIONALIDADES
================================= */

// CAMBIAR DE PANTALLA

function cambiarPantalla(id) {

    document.querySelectorAll('.pantalla').forEach(pantalla => {
        pantalla.classList.remove('activa');
    });

    document.getElementById(id).classList.add('activa');

}


// PRIMERA PANTALLA

function abrirInvitacion() {

    cambiarPantalla('bienvenida');

    const musica = document.getElementById('musica');

    musica.play().catch(() => {
        console.log('La música necesita activarse manualmente.');
    });

}


// SEGUNDA PANTALLA

function mostrarInvitacion() {

    cambiarPantalla('invitacion');

}


// CONFIRMAR ASISTENCIA

function aceptar() {

    const nombreInput = document.getElementById('nombreInvitado');

    const mensaje = document.getElementById('mensajeRespuesta');

    const nombre = nombreInput.value.trim();

    if (!nombre) {

        mensaje.textContent = 'Por favor, escribe tu nombre. 🎄';

        nombreInput.focus();

        return;
    }

    mensaje.textContent =
        `¡Qué alegría, ${nombre}! ❤️ Gracias por confirmar. ¡Te esperamos! 🎅`;

    nombreInput.disabled = true;

}


// RECHAZAR INVITACIÓN

function rechazar() {

    const mensaje = document.getElementById('mensajeRespuesta');

    mensaje.textContent =
        '¡Gracias por responder! Te enviamos un abrazo navideño. ❤️';

}


// CREAR NIEVE ANIMADA

function crearNieve() {

    const pantallas = document.querySelectorAll('.pantalla');

    pantallas.forEach(pantalla => {

        for (let i = 0; i < 25; i++) {

            const copo = document.createElement('span');

            copo.classList.add('nieve');

            copo.textContent = '❄';

            copo.style.left = Math.random() * 100 + '%';

            copo.style.fontSize = (8 + Math.random() * 15) + 'px';

            copo.style.animationDuration =
                (5 + Math.random() * 10) + 's';

            copo.style.animationDelay =
                (-Math.random() * 10) + 's';

            copo.style.opacity = 0.3 + Math.random() * 0.7;

            pantalla.appendChild(copo);

        }

    });

}

// INICIAR EFECTOS

crearNieve();
