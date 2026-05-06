const app = {
    // Navegación entre vistas sin recargar la página
    async navegar(vista) {
        const container = document.getElementById('main-view');
        
        try {
            // 1. Cargar el fragmento HTML de la vista
            const res = await fetch(`./${vista}.html`);
            if (!res.ok) throw new Error("No se pudo cargar la vista");
            container.innerHTML = await res.text();

            // 2. Actualizar visualmente el Sidebar (clase active)
            this.actualizarEstadoSidebar(vista);

            // 3. Cargar datos y renderizar componentes específicos
            setTimeout(async () => {
                const datos = await api.fetchPacientes();
                
                if (vista === 'dashboard') {
                    const stats = ui.updateMetrics(datos);
                    ui.renderGrafico(stats);
                    ui.renderRecientes(datos); // Activa la tabla de recientes
                }
                
                if (vista === 'listado') {
                    ui.renderTablaCompleta(datos);
                }
            }, 100); // Pequeño delay para asegurar que el DOM esté listo

        } catch (error) {
            console.error("Error en la navegación:", error);
            container.innerHTML = "<h2>Error al cargar la página.</h2>";
        }
    },

    // Marca en azul la opción seleccionada en el menú lateral
    actualizarEstadoSidebar(vista) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            // Busca si el texto del link coincide con la vista
            if (link.getAttribute('onclick').includes(vista)) {
                link.classList.add('active');
            }
        });
    },

    // Procesa el formulario de evaluación
    async ejecutarIA() {
        const payload = {
            nombre: document.getElementById('nombre').value,
            edad: parseInt(document.getElementById('edad').value),
            peso: parseFloat(document.getElementById('peso').value),
            altura: parseFloat(document.getElementById('altura').value),
            presion: parseInt(document.getElementById('presion').value)
        };

        // Validación simple
        if (!payload.nombre || isNaN(payload.edad)) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        try {
            await api.enviarEvaluacion(payload);
            // Al terminar, volvemos al dashboard para ver el nuevo registro
            this.navegar('dashboard');
        } catch (error) {
            alert("Error al conectar con el servidor de IA.");
        }
    }
};

// Inicialización al abrir la app
window.onload = async () => {
    // Carga el sidebar desde la carpeta de componentes
    const sideRes = await fetch('../components/sidebar.html');
    const sideHtml = await sideRes.text();
    document.getElementById('sidebar-container').innerHTML = sideHtml;
    
    // Inicia en el dashboard por defecto
    app.navegar('dashboard');
};