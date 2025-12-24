document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Menú Hamburguesa (Global)
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-links');
    if (toggle && menu) {
        toggle.addEventListener('click', () => menu.classList.toggle('active'));
    }

    // 2. Acordeón FAQ
    const preguntas = document.querySelectorAll('.pregunta');
    preguntas.forEach(pregunta => {
        pregunta.addEventListener('click', function() {
            preguntas.forEach(item => {
                if (item !== pregunta) item.classList.remove('active');
            });
            this.classList.toggle('active');
        });
    });

    // =====================================
    // 3. CONEXIÓN REAL AL BACKEND (Python/FastAPI)
    // =====================================
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const nombreObj = document.getElementById('nombre');
            const emailObj = document.getElementById('email');
            const accesibilidadObj = document.getElementById('accesibilidad');

            const nombre = nombreObj ? nombreObj.value.trim() : "Usuario";
            const email = emailObj ? emailObj.value.trim() : "";
            const accesibilidad = accesibilidadObj ? accesibilidadObj.value : "ninguna";

            if (email === "") {
                alert("Por favor, completa el correo.");
                return;
            }

            try {
                const url = `http://127.0.0.1:8000/registrar/?nombre=${encodeURIComponent(nombre)}&email=${encodeURIComponent(email)}&accesibilidad=${encodeURIComponent(accesibilidad)}`;
                
                // Realizamos la petición
                const response = await fetch(url, { method: 'POST' });
                
                // Si la respuesta física del servidor es buena (200 OK)
                if (response.ok) {
                    const data = await response.json();
                    
                    // Mostramos el éxito PRIMERO. El alert detiene el código y evita errores de red.
                    alert(`¡Éxito! La IA de Janeth dice: ${data.ia_razonamiento}`);
                    
                    localStorage.setItem('userToken', 'fake-token-real-connection'); 
                    localStorage.setItem('pacienteNombre', nombre);
                    
                    // Ahora que el usuario cerró el alert, cambiamos de página
                    window.location.href = 'portal.html'; 
                } else {
                    // Si el servidor respondió con error (ej: 400 o 500)
                    const errorData = await response.json();
                    alert("Aviso: " + (errorData.detail || "Este correo ya está registrado."));
                }

            } catch (error) {
                // Si la terminal dice 200 OK pero entramos aquí, es un error de "redirección interrumpida"
                // Lo ignoramos si el navegador está intentando cargar la siguiente página
                console.error("Detalle del error:", error);
                
                if (error.name !== 'TypeError') {
                    alert("No se pudo conectar con el servidor. ¿Olvidaste encender el Backend en la terminal?");
                } else {
                    // Si es un TypeError después de un 200 OK, es que el registro se hizo bien
                    window.location.href = 'portal.html';
                }
            }
        });
    }

    // 4. Lógica de Chat (Simulación)
    const chatForm = document.getElementById('chat-form');
    if (chatForm) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const mensajeInput = document.getElementById('mensaje-input');
            if (mensajeInput && mensajeInput.value.trim() !== "") {
                agregarMensajeAlChat(mensajeInput.value, 'cliente');
                mensajeInput.value = '';
                setTimeout(() => {
                    agregarMensajeAlChat("He recibido tu mensaje. Janeth lo revisará pronto.", 'psicologa');
                }, 1000);
            }
        });
    }

    function agregarMensajeAlChat(contenido, emisor) {
        const chatArea = document.querySelector('.chat-area');
        if (chatArea) {
            const nuevoMensaje = document.createElement('div');
            nuevoMensaje.classList.add('mensaje', emisor);
            nuevoMensaje.innerHTML = `<p>${contenido}</p><small>${emisor === 'cliente' ? 'Tú' : 'Janeth'}</small>`;
            chatArea.appendChild(nuevoMensaje);
            chatArea.scrollTop = chatArea.scrollHeight; 
        }
    }
});