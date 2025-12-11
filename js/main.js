// main.js

document.addEventListener('DOMContentLoaded', function() {
    
    // =====================================
    // 1. Lógica del Menú Hamburguesa (Global)
    // =====================================
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-links');
    
    if (toggle && menu) {
        toggle.addEventListener('click', function() {
            menu.classList.toggle('active');
        });
    }

    // =====================================
    // 2. Lógica del Acordeón del FAQ
    // =====================================
    const preguntas = document.querySelectorAll('.pregunta');

    if (preguntas.length > 0) {
        preguntas.forEach(pregunta => {
            pregunta.addEventListener('click', function() {
                // Cierra las demás respuestas
                preguntas.forEach(item => {
                    if (item !== pregunta && item.classList.contains('active')) {
                        item.classList.remove('active');
                    }
                });

                // Alterna la clase 'active' en la pregunta clickeada
                this.classList.toggle('active');
            });
        });
    }

    // =====================================
    // 3. Lógica de Simulación Login/Registro
    //    (Para la página login.html)
    // =====================================
    const loginForm = document.getElementById('login-form');
    const toggleRegister = document.getElementById('toggle-register');
    const toggleLogin = document.getElementById('toggle-login');
    const formTitle = loginForm ? loginForm.closest('.tarjeta').querySelector('h2') : null;

    if (loginForm && toggleRegister && formTitle) { // Aseguramos que solo corra en login.html
        toggleRegister.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Cambiar a REGISTRO
            formTitle.textContent = "Crear Cuenta (Registro)";
            toggleRegister.closest('p').style.display = 'none';
            toggleLogin.style.display = 'block';
            loginForm.querySelector('.btn-principal').innerHTML = '<i class="fas fa-user-plus"></i> Registrarse';
        });

        toggleLogin.addEventListener('click', (e) => {
             e.preventDefault();
             // Cambiar de vuelta a LOGIN
             formTitle.textContent = "Iniciar Sesión o Registrarse";
             toggleLogin.style.display = 'none';
             toggleRegister.closest('p').style.display = 'block';
             loginForm.querySelector('.btn-principal').innerHTML = '<i class="fas fa-sign-in-alt"></i> Entrar al Portal';
        });

        // SIMULACIÓN DE ENVÍO DE FORMULARIO Y REDIRECCIÓN
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simulación de validación de campos no vacíos
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();

            if (email === "" || password === "") {
                 alert("Por favor, completa ambos campos.");
                 return;
            }

            const action = formTitle.textContent.includes("Registro") ? 'register' : 'login';

            console.log(`Intentando acción: ${action} con usuario: ${email}`);

            // SIMULACIÓN de la respuesta del servidor (siempre exitosa para esta prueba)
            const data = { success: true, token: 'fake-token-123', message: 'Acceso simulado OK' };

            // 3. Manejo de la Respuesta Exitosa (Simulada)
            console.log('Respuesta del Servidor Simulada:', data);
            
            if (data.success) {
                alert(`¡Acceso exitoso! Bienvenido al Portal.`);
                
                // Guardar token de sesión y redirigir
                localStorage.setItem('userToken', data.token); 
                window.location.href = 'portal.html'; 
            } else {
                alert(data.message || 'Ocurrió un error desconocido.');
            }
        });
    }
    
    // =====================================
    // 4. Lógica de Envío de Mensajes (Chat)
    //    (Para la página portal.html)
    // =====================================
    const chatForm = document.getElementById('chat-form');

    if (chatForm) {
        const mensajeInput = document.getElementById('mensaje-input');

        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const mensaje = mensajeInput.value.trim();
            const userToken = localStorage.getItem('userToken'); // Recuperamos el token de sesión

            if (mensaje === "") {
                alert("Por favor, escribe un mensaje antes de enviar.");
                return;
            }

            if (!userToken) {
                alert("Error: No se encontró la sesión. Por favor, inicia sesión de nuevo.");
                window.location.href = 'login.html';
                return;
            }

            // SIMULACIÓN de la respuesta del servidor
            const data = { success: true, message: 'Mensaje recibido OK' };

            if (data.success) {
                // 2. Éxito: Simular que el mensaje aparece en el chat
                alert("Mensaje enviado con éxito. Janeth te responderá en las próximas 48 horas.");
                
                // Función visual: Añadir el mensaje al área de chat
                agregarMensajeAlChat(mensaje, 'cliente');
                
                // Limpiar el campo de texto
                mensajeInput.value = '';

            } else {
                alert(data.message || 'Error al enviar el mensaje.');
            }
        });
    }

    // Función auxiliar para agregar el mensaje visualmente (SIMULACIÓN)
    function agregarMensajeAlChat(contenido, emisor) {
        const chatArea = document.querySelector('.chat-area');
        if (chatArea) {
            const nuevoMensaje = document.createElement('div');
            nuevoMensaje.classList.add('mensaje', emisor);
            nuevoMensaje.innerHTML = `<p>${contenido}</p><small>${emisor === 'cliente' ? 'Enviado hace un momento' : 'Janeth | Recibido'}</small>`;
            
            // Adjuntar y hacer scroll al fondo
            chatArea.appendChild(nuevoMensaje);
            chatArea.scrollTop = chatArea.scrollHeight; 
        }
    }
});
// =========================================================
// 3. Lógica Específica del Portal (portal.html)
// =========================================================
document.addEventListener('DOMContentLoaded', function() {
    // Solo ejecuta esta lógica si estamos en portal.html
    if (window.location.pathname.includes('portal.html')) {
        
        const logoutBtn = document.getElementById('logoutBtn');
        const mensajeForm = document.getElementById('mensajeForm');
        const mensajesContainer = document.getElementById('mensajesContainer');
        
        // Función de Cierre de Sesión
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function() {
                alert("Has cerrado tu sesión de forma segura.");
                // Redirige al index o login
                window.location.href = 'index.html'; 
            });
        }

        // Función de Envío de Mensaje (SIMULACIÓN)
        if (mensajeForm) {
            mensajeForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const contenido = document.getElementById('contenido').value;

                if (contenido.trim() === "") {
                    alert("Por favor, escribe un mensaje antes de enviar.");
                    return;
                }

                // SIMULACIÓN: Crea y agrega el nuevo mensaje del usuario al historial
                const nuevoMensajeDiv = document.createElement('div');
                nuevoMensajeDiv.classList.add('mensaje', 'mensaje-usuario');
                
                const fechaActual = new Date().toLocaleDateString('es-ES', { 
                    day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                });
                
                nuevoMensajeDiv.innerHTML = `
                    <span class="mensaje-remitente">Tú</span>
                    <p class="mensaje-texto">${contenido}</p>
                    <span class="mensaje-fecha">${fechaActual}</span>
                `;

                // Reemplaza el mensaje vacío por el mensaje real y lo añade
                const mensajeVacio = mensajesContainer.querySelector('.mensaje-vacio');
                if (mensajeVacio) {
                    mensajesContainer.removeChild(mensajeVacio);
                }
                
                mensajesContainer.appendChild(nuevoMensajeDiv);
                
                // Limpia el formulario y desplaza hacia abajo
                mensajeForm.reset();
                mensajesContainer.scrollTop = mensajesContainer.scrollHeight; 

                alert("¡Mensaje enviado con éxito! Janeth te responderá en un plazo de 48 horas.");
                // En un sitio real, aquí se haría un fetch(API)
            });
        }
    }
});