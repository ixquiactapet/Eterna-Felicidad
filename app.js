// ============================================
// APLICACIÓN GESTOR DE PRODUCTOS
// ============================================

class GestorProductos {
    constructor() {
        this.productos = [];
        this.categorias = {
            mesas: 'Mesas y Sillas',
            centros: 'Centros de Mesa',
            ramos: 'Ramos',
            tarjetas: 'Tarjetas'
        };
        this.productoEnEdicion = null;
        this.categoriaFiltro = 'all';
        this.github = {
            token: '',
            user: '',
            repo: '',
            branch: 'main'
        };
        this.adminPassword = 'admin123'; // Contraseña por defecto (cambiar en producción)
        this.isAuthenticated = false;
        this.init();
    }

    init() {
        this.cargarDatos();
        this.eliminarColores();
        this.guardarDatos();
        this.cargarConfigGitHub();
        this.verificarAutenticacion();
        this.configurarEventos();
        this.renderizarTienda();
    }

    // ============ DATOS ============
    getInitialProducts() {
        const productos = window.PRODUCTOS_INICIALES || {};
        const lista = Object.values(productos).flat();
        return Array.isArray(lista) ? JSON.parse(JSON.stringify(lista)) : [];
    }

    cargarDatos() {
        const datos = localStorage.getItem('productos');

        if (datos) {
            try {
                const parsed = JSON.parse(datos);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    this.productos = parsed;
                    return;
                }

                if (parsed && typeof parsed === 'object') {
                    const lista = Object.values(parsed).flat();
                    if (Array.isArray(lista) && lista.length > 0) {
                        this.productos = lista;
                        this.guardarDatos();
                        return;
                    }
                }
            } catch (error) {
                console.warn('No se pudo leer productos guardados, usando catálogo inicial.', error);
            }
        }

        this.productos = this.getInitialProducts();
        if (this.productos.length > 0) {
            this.guardarDatos();
        }
    }

    cargarConfigGitHub() {
        const config = localStorage.getItem('github_config');
        if (config) {
            this.github = JSON.parse(config);
        }
    }

    guardarDatos() {
        localStorage.setItem('productos', JSON.stringify(this.productos));
    }

    eliminarColores() {
        this.productos = this.productos.map(({ colors, ...producto }) => producto);
    }

    guardarConfigGitHub() {
        localStorage.setItem('github_config', JSON.stringify(this.github));
    }

    generarId() {
        return Date.now() + Math.random();
    }

    // ============ AUTENTICACIÓN ============
    verificarAutenticacion() {
        const auth = sessionStorage.getItem('admin_authenticated');
        this.isAuthenticated = auth === 'true';
        this.actualizarUIAutenticacion();
    }

    autenticar(password) {
        if (password === this.adminPassword) {
            sessionStorage.setItem('admin_authenticated', 'true');
            this.isAuthenticated = true;
            this.actualizarUIAutenticacion();
            return true;
        }
        return false;
    }

    cerrarSesion() {
        sessionStorage.removeItem('admin_authenticated');
        this.isAuthenticated = false;
        this.actualizarUIAutenticacion();
        this.cambiarVista('tienda');
    }

    actualizarUIAutenticacion() {
        const btnLogout = document.getElementById('nav-logout');
        if (this.isAuthenticated) {
            btnLogout.style.display = 'block';
        } else {
            btnLogout.style.display = 'none';
        }
    }

    // ============ CONFIGURAR EVENTOS ============
    configurarEventos() {
        // Navegación entre vistas
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const vista = link.getAttribute('data-view');
                if (vista) {
                    this.cambiarVista(vista);
                }
            });
        });

        // Logout
        document.querySelector('.logout-link')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.cerrarSesion();
        });

        // Login
        document.getElementById('form-login')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const password = document.getElementById('login-password').value;
            if (this.autenticar(password)) {
                this.cerrarLoginModal();
                this.cambiarVista('admin');
            } else {
                document.getElementById('login-error').innerHTML = '❌ Contraseña incorrecta';
                document.getElementById('login-password').value = '';
                document.getElementById('login-password').focus();
            }
        });

        const logo = document.querySelector('.logo');
        logo?.addEventListener('dblclick', () => {
            if (!this.isAuthenticated) {
                this.mostrarLoginModal();
            } else {
                this.cambiarVista('admin');
            }
        });

        document.querySelector('.admin-mini-trigger')?.addEventListener('click', () => {
            if (!this.isAuthenticated) {
                this.mostrarLoginModal();
            } else {
                this.cambiarVista('admin');
            }
        });

        // Cerrar modal al hacer clic fuera
        document.getElementById('modal-login')?.addEventListener('click', (e) => {
            if (e.target.id === 'modal-login') {
                this.cerrarLoginModal();
            }
        });

        // Botones de categorías en tienda
        document.querySelectorAll('.btn-filtro').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.categoriaFiltro = btn.getAttribute('data-categoria');
                this.renderizarProductosTienda();
            });
        });

        // Administrador
        document.querySelector('.btn-agregar-producto')?.addEventListener('click', () => {
            this.abrirFormulario();
        });

        document.getElementById('btn-cancelar')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.cerrarFormulario();
        });

        document.getElementById('form-producto')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.guardarProducto();
        });

        // Manejo de input de archivo
        document.getElementById('prod-imagen')?.addEventListener('change', (e) => {
            this.handleImagenSeleccionada(e.target.files[0]);
        });

        document.getElementById('prod-imagenes-adicionales')?.addEventListener('change', (e) => {
            this.handleImagenesAdicionalesSeleccionadas(e.target.files);
        });

        // Modal
        document.querySelector('.btn-cerrar-modal')?.addEventListener('click', () => {
            this.cerrarModal();
        });

        document.getElementById('modal-producto')?.addEventListener('click', (e) => {
            if (e.target.id === 'modal-producto') {
                this.cerrarModal();
            }
        });

        // Config GitHub mantenida solo para uso interno del administrador
    }

    abrirConfigGitHub() {
        const modal = document.createElement('div');
        modal.className = 'modal-config-github';
        modal.innerHTML = `
            <div class="modal-config-content">
                <h2>Configuración GitHub</h2>
                <p class="config-info">Configura aquí tus credenciales de GitHub para subir imágenes automáticamente</p>
                
                <div class="form-group">
                    <label for="config-token">Token Personal (Personal Access Token)*</label>
                    <input type="password" id="config-token" placeholder="ghp_..." value="${this.github.token}">
                    <small><a href="https://github.com/settings/tokens/new" target="_blank">Crear token aquí</a> (Permisos: repo)</small>
                </div>
                
                <div class="form-group">
                    <label for="config-user">Usuario de GitHub*</label>
                    <input type="text" id="config-user" placeholder="ixquiactap" value="${this.github.user}">
                </div>
                
                <div class="form-group">
                    <label for="config-repo">Repositorio*</label>
                    <input type="text" id="config-repo" placeholder="Eterna-Felicidad" value="${this.github.repo}">
                </div>
                
                <div class="form-group">
                    <label for="config-branch">Rama</label>
                    <input type="text" id="config-branch" placeholder="main" value="${this.github.branch}">
                </div>
                
                <div class="form-group">
                    <label for="config-path">Carpeta de imágenes en el repo</label>
                    <input type="text" id="config-path" placeholder="imagen/productos" value="${this.github.imagenPath || 'imagen/productos'}">
                    <small>Ruta dentro del repositorio</small>
                </div>
                
                <div class="config-actions">
                    <button id="btn-guardar-config" class="btn btn-primary">Guardar Configuración</button>
                    <button id="btn-cerrar-config" class="btn btn-secondary">Cerrar</button>
                </div>
                
                <div class="config-status" id="config-status"></div>
            </div>
        `;
        
        modal.id = 'modal-config-github';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
        `;
        
        document.body.appendChild(modal);
        
        document.getElementById('btn-guardar-config').addEventListener('click', () => {
            this.github.token = document.getElementById('config-token').value;
            this.github.user = document.getElementById('config-user').value;
            this.github.repo = document.getElementById('config-repo').value;
            this.github.branch = document.getElementById('config-branch').value;
            this.github.imagenPath = document.getElementById('config-path').value;
            
            if (!this.github.token || !this.github.user || !this.github.repo) {
                alert('Por favor completa token, usuario y repositorio');
                return;
            }
            
            this.guardarConfigGitHub();
            const status = document.getElementById('config-status');
            status.innerHTML = '✅ Configuración guardada correctamente';
            status.style.color = 'green';
            setTimeout(() => {
                document.getElementById('modal-config-github').remove();
            }, 1500);
        });
        
        document.getElementById('btn-cerrar-config').addEventListener('click', () => {
            document.getElementById('modal-config-github').remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    // ============ GESTIÓN DE VISTAS ============
    cambiarVista(vista) {
        // Verificar autenticación para acceso a admin
        if (vista === 'admin' && !this.isAuthenticated) {
            this.mostrarLoginModal();
            return;
        }

        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(vista + '-view').classList.add('active');

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.querySelector(`[data-view="${vista}"]`)?.classList.add('active');

        if (vista === 'admin') {
            this.renderizarTablaProductos();
        } else if (vista === 'tienda') {
            this.renderizarTienda();
        }
    }

    mostrarLoginModal() {
        const modal = document.getElementById('modal-login');
        modal.classList.remove('hidden');
        document.getElementById('login-password').focus();
        document.getElementById('login-error').innerHTML = '';
    }

    cerrarLoginModal() {
        document.getElementById('modal-login').classList.add('hidden');
        document.getElementById('form-login').reset();
        document.getElementById('login-error').innerHTML = '';
    }

    cerrarModal() {
        const modal = document.getElementById('modal-producto');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    // ============ TIENDA ============
    renderizarTienda() {
        this.renderizarProductosTienda();
    }

    renderizarProductosTienda() {
        const grid = document.getElementById('productos-grid');
        grid.innerHTML = '';

        let productosFilter = [...this.productos];
        if (this.categoriaFiltro !== 'all') {
            productosFilter = productosFilter.filter(p => (p.category || p.categoria) === this.categoriaFiltro);
        }

        productosFilter.sort((a, b) => {
            const aId = Number(a.id) || 0;
            const bId = Number(b.id) || 0;
            return bId - aId;
        });

        if (productosFilter.length === 0) {
            grid.innerHTML = '<p class="sin-productos">No hay productos en esta categoría</p>';
            return;
        }

        productosFilter.forEach(producto => {
            const card = document.createElement('div');
            card.className = 'producto-card';
            const imagenPrincipal = Array.isArray(producto.images) && producto.images.length > 0 ? producto.images[0] : 'https://via.placeholder.com/300?text=Producto';
            card.innerHTML = `
                <div class="producto-imagen">
                    <img src="${imagenPrincipal}" alt="${producto.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/300?text=Producto'">
                </div>
                <div class="producto-info">
                    <h3>${producto.name}</h3>
                    <p>${producto.description || '-'}</p>
                    <div class="producto-footer">
                        <span class="precio">Q${producto.price}</span>
                        <button class="btn-ver">Ver Detalle</button>
                    </div>
                </div>
            `;
            card.querySelector('.btn-ver').addEventListener('click', () => {
                this.abrirModalProducto(producto);
            });
            grid.appendChild(card);
        });
    }

    abrirModalProducto(producto) {
        const modal = document.getElementById('modal-producto');
        document.getElementById('modal-nombre').textContent = producto.name;
        document.getElementById('modal-descripcion').textContent = producto.description || '-';
        document.getElementById('modal-precio').textContent = 'Q' + producto.price;
        const mensaje = [
            'Hola Eterna Felicidad, quiero información sobre este producto:',
            `Nombre: ${producto.name}`,
            `Precio: Q${producto.price}`,
            `Descripción: ${producto.description || '-'}`
        ].join('\n');
        document.getElementById('modal-whatsapp').href =
            `https://wa.me/50241995025?text=${encodeURIComponent(mensaje)}`;

        const imgPrincipal = document.getElementById('modal-imagen-principal');
        imgPrincipal.classList.remove('zoomed');
        imgPrincipal.src = producto.images[0] || 'https://via.placeholder.com/500';
        imgPrincipal.style.cursor = 'zoom-in';
        imgPrincipal.onclick = () => {
            imgPrincipal.classList.toggle('zoomed');
            imgPrincipal.style.cursor = imgPrincipal.classList.contains('zoomed') ? 'zoom-out' : 'zoom-in';
        };

        const miniaturas = document.getElementById('modal-imagenes-miniaturas');
        miniaturas.innerHTML = '';
        producto.images.forEach((img, idx) => {
            const thumb = document.createElement('img');
            thumb.src = img;
            thumb.className = idx === 0 ? 'active' : '';
            thumb.addEventListener('click', () => {
                document.querySelectorAll('#modal-imagenes-miniaturas img').forEach(i => i.classList.remove('active'));
                thumb.classList.add('active');
                imgPrincipal.classList.remove('zoomed');
                imgPrincipal.style.cursor = 'zoom-in';
                imgPrincipal.src = img;
            });
            miniaturas.appendChild(thumb);
        });

        modal.classList.remove('hidden');
    }

    // ============ MANEJO DE IMÁGENES ============
    handleImagenSeleccionada(file) {
        if (!file) return;
        
        if (!this.github.token) {
            alert('Primero configura la subida de imágenes en el panel de administración.');
            return;
        }
        
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64 = reader.result.split(',')[1];
            const url = await this.subirAGitHub(file.name, base64);
            if (url) {
                document.getElementById('prod-imagen').value = url;
            }
        };
        reader.readAsDataURL(file);
    }

    handleImagenesAdicionalesSeleccionadas(files) {
        if (!files.length) return;
        
        if (!this.github.token) {
            alert('Primero configura la subida de imágenes en el panel de administración.');
            return;
        }
        
        const textArea = document.getElementById('prod-imagenes-adicionales');
        let urls = textArea.value.split('\n').filter(u => u.trim());
        let procesadas = 0;
        
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64 = reader.result.split(',')[1];
                const url = await this.subirAGitHub(file.name, base64);
                if (url) {
                    urls.push(url);
                }
                procesadas++;
                if (procesadas === files.length) {
                    textArea.value = urls.join('\n');
                }
            };
            reader.readAsDataURL(file);
        });
    }

    async subirAGitHub(fileName, base64Content) {
        if (!this.github.token || !this.github.user || !this.github.repo) {
            alert('Falta configurar la subida de imágenes.');
            return null;
        }
        
        try {
            // Agregar timestamp para evitar conflictos de nombres
            const timestamp = Date.now();
            const nombreArchivo = `${timestamp}-${fileName}`;
            const pathCompleto = `${this.github.imagenPath}/${nombreArchivo}`;
            
            const response = await fetch(
                `https://api.github.com/repos/${this.github.user}/${this.github.repo}/contents/${pathCompleto}`,
                {
                    method: 'PUT',
                    headers: {
                        'Authorization': `token ${this.github.token}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        message: `Agregar imagen: ${fileName}`,
                        content: base64Content,
                        branch: this.github.branch
                    })
                }
            );
            
            if (!response.ok) {
                const error = await response.json();
                console.error('Error de subida:', error);
                alert('Error al subir la imagen: ' + (error.message || 'Error desconocido'));
                return null;
            }
            
            const data = await response.json();
            const rawUrl = data.content.html_url.replace('/blob/', '/raw/');
            console.log('✅ Imagen subida:', rawUrl);
            return rawUrl;
            
        } catch (error) {
            console.error('Error al subir imagen:', error);
            alert('Error de conexión al subir imagen');
            return null;
        }
    }

    // ============ ADMINISTRADOR ============
    abrirFormulario(producto = null) {
        this.productoEnEdicion = producto;
        const formulario = document.getElementById('formulario-producto');
        const titulo = document.getElementById('titulo-formulario');

        if (producto) {
            titulo.textContent = 'Editar Producto';
            document.getElementById('prod-nombre').value = producto.name;
            document.getElementById('prod-descripcion').value = producto.description || '';
            document.getElementById('prod-precio').value = producto.price;
            document.getElementById('prod-categoria').value = producto.category;
            document.getElementById('prod-imagen-url').value = producto.images[0] || '';
            document.getElementById('prod-imagenes-adicionales').value = producto.images.slice(1).join('\n');
        } else {
            titulo.textContent = 'Nuevo Producto';
            document.getElementById('form-producto').reset();
            document.getElementById('prod-imagen-url').value = '';
        }

        formulario.classList.remove('hidden');
    }

    cerrarFormulario() {
        document.getElementById('formulario-producto').classList.add('hidden');
        this.productoEnEdicion = null;
        document.getElementById('form-producto').reset();
    }

    guardarProducto() {
        const nombre = document.getElementById('prod-nombre').value;
        const descripcion = document.getElementById('prod-descripcion').value;
        const precio = parseFloat(document.getElementById('prod-precio').value);
        const categoria = document.getElementById('prod-categoria').value;
        const imagen = document.getElementById('prod-imagen').value || 
                       document.getElementById('prod-imagen-url').value;
        const imagenesAdicionales = document.getElementById('prod-imagenes-adicionales').value
            .split('\n')
            .filter(img => img.trim());

        if (!nombre || !precio || !categoria || !imagen) {
            alert('Por favor completa los campos obligatorios (*)');
            return;
        }

        const images = [imagen, ...imagenesAdicionales];

        if (this.productoEnEdicion) {
            const idx = this.productos.findIndex(p => p.id === this.productoEnEdicion.id);
            this.productos[idx] = {
                id: this.productoEnEdicion.id,
                name: nombre,
                description: descripcion,
                price: precio,
                category: categoria,
                images: images
            };
        } else {
            this.productos.push({
                id: this.generarId(),
                name: nombre,
                description: descripcion,
                price: precio,
                category: categoria,
                images: images
            });
        }

        this.guardarDatos();
        this.cerrarFormulario();
        this.renderizarTablaProductos();
        this.renderizarTienda();
        alert('Producto guardado correctamente');
    }

    renderizarTablaProductos() {
        const tbody = document.getElementById('tbody-productos');
        tbody.innerHTML = '';

        this.productos.forEach(producto => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${producto.name}</td>
                <td>${this.categorias[producto.category]}</td>
                <td>$${producto.price}</td>
                <td>${producto.images.length} imagen${producto.images.length !== 1 ? 'es' : ''}</td>
                <td>
                    <button class="btn-editar" data-id="${producto.id}">✏️ Editar</button>
                    <button class="btn-eliminar" data-id="${producto.id}">🗑️ Eliminar</button>
                </td>
            `;
            row.querySelector('.btn-editar').addEventListener('click', () => {
                this.abrirFormulario(producto);
            });
            row.querySelector('.btn-eliminar').addEventListener('click', () => {
                if (confirm('¿Eliminar este producto?')) {
                    this.productos = this.productos.filter(p => p.id !== producto.id);
                    this.guardarDatos();
                    this.renderizarTablaProductos();
                    this.renderizarTienda();
                }
            });
            tbody.appendChild(row);
        });

        if (this.productos.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="sin-productos">No hay productos registrados</td></tr>';
        }
    }
}

// Inicializar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new GestorProductos();
});
