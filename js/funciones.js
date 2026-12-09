"use strict";

function rutaImagen(nombre) {
  if (!nombre) return "";
  return "imagenes/" + nombre.split("/").map(encodeURIComponent).join("/");
}


/* =========================================
   CRHS TECHNOLOGY
   Catálogo y funciones de la tienda
========================================= */

const categorias = [
  { id: "computadores", nombre: "Computadores", icono: "💻" },
  { id: "celulares", nombre: "Celulares", icono: "📱" },
  { id: "audio-video", nombre: "Audio y video", icono: "🎧" },
  { id: "impresion-redes", nombre: "Impresión y redes", icono: "🖨️" },
  { id: "accesorios", nombre: "Accesorios", icono: "🔌" }
];

/* Catálogo organizado en cinco categorías, con 10 productos en cada una. */
const catalogo = {
  computadores: [
    ["Laptop Lenovo IdeaPad", "Portátil versátil para estudiar y trabajar.", 650, "💻"],
    ["Laptop HP 15", "Computadora portátil para tareas y productividad.", 720, "💻"],
    ["Computadora de escritorio", "Equipo de escritorio para hogar y oficina.", 580, "🖥️"],
    ["Monitor Samsung", "Pantalla para trabajar y disfrutar contenido.", 180, "🖥️"],
    ["Tablet educativa", "Dispositivo portátil para clases y lectura.", 210, "📱"],
    ["Laptop ASUS VivoBook", "Portátil ligera para uso diario.", 690, "💻"],
    ["Laptop Dell Inspiron", "Equipo confiable para trabajo y estudio.", 735, "💻"],
    ["Monitor LED 24 pulgadas", "Monitor LED para oficina y entretenimiento.", 155, "🖥️"],
    ["Mini PC de oficina", "Computadora compacta para espacios reducidos.", 390, "🖥️"],
    ["Disco SSD interno 1 TB", "Unidad de estado sólido para ampliar almacenamiento.", 95, "💽"]
  ],
  celulares: [
    ["Samsung Galaxy A55", "Smartphone con pantalla amplia y gran rendimiento.", 420, "📱"],
    ["iPhone 15", "Teléfono inteligente para fotografía y productividad.", 850, "📱"],
    ["Xiaomi Redmi Note", "Celular práctico para comunicación y entretenimiento.", 280, "📱"],
    ["Samsung Galaxy A15", "Celular funcional para el uso cotidiano.", 165, "📱"],
    ["iPhone 13", "Smartphone con cámara avanzada y alto rendimiento.", 520, "📱"],
    ["Xiaomi Redmi 13C", "Celular accesible para tus tareas diarias.", 135, "📱"],
    ["Motorola Moto G54", "Smartphone con conectividad y batería duradera.", 190, "📱"],
    ["Samsung Galaxy S24", "Celular premium para productividad y fotografía.", 780, "📱"],
    ["Google Pixel 8", "Smartphone con cámara avanzada y experiencia Android.", 480, "📱"],
    ["Reloj inteligente", "Consulta notificaciones y actividad desde tu muñeca.", 95, "⌚"]
  ],
  "audio-video": [
    ["Audífonos Bluetooth", "Escucha música y atiende llamadas sin cables.", 28, "🎧"],
    ["Parlante Bluetooth", "Sonido inalámbrico para casa y oficina.", 35, "🔊"],
    ["Cámara web HD", "Cámara para videollamadas y clases virtuales.", 32, "📷"],
    ["Micrófono USB", "Micrófono para reuniones, streaming y grabaciones.", 38, "🎙️"],
    ["Audífonos con cable", "Audífonos cómodos con conexión alámbrica.", 12, "🎧"],
    ["Barra de sonido", "Mejora el audio de tu televisor o computadora.", 85, "🔊"],
    ["Parlante portátil", "Altavoz compacto para llevar tu música.", 29, "🔊"],
    ["Auriculares gamer", "Audio envolvente y micrófono para videojuegos.", 45, "🎧"],
    ["Aro de luz LED", "Iluminación para videollamadas y creación de contenido.", 25, "💡"],
    ["Proyector multimedia", "Proyecta presentaciones y contenido en pantalla grande.", 210, "📽️"]
  ],
  "impresion-redes": [
    ["Impresora multifuncional", "Imprime, escanea y copia documentos.", 145, "🖨️"],
    ["Router inalámbrico", "Comparte conexión Wi-Fi en tu hogar u oficina.", 48, "📶"],
    ["Impresora láser", "Impresión rápida para documentos de trabajo.", 195, "🖨️"],
    ["Impresora de tinta continua", "Impresión económica para grandes volúmenes.", 225, "🖨️"],
    ["Switch de red 8 puertos", "Conecta varios equipos mediante cable de red.", 32, "🔀"],
    ["Repetidor Wi-Fi", "Amplía la cobertura de tu red inalámbrica.", 28, "📶"],
    ["Punto de acceso Wi-Fi", "Proporciona conectividad inalámbrica adicional.", 55, "📡"],
    ["Cable de red Ethernet", "Cable para conexiones de internet estables.", 8, "🔌"],
    ["Tóner para impresora", "Consumible de impresión para equipos compatibles.", 42, "🖨️"],
    ["Cartucho de tinta", "Cartucho de reemplazo para impresoras compatibles.", 18, "🖨️"]
  ],
  accesorios: [
    ["Teclado mecánico", "Teclado preciso para escribir y jugar.", 75, "⌨️"],
    ["Mouse inalámbrico", "Mouse ergonómico para computadora portátil o de escritorio.", 30, "🖱️"],
    ["Memoria USB", "Almacena y transporta tus archivos fácilmente.", 12, "💾"],
    ["Disco SSD externo", "Almacenamiento portátil de alta velocidad.", 65, "💽"],
    ["Base refrigerante para laptop", "Ayuda a mantener fresca tu computadora portátil.", 24, "💻"],
    ["Cargador USB-C", "Adaptador de carga para dispositivos compatibles.", 22, "🔌"],
    ["Cable USB-C", "Cable para carga y transferencia de datos.", 9, "🔌"],
    ["Hub USB de 4 puertos", "Añade puertos USB a tu computadora.", 16, "🔌"],
    ["Mochila para laptop", "Protege y transporta tu equipo portátil.", 35, "🎒"],
    ["Soporte ajustable para laptop", "Eleva la pantalla para una postura cómoda.", 27, "💻"]
  ]
};

const imagenesProductos = {
  "Laptop Lenovo IdeaPad": "laptoplenovo.jpg",
  "Laptop HP 15": "laptop.jpg",
  "Computadora de escritorio": "computadoradeescritorio.jpg",
  "Monitor Samsung": "monitor.jpg",
  "Tablet educativa": "tablet.jpg",
  "Laptop ASUS VivoBook": "Laptop ASUS VivoBook.avif",
  "Laptop Dell Inspiron": "Laptop Dell Inspiron.webp",
  "Monitor LED 24 pulgadas": "Monitor LED 24 pulgadas.avif",
  "Mini PC de oficina": "Mini PC de oficina.webp",
  "Disco SSD interno 1 TB": "Disco SSD interno 1 TB.webp",
  "Samsung Galaxy A55": "celular.jpg",
  "iPhone 15": "iphone15.jpg",
  "Xiaomi Redmi Note": "xiaomiredminote.jpg",
  "Samsung Galaxy A15": "Samsung Galaxy A15.webp",
  "iPhone 13": "iPhone 13.webp",
  "Xiaomi Redmi 13C": "Xiaomi Redmi 13C.webp",
  "Motorola Moto G54": "Motorola Moto G54.webp",
  "Samsung Galaxy S24": "Samsung Galaxy S24.webp",
  "Reloj inteligente": "Reloj inteligente.jpg",
  "Audífonos Bluetooth": "audifonos-bluetooth.webp",
  "Parlante Bluetooth": "Parlante Bluetooth.webp",
  "Cámara web HD": "camara-web-hd.jpg",
  "Micrófono USB": "microfono-usb.jpg",
  "Audífonos con cable": "Audífonos con cable.webp",
  "Barra de sonido": "Barra de sonido.jpg",
  "Parlante portátil": "Parlante portátil.webp",
  "Auriculares gamer": "Auriculares gamer.jpg",
  "Aro de luz LED": "Aro de luz LED.webp",
  "Proyector multimedia": "Proyector multimedia.webp",
  "Impresora multifuncional": "Impresora multifuncional.webp",
  "Router inalámbrico": "router-inalambrico.jpg",
  "Impresora láser": "Impresora láser.jpg",
  "Impresora de tinta continua": "Impresora de tinta continua.jpg",
  "Switch de red 8 puertos": "Switch de red 8 puertos.jpg",
  "Repetidor Wi-Fi": "Repetidor Wi-Fi.jpg",
  "Punto de acceso Wi-Fi": "Punto de acceso Wi-Fi.webp",
  "Cable de red Ethernet": "Cable de red Ethernet.webp",
  "Cartucho de tinta": "Cartucho de tinta.avif",
  "Teclado mecánico": "tecladomecanico.jpg",
  "Mouse inalámbrico": "mouseinalambrico.jpg",
  "Memoria USB": "Memoria USB.jpg",
  "Disco SSD externo": "Disco SSD externo.webp",
  "Base refrigerante para laptop": "Base refrigerante para laptop.jpg",
  "Cargador USB-C": "Cargador USB-C.png",
  "Cable USB-C": "Cable USB-C.jpg",
  "Hub USB de 4 puertos": "Hub USB de 4 puertos.webp",
  "Mochila para laptop": "Mochila para laptop.jpg",
  "Soporte ajustable para laptop": "Soporte ajustable para laptop.webp",
  "Tóner para impresora": "Tóner para impresora.webp",
  "Google Pixel 8": "Google Pixel 8.webp"
};

/* Construir el catálogo automáticamente a partir de las categorías */

let productos = [];
let siguienteId = 1;

categorias.forEach(categoria => {
  catalogo[categoria.id].forEach(item => {
    productos.push({
      id: siguienteId++,
      nombre: item[0],
      descripcion: item[1],
      precio: item[2],
      icono: item[3],
      imagen: imagenesProductos[item[0]] || item[4] || "",
      categoria: categoria.id,
      nombreCategoria: categoria.nombre
    });
  });
});

/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

const CART_KEY = "crhs_carrito_v1";

const money = numero => Number(numero).toFixed(2);

function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, letra => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[letra]);
}

/* =========================================
   FUNCIONES DEL CARRITO
========================================= */

function obtenerCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

function guardarCarrito(carrito) {
  localStorage.setItem(CART_KEY, JSON.stringify(carrito));
}

function totalUnidades() {
  return obtenerCarrito().reduce((total, producto) => {
    return total + Number(producto.cantidad);
  }, 0);
}

function totalCompra() {
  return obtenerCarrito().reduce((total, producto) => {
    return total + Number(producto.precio) * Number(producto.cantidad);
  }, 0);
}

function actualizarContador() {
  document.querySelectorAll(".cart-count").forEach(elemento => {
    elemento.textContent = totalUnidades();
  });
}

function agregarCarrito(id) {
  const producto = productos.find(p => p.id === Number(id));
  if (!producto) return;

  const carrito = obtenerCarrito();
  const existente = carrito.find(p => p.id === producto.id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      icono: producto.icono,
      imagen: producto.imagen || "",
      cantidad: 1
    });
  }

  guardarCarrito(carrito);
  actualizarContador();

  const aviso = document.getElementById("toast");

  if (aviso) {
    aviso.textContent = producto.nombre + " se agregó al carrito";
    aviso.classList.add("show");

    setTimeout(() => {
      aviso.classList.remove("show");
    }, 2200);
  } else {
    alert(producto.nombre + " se agregó al carrito.");
  }
}

function cambiarCantidad(id, cambio) {
  const carrito = obtenerCarrito();
  const producto = carrito.find(p => p.id === Number(id));

  if (!producto) return;

  producto.cantidad = Math.max(0, Math.floor(Number(producto.cantidad) || 0) + cambio);

  const actualizado = carrito.filter(p => p.cantidad > 0);

  guardarCarrito(actualizado);
  renderCarrito();
  actualizarContador();
  renderResumenCheckout();
}

function eliminarProducto(id) {
  const carrito = obtenerCarrito().filter(p => p.id !== Number(id));

  guardarCarrito(carrito);
  renderCarrito();
  actualizarContador();
  renderResumenCheckout();
}

function vaciarCarrito() {
  const carrito = obtenerCarrito();

  if (!carrito.length) {
    alert("Tu carrito ya está vacío.");
    return;
  }

  if (confirm("¿Deseas eliminar todos los productos del carrito?")) {
    localStorage.removeItem(CART_KEY);
    renderCarrito();
    actualizarContador();
    renderResumenCheckout();
  }
}

/* =========================================
   TARJETAS DE PRODUCTOS
========================================= */

function tarjetaProducto(producto) {
  let imagenHTML;

  if (producto.imagen) {
    imagenHTML = `
      <img
        src="${rutaImagen(producto.imagen)}"
        alt="${escaparHTML(producto.nombre)}"
        loading="lazy"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"
      >
      <span class="product-emoji" style="display:none">${producto.icono}</span>
    `;
  } else {
    imagenHTML = `<span class="product-emoji">${producto.icono}</span>`;
  }

  return `
    <article class="product-card">
      <button class="favorite-button ${esFavorito(producto.id) ? 'is-favorite' : ''}" type="button" data-id="${producto.id}" onclick="toggleFavorito(${producto.id})" aria-label="${esFavorito(producto.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}" title="${esFavorito(producto.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}">${esFavorito(producto.id) ? '♥' : '♡'}</button>
      <div class="product-photo" onclick="abrirModalProducto(${producto.id})" role="button" tabindex="0" aria-label="Ver detalles de ${escaparHTML(producto.nombre)}">
        ${imagenHTML}
      </div>

      <div class="product-info">
        <span class="product-category">
          ${escaparHTML(producto.nombreCategoria)}
        </span>

        <h3><button class="product-title-button" type="button" onclick="abrirModalProducto(${producto.id})">${escaparHTML(producto.nombre)}</button></h3>

        <p>${escaparHTML(producto.descripcion)}</p>

        <div class="product-bottom">
          <strong>B/. ${money(producto.precio)}</strong>

          <button class="details-button" type="button" onclick="abrirModalProducto(${producto.id})" aria-label="Ver detalles">Detalles</button>
          <button
            class="add-button"
            type="button"
            onclick="agregarCarrito(${producto.id})"
          >
            Agregar +
          </button>
        </div>
      </div>
    </article>
  `;
}

function mostrarProductos(lista = productos, destino = "listaProductos") {
  const contenedor = document.getElementById(destino);
  if (!contenedor) return;

  if (lista.length === 0) {
    contenedor.innerHTML = `
      <div class="empty-state">
        <span>🔎</span>
        <h2>No encontramos productos</h2>
        <p>Prueba con otra palabra o categoría.</p>
      </div>
    `;
  } else {
    contenedor.innerHTML = lista.map(tarjetaProducto).join("");
  }
  actualizarIconosFavoritos();

  const resultado = document.getElementById("resultadoBusqueda");

  if (resultado) {
    resultado.textContent =
      `${lista.length} producto${lista.length === 1 ? "" : "s"} encontrado${lista.length === 1 ? "" : "s"}`;
  }
}

/* =========================================
   BUSCADOR Y FILTROS
========================================= */

function filtrarCatalogo() {
  const campoBusqueda = document.getElementById("buscador");
  const campoCategoria = document.getElementById("filtroCategoria");

  const texto = (campoBusqueda?.value || "").toLocaleLowerCase("es").trim();
  const categoria = campoCategoria?.value || "todos";

  const resultado = productos.filter(producto => {
    const coincideCategoria =
      categoria === "todos" || producto.categoria === categoria;

    const contenido = (
      producto.nombre + " " +
      producto.descripcion + " " +
      producto.nombreCategoria
    ).toLocaleLowerCase("es");

    return coincideCategoria && contenido.includes(texto);
  });

  mostrarProductos(resultado);
}

/* =========================================
   MOSTRAR CARRITO
========================================= */

function renderCarrito() {
  const contenedor = document.getElementById("carritoContenido");
  if (!contenedor) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div class="empty-cart">
        <span>🛒</span>
        <h2>Tu carrito está vacío</h2>
        <p>Agrega productos para comenzar tu compra.</p>
        <a class="btn btn-primary" href="productos.html">
          Explorar catálogo
        </a>
      </div>
    `;
  } else {
    contenedor.innerHTML = carrito.map(producto => `
      <article class="cart-item">

        <div class="cart-icon">
          ${producto.imagen
            ? `<img src="${rutaImagen(producto.imagen)}" alt="${escaparHTML(producto.nombre)}" loading="lazy" onerror="this.replaceWith(document.createTextNode('${producto.icono || "📦"}'))">`
            : (producto.icono || "📦")}
        </div>

        <div class="cart-product">
          <h3>${escaparHTML(producto.nombre)}</h3>
          <p>Precio: B/. ${money(producto.precio)}</p>
          <strong>
            Subtotal: B/. ${money(producto.precio * producto.cantidad)}
          </strong>
        </div>

        <div class="quantity-control">
          <button
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${producto.id}, -1)"
          >−</button>

          <span>${producto.cantidad}</span>

          <button
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${producto.id}, 1)"
          >+</button>
        </div>

        <button
          class="remove-button"
          type="button"
          onclick="eliminarProducto(${producto.id})"
        >
          Eliminar
        </button>

      </article>
    `).join("");
  }

  const total = money(totalCompra());

  const subtotalElemento = document.getElementById("subtotalCarrito");
  const totalElemento = document.getElementById("totalCarrito");

  if (subtotalElemento) subtotalElemento.textContent = total;
  if (totalElemento) totalElemento.textContent = total;

  const enlace = document.getElementById("continuarCompra");

  if (enlace) {
    const sinProductos = carrito.length === 0;
    enlace.classList.toggle("disabled", sinProductos);
    enlace.setAttribute("aria-disabled", String(sinProductos));
    enlace.setAttribute("tabindex", sinProductos ? "-1" : "0");
    enlace.href = sinProductos ? "#" : "contacto.html";
  }
}

/* =========================================
   RESUMEN DE COMPRA
========================================= */

let descuentoCRHS = 0;
const CODIGO_PROMOCIONAL = "CRHS10";

function costoEntrega() {
  const entrega = document.getElementById("entrega");
  return entrega && entrega.value === "Entrega a domicilio" ? 5 : 0;
}

function calcularResumenCheckout() {
  const subtotal = totalCompra();
  const descuento = subtotal * descuentoCRHS;
  const envio = costoEntrega();
  return { subtotal, descuento, envio, total: Math.max(0, subtotal - descuento + envio) };
}

function actualizarResumenCheckout() {
  const resumen = calcularResumenCheckout();
  const asignar = (id, valor) => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.textContent = money(valor);
  };
  asignar("subtotalFormulario", resumen.subtotal);
  asignar("descuentoFormulario", resumen.descuento);
  asignar("envioFormulario", resumen.envio);
  asignar("totalFormulario", resumen.total);
}

function renderResumenCheckout() {
  const contenedor = document.getElementById("resumenProductos");
  if (!contenedor) return;
  const carrito = obtenerCarrito();
  contenedor.innerHTML = carrito.length ? carrito.map(producto => `
    <div class="mini-summary">
      <span class="mini-summary-product">
        ${producto.imagen ? `<img src="${rutaImagen(producto.imagen)}" alt="" loading="lazy">` : ""}
        <span>${escaparHTML(producto.nombre)} <small>× ${producto.cantidad}</small></span>
      </span>
      <strong>B/. ${money(producto.precio * producto.cantidad)}</strong>
    </div>
  `).join("") : `<p class="muted">No hay productos en el carrito.</p>`;
  actualizarResumenCheckout();
}

function configurarDescuento() {
  const boton = document.getElementById("aplicarDescuento");
  const campo = document.getElementById("codigoDescuento");
  const mensaje = document.getElementById("mensajeDescuento");
  if (!boton || !campo || !mensaje) return;
  const aplicar = () => {
    const codigo = campo.value.trim().toUpperCase();
    if (codigo === CODIGO_PROMOCIONAL) {
      descuentoCRHS = 0.10;
      mensaje.textContent = "¡Descuento del 10% aplicado correctamente!";
      mensaje.className = "promo-success";
    } else {
      descuentoCRHS = 0;
      mensaje.textContent = codigo ? "Código no válido. Verifica e inténtalo nuevamente." : "Escribe un código promocional para aplicarlo.";
      mensaje.className = "promo-error";
    }
    actualizarResumenCheckout();
  };
  boton.addEventListener("click", aplicar);
  campo.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); aplicar(); } });
  const entrega = document.getElementById("entrega");
  if (entrega) entrega.addEventListener("change", actualizarResumenCheckout);
}

/* =========================================
   FORMULARIO DE COMPRA
========================================= */

function configurarFormulario() {
  const formulario = document.getElementById("formularioCompra");
  if (!formulario) return;
  formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    const carrito = obtenerCarrito();
    if (!carrito.length) { alert("Agrega al menos un producto antes de confirmar el pedido."); return; }
    if (!formulario.reportValidity()) return;
    const datos = new FormData(formulario);
    const nombre = String(datos.get("nombre") || "").trim();
    const correo = String(datos.get("correo") || "").trim();
    const telefono = String(datos.get("telefono") || "").trim();
    const direccion = String(datos.get("direccion") || "").trim();
    const entrega = String(datos.get("entrega") || "");
    const metodoPago = String(datos.get("metodoPago") || "");
    const numeroPedido = "CRHS-" + Date.now().toString().slice(-8);
    const resumen = calcularResumenCheckout();
    const botonConfirmar = formulario.querySelector('button[type="submit"]');
    if (botonConfirmar) botonConfirmar.disabled = true;
    const mensaje = document.getElementById("mensajeCompra");
    const logoPago = metodoPago.includes("Visa") ? '<span class="invoice-pay-logo visa">VISA</span>' :
      metodoPago.includes("Mastercard") ? '<span class="invoice-pay-logo mastercard"><i></i><i></i></span>' :
      metodoPago.includes("American Express") ? '<span class="invoice-pay-logo amex">AMEX</span>' :
      metodoPago === "Yappy" ? '<span class="invoice-pay-logo yappy">Yappy</span>' :
      metodoPago === "PayPal" ? '<span class="invoice-pay-logo paypal">PayPal</span>' : '<span class="invoice-pay-logo generic">▤</span>' ;
    const fechaFactura = new Intl.DateTimeFormat("es-PA", { dateStyle: "long", timeStyle: "short" }).format(new Date());
    mensaje.innerHTML = `
      <section class="invoice-card" aria-label="Factura de compra">
        <header class="invoice-header">
          <div class="invoice-brand"><img src="logo/logo_crhs.png" alt="CRHS"><span><strong>CRHS</strong><small>TECHNOLOGY</small></span></div>
          <div class="invoice-status"><span class="invoice-check">✓</span><strong>Pedido confirmado</strong><small>Comprobante de compra</small></div>
        </header>
        <div class="invoice-meta"><div><small>NÚMERO DE PEDIDO</small><strong>${numeroPedido}</strong></div><div><small>FECHA DE EMISIÓN</small><strong>${fechaFactura}</strong></div></div>
        <section class="invoice-section" aria-labelledby="invoice-products-title">
          <div class="invoice-section-title"><h3 id="invoice-products-title">Detalle de tu pedido</h3><span class="invoice-section-note">${carrito.length} ${carrito.length === 1 ? "producto" : "productos"}</span></div>
          <div class="invoice-products">
            ${carrito.map(producto => `
              <div class="invoice-product">
                <div class="invoice-product-info">
                  <strong>${escaparHTML(producto.nombre)}</strong>
                  <small>Cantidad: ${Number(producto.cantidad) || 1}</small>
                </div>
                <strong class="invoice-product-price">B/. ${money(Number(producto.precio) * (Number(producto.cantidad) || 1))}</strong>
              </div>
            `).join("")}
          </div>
        </section>
        <section class="invoice-section" aria-labelledby="invoice-total-title">
          <div class="invoice-section-title"><h3 id="invoice-total-title">Resumen de pago</h3></div>
          <div class="invoice-totals">
            <div><span>Subtotal</span><strong>B/. ${money(resumen.subtotal)}</strong></div>
            <div><span>Descuento</span><strong class="invoice-discount">− B/. ${money(resumen.descuento)}</strong></div>
            <div><span>Entrega</span><strong>B/. ${money(resumen.envio)}</strong></div>
            <div class="invoice-grand-total"><span>Total del pedido</span><strong>B/. ${money(resumen.total)}</strong></div>
          </div>
        </section>
        <section class="invoice-section" aria-labelledby="invoice-customer-title">
          <div class="invoice-section-title"><h3 id="invoice-customer-title">Información del cliente</h3></div>
          <div class="invoice-customer-grid">
          <div><small>CLIENTE</small><strong>${escaparHTML(nombre)}</strong></div>
          <div><small>CORREO ELECTRÓNICO</small><strong>${escaparHTML(correo)}</strong></div>
          <div><small>TELÉFONO</small><strong>${escaparHTML(telefono)}</strong></div>
          <div><small>DIRECCIÓN</small><strong>${escaparHTML(direccion)}</strong></div>
          <div><small>TIPO DE ENTREGA</small><strong>${escaparHTML(entrega)}</strong></div>
          <div><small>MÉTODO DE PAGO</small><strong class="invoice-payment">${logoPago}<span>${escaparHTML(metodoPago)}</span></strong></div>
          </div>
        </section>
        <footer class="invoice-footer"><span>Gracias por comprar en CRHS Technology.</span><small>Este documento confirma tu pedido.</small></footer>
        <div class="invoice-actions" aria-label="Descarga de factura">
          <button class="invoice-action invoice-action-pdf" type="button" onclick="descargarFacturaPDF()" aria-label="Descargar factura en PDF">↓ <span>Descargar factura en PDF</span></button>
        </div>
        <p class="invoice-pdf-help">Tu comprobante se descargará directamente en formato PDF.</p>
        <button class="btn btn-primary invoice-home" type="button" onclick="window.location.href='index.html'">Volver al inicio <span>→</span></button>
      </section>`;
    localStorage.removeItem(CART_KEY);
    actualizarContador();
    renderResumenCheckout();
    formulario.reset();
    descuentoCRHS = 0;
    actualizarResumenCheckout();
    if (botonConfirmar) botonConfirmar.disabled = false;
  });
}


/* =========================================
   DESCARGA DIRECTA DE FACTURA EN PDF
   Requiere jsPDF cargado desde contacto.html.
========================================= */

function descargarFacturaPDF() {
  const factura = document.querySelector(".invoice-card");
  if (!factura) {
    alert("Primero debes confirmar un pedido para generar la factura.");
    return;
  }

  // Generador PDF integrado: no utiliza bibliotecas externas ni requiere internet.
  const encoder = new TextEncoder();
  const W = 595.28, H = 841.89, M = 46;
  const ink = [0.14, 0.21, 0.31], muted = [0.43, 0.50, 0.60];
  const blue = [0.13, 0.34, 0.76], pale = [0.96, 0.97, 0.99];
  const pages = [];
  const logoPixelHex = "ECECECECECECECECECEAEAEAECECECECECECEAEAEAEAEAEAECECEAEDEDECECECECECECECECECECEAEAE9EBEBE9EDEDECEDEDEDEEEEEEEDEDECE9E9E9ECECECEDEDECE9E9E9EDEDECEBEBEBECECEBECECECECECECEBEBEBEBEBE9E9E9E8ECECECECECEBEBEBEAEBEBEAE9EAE9E8E8E8EBEBECEBEBEBECECECE9E9EAEAEAEAEBEBEBE9E9E9E8E8E8ECECECEBEBEBE9E9EAEBEBECE9E9E9EAEAEBEAEAE9EAEAE9EDEDEDEBEBEAE9E8E9E9E8E9EAEAEAEBEBEBEAE9EAE8E8E8E8E8E8E7E7E7EAEAEAE9E9E8E7E6E6EBEAEAE9E9E9E7E6E7E7E7E8EBEBECE8E8E8EAEAEAEDEDEDE9E9E9E9E9E9E9E9E9E9E9E9E8E8E8E8E8E8E9E9E9E9E9E9E8E8E8E9E9E9E9E9E9E7E7E7E8E8E8E8E8E8E9E9E9E9E9E9E7E7E7EAEAEAE7E7E7EBEBEBE9E9E9E7E7E6EBEBEBE8E8E8E5E5E4E8E8E8E6E6E6E8E8E7E8E8E8EAE9EAE8E8E8E7E7E8E8E8EAE8E8E8E9E9E9E8E9E8E8E8E8E7E7E7E7E7E7E7E7E7E6E6E5E9E9E9E7E7E7E5E5E6E7E7E7E8E8E7EAEAEAE9E9E9E7E7E7E3E3E3E6E6E6E8E8E8E6E6E6E6E6E5E9E9E9E8E8E8E3E3E3E4E4E4E6E7E6E7E6E5E7E5E5E4E4E4E6E6E6E8E8E8E7E7E7E7E7E6E4E4E4E7E7E7E5E5E5E9E8E7E6E5E5E3E3E3E6E6E5E8E7E7E7E7E7E4E4E4E6E6E5E9E9E9E6E5E5E3E2E2E5E5E4E9E9E8EAEAEAE6E6E6E5E5E5E5E5E5E8E8E8E4E4E4E1E1E1E7E7E7E0E0E0E3E3E3E5E5E5E9E9E9E5E4E4E5E4E4E4E4E4E3E3E3E4E4E4E3E3E3E4E3E3E5E5E5E6E6E6E5E5E5E2E2E3E5E5E6ECECECEDEDEDEBEBEBEBEBEAEBEBEBECECECEDEDECECECEBECECECEDEDEDEDEDEDEEEEEDEBEBEAECECECECECECEDEDECEDEDEDEDEDEEEDECEDEAEAEAEDEEEDEBEBEBEAEAE9EAEAEAEBEBEBECECEAEEEEEDEAEAEAEDEDECECECECECECEBEAEAEAEBECEBEDEDEDEBEBEAEBEBEBEBEAEAEAEAEBE9EAE9E8E8E8ECECEBEBEBEAECECECEAEAEAE9E9E9EBEBEBEDEDEDECECECE9E9EAE6E6E6E9E9E9E9E9E9EBEAEAEAEAEAE9E9E9EAEAEAEBEAEBE9E9E9E9E9E9EAEAEAE9E9E9E9E9E9EBEBEBEAEAEBE9E9E9E8E8E8E6E6E6E9E9E9E8E8E8E9E9E9EAEAEAE8E8E7EAEAEAECECECECECECE9E9E9E9E9E9EAEAEAE9E9E9E9E9E9EBEBEBE9E8E8E9E9E9E7E7E7E6E6E6E5E5E5E8E8E8E5E5E5E8E8E8ECECECE9E9E9E7E7E7E7E7E7E8E8E8E9E9E9E8E8E7E9E9E9E9E9E8E7E7E7E7E8E8E9EAE9E9E9E9E8E8E8E7E7E7E7E7E7E7E7E7E7E7E6EAE9EAE8E8E7E7E7E7E8E8E7E5E5E5E7E7E7E7E7E7E6E6E6E9E9E9E8E8E8E6E6E6EBEBEBE9E9EAE8E8E8EAEAEAE6E6E6E5E5E5E6E7E7E9E9E9E8E8E8E6E7E7E8E8E8E8E9E8E4E4E3E4E5E4E7E7E6E6E6E5E5E5E5E6E7E8E6E5E7E2E2E2E9E9E9E8E8E7E8E8E8E9E8E9E5E4E3E6E6E6E4E4E4E2E2E2E6E5E5E5E5E5E8E8E8E8E8E8E7E7E6E7E7E7E5E5E4E4E5E3E6E6E7E6E5E5E7E8E7E3E3E3E1E1E1E5E5E5E6E6E6E5E5E5E4E5E4E2E4E3E1E2E1E3E4E3E3E3E3E5E5E4E5E5E5E2E2E2E3E3E3E7E7E7E4E3E3E2E2E1E3E3E3E6E6E7E6E6E6E1E1E1E2E1E2E4E4E4EEEEEFEBEBEBE9E9E9EBEBEBEAEAEAE9E9E9ECECEBECECECECECECECECEBECECEBECECEDEAEAEAEBEBECEBEBEBECECECECECECECECEBEBEBEBEBEBEAEBEAEAEBEBEBECECECECECECEDEDECECECECEDEDECEDEDECECECEDEBEBEAECECEBEBEBEBECECECECECEDE8E8E8ECECEAECEBEBEAEAEAE9E9E9EAEAEAEEEEEDEDEDECEAEBE9EAEAEBE8E8E8ECECECEBEBEBE9EAEAE8E7E7E8E8E7E6E6E6EAEAEAEAEBEBEAEAEAECEBEBEBEBEBEAEAECEAEAEAEBEBEBEAEAEAE8E8E8E8E8E8E9E9E9EAEAE9EAEAEBE7E7E8E7E7E7E8E8E8E8E8E8EAEAE9E8E8E8E8E8E9E9E9E9E9E9E9ECECEBE9E9E9E9E9E9E9E9E9E6E6E6E7E7E6E8E8E9E9E9E9E8E8E8E9E9E9E8E8E8E7E7E6E6E6E6E9E9E9E8E8E8E8E8E7E6E7E5E8E8E8E7E6E7E7E8E7E6E7E7E8E9E7E7E7E7E7E8E6E7E8E7E7E8E8E8E8E8E7E7E7E7E7E7E7E8E8E8E8E8E8E8E8E9E9E8E7E8E7E6E6E6E7E6E7E5E5E5E8E8E8E6E6E6E5E5E5E8E8E8E8E8E8E9E9E9E8E8E7E8E8E8E9E9EAE5E5E5E6E6E6E6E6E6E4E4E4E6E7E6E9EAE9E7E8E7E7E8E8E8E8E8E8E7E7E7E7E7E7E6E7E4E5E4E8E8E8E9E9E9E8E8E8E6E7E6E6E6E6E8E8E8E8E8E8E6E6E6E3E3E3E7E7E7E3E3E3E4E4E4E8E8E8E7E8E7E8E8E8E4E4E5E6E6E6E8E8E7E5E5E4E5E5E5E6E7E6E6E6E6E6E6E6E5E6E5E2E2E2E1E2E1E5E6E5E5E5E4E6E7E6E3E4E5E4E5E5E3E4E4E5E6E5E5E5E5E4E4E4E4E4E4E1E1E0E2E2E1E3E4E4E4E4E4E5E4E5E3E3E3E3E3E3E4E4E3E2E2E2E4E3E5E3E3E4EDEDEEECECECEBEBEAEBEBECEAEAEAE8E8E8EBEBEBEDEDEDECECECECECECEEEEEEECECEBEBEBEBEAEAEBE9E9E9ECECEDECECEBE9E9E9EBEBEBEBEBEBEBEBEBEAEAEAEBEAEBEAEAEAEAEAE9E9EAEAECECEBEBEBEAE9E9E9EAEAEAEDEDECEAEAEAECECECECECEDE7E7E6EBEBE9EDEDEDECECEBEBEBEBECECECEAEAEAEBEBEBEBEAEBE9E9E8E9E8E8E8E8E8EAE9EAE8E8E8E9E9E9E9E9E9EBEAEAEBEBECEBEBEBEBEBEBEAE9E9EAEAEAEAEAEAE9E9E9ECECECEAEAEAE6E6E6E9E9E9EAEAEAEAEAE9EAEAEAE7E7E8E8E8E8E9E9E8E9E9E9E9E9E8E9E9E8E8E8E8E8E9E8E9E9E8E7E7E8EAEAE9E8E8E7E8E8E8E5E5E4E8E7E7E9E9E9E7E8E8E7E7E7E6E6E7E8E8E8EAEAE9E8E9E9E7E8E8E8E8E9E8E8E6E7E8E7E8E9E7E6E7E7E8E8E8E6E7E6E7E8E7EAEAE9E7E7E7E6E7E6E7E8E7E7E7E6E7E8E7E6E6E5E8E8E8E7E8E8E7E6E7E8E8E9E5E5E5E7E6E6E8E8E8E6E6E5E6E6E6E6E6E6E4E4E4E7E7E7E8E8E9E7E7E7E9E9E8E8E8E8E8E8E7E5E5E5E6E6E6E6E6E6E4E4E3E9E9E7E9E8E8E5E5E5E9EAEAE7E7E7E7E7E7E8E8E7E5E4E3E4E5E4E8E8E8E6E6E6E6E6E6E6E6E6E6E7E7E6E6E6E7E7E6E6E6E6E6E5E5E2E2E1E7E7E7E8E8E8E6E6E6E9E9E9E6E6E5E2E2E2E3E3E4E6E6E5E4E4E4E7E7E7E3E4E3E4E4E4E7E7E7E7E7E7E6E6E6E3E3E3E7E8E9E4E4E4E4E4E5E4E4E5E3E3E3E6E6E6E5E5E5E4E4E4E6E6E6E1E1E1E3E4E4E6E6E6E4E4E4E3E3E2E5E5E5E1E1E1E1E1E1E5E4E4E2E2E2E4E3E4E1E1E1ECECECECECECEAEAE9EBEBEAEDEDEDEAEAEAECECECECECECEBEBECEAEAEBEDEDEDECECECEAEAEAECECEBECECECEEEEEFEAEAE9EBEBEBECECECEBEBEBECECECEDEDEDECECECE9E9E9E9E9EAE9E9E9EAEAEAE8E8E7E9E9E7EAEAEAEDEDEDE8E8E8ECECECEDEDEDEBEBEBE9E9E9EDEDEDEBEBEAE9E9E9E7E7E7E8E8E8EBEBEBEBEBEDECECECE8E9E9E6E6E7E8E8E8EAEAE9E9EAE9E9E9E9EAEAE9EAEAE9EBEBEBECECEBEAEAEAEAEAEAEAEBEAECECECEBEBEBE8E8E8E8E8E8E6E6E6EAEAEAE9E9E9E8E8E8EAEAEAEAEAEAEAEAE9E9E9E9E9E9E9E7E6E6E7E8E7EBEBEBE5E6E6E7E6E7E9E9E9E8E9E9E7E7E7E8E8E8E7E7E8E8E8E8E8E7E8E7E7E7E7E8E7E7E7E6E8E8E8E7E7E8E8E8E8E8E8E8E8EAE9E6E7E6E5E5E5E9E9E9E9E9E9E7E8E8E5E6E6E6E7E5E7E8E7E9E8E9E7E7E8E8E9E8E8E8E8E8E8E7E9E9E9E6E6E6E6E7E7E8E8E8E5E5E6E8E8E7E8E8E7E7E7E7E7E7E7E7E7E7E7E7E7E7E7E7E7E7E7E9E9E9E7E7E7E6E6E5E6E6E6E9E9E9E7E7E7E7E7E6E5E5E5E6E6E7E9EAE9E4E6E4E7E9E7E6E7E7E8E8E8E5E5E4E6E5E5E9E9E9E8E8E8E5E5E5E5E5E5E8E8E8E6E5E5E5E5E4E7E7E7E6E5E5E5E4E5E2E2E1E7E7E7E5E5E5E6E6E6E7E7E7E4E4E3E4E4E3E6E6E5E5E5E5E4E4E4E5E5E5E7E6E6E7E6E7E6E6E5E6E7E6E7E7E6E2E2E2E1E1E1E5E4E5E3E3E3E6E6E5E5E5E5E2E1E2E5E5E5E3E3E3E7E7E7E4E4E4E1E1E1E4E4E4E6E5E6E2E2E1E2E2E1E0E0E0E3E3E3E4E3E3E3E1E2DFDEDFE3E3E4EBEBEBECECEBEAEAEAEAEAEBEDEDEDECECECEDEDEDEAEAEAEBEBECECECECECECECECECEDEBEBEBECECECEDEDEDECECEBEAEAEBECECEBECECEBEAEAEAECECEBEEEEEEECEDEDEBEBEBE8E8E7E8E8E8EBEAEBEAEAEAEAEAEAEAEAEAEAEAEAEAEAEAE9E9E8EEEEEEECECEDEAEAEAEBEBEBEBEBEBEBEAEAE9E9E9EAEAEAE8E7E7EAEAEAECEBECE7E6E7E8E8E8E6E6E6EAE9EAE9E9E9ECECECEBEBEBE9E9E9EAEAE9E9E9E8EAE9E9EBEBEBECECEBEBEBEBECECECE9E9E9E8E8E8E7E7E7EBEBEBEBEBEBE7E7E7E9E9E8E9E9E9E8E8E8E6E6E6E8E7E8E7E7E7E8E8E8EAEAEAE9E9E9E8E8E8E8E7E7E7E8E7E7E7E6EAE9E9E9E9EAE9E9E9E6E6E6E8E9E8E8E8E8E8E8E8E6E6E5E7E7E7E7E7E7E9E9E8E5E5E6E5E6E6E6E6E6E8E9E9E9EAEAE7E7E6E7E8E6E4E4E4E6E6E6E8E8E8EAEAEAE7E7E6E7E8E8E8E7E7E7E7E6E8E7E7E7E7E6E6E6E5E5E6E6E5E6E5E5E5E5E6E6E6E5E5E5E7E8E7E7E7E7E6E6E6E6E6E6EAEAEAEAEAEAE4E4E4E5E5E4E8E8E8E6E7E6E6E7E6E7E7E7E4E4E4E7E8E7E8EAE9E5E5E4E5E5E6E6E5E7E6E6E6E6E7E6E7E6E7E8E8E8E8E8E8E6E6E5E5E6E5E7E7E7E5E4E3E5E5E5E5E5E5E6E6E6E3E3E3E4E4E4E6E6E6E8E8E7E6E6E6E6E6E6E4E4E4E8E8E8E2E2E3E7E7E7E5E5E5E8E7E8E8E8E8E8E8E8E5E5E5E5E5E5E6E6E6E5E5E5E3E3E3E3E2E3E5E5E6E6E6E6E4E4E4E1E1E1E3E3E3DFDFDFE5E5E5E5E5E5E1E1E0E3E3E2E5E5E5E4E4E5E1E1E1E2E2E3E4E4E4E3E3E3E0E0E0E3E3E4EBEBEBEBEBEBEAEAE8EBEBEBEFEFEFECECECECECEBECECECEBEBEBEDEDEDEDEDEDEAEAE9ECECECECECECECECECEBEBEAE9E9E9ECECEBEEEEEEECECECEBEBEBEBEBEBEDECECECECECE9E9E8EAEBEAEBEBEAE9E9E8EBEBEBEAEAE9EBEBEBEAEAEAE9E9E9ECECECECECECEBEBEBECECEEEBEBECEBEAEBE9EAEAEBEBEBE9E8E9E9E7E8EAEAEAE9E8E8EAEAEAEAEAE9E8E8E8E8E8E8EBEBEBE9E8E8E9E9E9E7E7E7EBEBEBEAEAE9EBEBEAEBEBEBEBEBEBEBEBEBEAEAEAEBEBEBE9E9E9E8E8E8EAEAEAE9E9E9E8E8E8E8E8E8E9E9E8E7E7E8E8E8E8E8E8E7E7E7E6E9E9E9EBEBEBE7E7E7E8E7E7E8E8E7E7E8E7E8E8E8E9EAE9E9E9E7E5E6E5E7E8E6E8E9E7E7E7E7E6E6E5E5E5E5E6E6E5E8E8E7E6E6E5E8E8E8E4E5E5E6E6E7EAEBEAEBEBEBE9E9EAE7E7E7E5E5E5E8E8E8E6E6E6E7E7E7E5E6E5E7E6E6E7E6E8E6E5E6E6E5E5E6E6E5E8E7E7E5E5E4E8E8E8E8E8E8E7E7E7E6E6E6E8E8E8E6E6E6E6E6E6E8E8E8E5E5E4E7E7E6E6E6E6E9E9E9E6E4E5E4E4E4E7E7E7E8E8E7E8E8E7E9E9E8E6E6E6E7E7E6E6E6E6E9E9E9E9EAEAE7E7E7E7E7E6E8E8E8E5E5E5E4E4E4E3E4E4E8E7E8E6E6E5E5E5E5E5E5E5E4E4E4E5E5E5E5E5E5E6E6E6E9E9E9E9E9E9E8E8E8E3E3E4E3E3E3E6E6E7E7E7E7E7E6E6E8E8E8E6E6E6E6E6E6E3E3E3E5E6E7E5E5E5E2E3E2E3E3E3E3E2E2E5E4E5E6E7E7E7E7E7E3E3E3E3E3E3E4E4E4E4E4E4E3E3E3E2E1E1E5E5E6E3E3E3E0E0DFE2E2E3E1E1E1E2E1E1E1E0E0E6E5E5ECECEBE9E9E9E8E8E8ECECECEDEDEDEDEDEDEBEBEBEBEBEAEDEDEDE8E8E8EAE9EAECECEDECECEBEAEAEAECECECEAEAEAEBEBEBECECECEDEDEDECECECEDEDEDEBEBEBEDEDEDEDEDEDEAE9E9EAEAEAE8E8E8E9E9E9EAEAE9EAEAEAEAEAEAEBEBEBEBEAEAE9E9E9ECEBEBEAEAE9EBEBEBECECEDECEBEBEAEAEAEAE9E9E9E9E9E9E8E8EAEAE9EAEAEAE9E9E9EAEAEAE8E8E9E7E7E7EBEBEAEAEAEAE8E7E7E6E5E5E8E8E8EAEAEAE9E9E9E7E7E7EAEAEAE9E8E8EAEAEAE9E9E8E6E6E6E8E8E8E8E8E8E8E7E8E8E8E8EAE9EAE9E9E9E7E7E9E8E8E8E7E6E7E7E7E7E8E8E8EBEAEBE8E8E8E8E7E7E9E9E8E7E7E7E7E7E6E8E8E7E6E6E5E6E7E6E6E7E6E7E8E7E5E6E6E6E7E6E6E6E6E7E7E7E7E8E6E6E9E7E5E7E5E5E6E6E8E8E8E8EAE9E8E8E7E7E7E8E7E7E7E8E8E8E9E8E8E5E5E4E4E3E2E4E4E4E6E7E6E8E8E8E7E8E8E6E6E6E6E4E4E8E7E6E7E7E6E7E6E5E6E6E6E7E7E7E6E6E6E7E8E8E8E8E8E7E8E7E5E6E6E5E5E5E6E6E6E6E6E5E6E6E6E6E6E6E5E5E5E2E3E2E6E6E6E8E8E8E6E5E5E5E5E5E7E7E6E7E7E7E8E9E9E8E8E8E8E8E8E4E4E4E6E6E6E7E7E7E6E6E6E2E2E3E6E6E7E5E5E4E7E7E7E6E4E5E7E7E7E6E6E6E5E5E5E8E8E9E9E9E9E6E6E5E7E7E6E5E6E6E5E5E6E5E5E5E6E6E6E7E6E7E7E7E7E6E6E6E1E1E1E2E3E2E3E3E2E2E2E2E1E2E1E2E2E2E5E5E6E3E3E3E4E4E4E4E4E4E2E2E1E2E2E1E2E2E2E1E1E1E3E2E3E4E4E4E0E0DFE1E1E1E3E3E3E4E4E4E2E1E2E1E0E0E2E1E0E2E2E2ECECECE9E8E8E9E9E9EDEDEDEDEDEDEBECECE9E9E9ECECEBEDEDEDEAEAEAEAE9EAE9E9EAEBEBEBECECEBECECEBEFEEEFEBEAEAECECECEBEBEBECECECEFEFEFEBEBEBEAEBEBECECEBEAEAE9E8E8E8E9E9E9EBEBEAECECEDEAEAE9EBEBEBEEEEEFE9E8E9E7E7E8EAEAEAE9E9E8EAEAEAECEDECE9E9E9ECEBEBEBEBEBECECECEAEAEAE9E9E9EAEAEAE8E8E8E9E9E9E8E8E8E8E8E7E8E8E8E9E9E9E9E9E9E9E8E8E9E9E9E9E9E9E7E7E7E8E8E8E9E9E9E5E5E4E7E8E7E8E8E8E7E7E7E7E7E7E6E6E6E7E8E8EBEBEAE8E8E8EAEAEAE9E9E9E5E4E4E7E7E6E8E8E8E7E7E7E6E7E6E7E7E8E9E8E7E7E7E6E8E8E9E8E8E9E6E6E6E7E7E7E7E8E8E6E6E6EAEAEAE6E8E8E5E5E5E8E8E8E6E8E7E7E7E8E5E7E6E4E5E4E7E6E6E4E4E4E6E7E7EAEAEAE6E4E5E7E7E7E7E7E6E9E8E8E6E5E6E6E6E5E5E4E4E6E6E6E4E5E5E6E6E6E7E7E7E3E3E3E6E6E5E7E7E7E8E8E8E8E9E8E7E8E8E4E4E4E3E3E5E7E5E6E8E8E7E5E4E5E8E8E7E5E5E3E4E5E4E7E8E7E4E4E3E4E3E4E3E3E3E4E5E5E8E7E7E5E5E5E4E4E4E5E5E5E4E4E4E5E5E5E7E7E7E9E9E9E5E5E6E6E6E6E6E6E6E7E7E7E8E7E8E3E3E3E4E4E5E6E6E6E7E8E8E9E8E9E5E4E5E5E5E5E8E8E8E5E6E6E7E6E7E6E6E5E6E6E7E7E7E7E4E4E4E9E9E9E5E5E5E8E7E9E7E7E6E2E1E0E5E5E4E4E4E4E5E5E6E4E3E3E2E2E2E2E2E3E4E4E6E3E2E3E2E2E2E2E2E2E3E3E3E2E2E2E3E2E3E4E4E4E4E4E3E3E3E2E4E4E4E6E6E6E4E5E5E3E3E3E1E1E1E2E2E3E4E4E3E9E9E9ECECECEAEAE9EBEAEBECEDECE9EAE9EBEAEAEBEBECEBEBEAEBEBEAECECEBECECEBECECECEDEDEDEBEBEBEBEAEAEBEAEAECEDECECEBECEBEBECEDEDEDEBECEBEAEBEAE8E9E8EAEAE9E9E9E9E8E8E8EAEAEAEBEBECEAEAEAEBEBEBEDEDEDE8E8E8E9E8E9EBEAEAE8E8E8EBEBEBEAEBEBEAEBEAEAEAEAECECECEAEAEAEAEAEAE9E9E9EBEBEBE9E9E9EBEBEBE7E6E6E8E7E8E6E6E6E8E8E8E7E7E8E8E8E8E7E7E7EAEAEAEAEAEAEAEAEAEBEBEBE7E7E6E6E6E5E8E8E8EAEAE9E8E8E9E7E7E7E8E8E8E8E8E8E7E7E7E7E6E7E9E9E9E7E7E6E7E7E6E9E9E9E7E8E8E6E7E6EAEAEAE8E7E7E6E6E6E6E6E7E9E9EAE7E7E8E6E6E5E5E5E5E7E7E6E8E7E7E8E9E8E9E9E9E8E7E6E9E9EAE9E9E9E9EAE8E7E7E6E6E6E6E5E5E6E2E4E4E9E9E9E7E8E8E8E8E8E9E8E8E8E8E7E8E8E7E6E6E7E2E3E3E5E5E6E8E7E7E4E4E4E6E5E5E7E7E6E5E5E3E9E9E8E6E6E7E8E8E9E9E9E8E8E8E7E5E6E5E4E4E3E7E6E6E8E7E7E6E7E6E7E7E7E9E9E9E7E8E8E7E7E6E6E5E6E5E5E5E7E7E8E6E6E6E8E8E8E5E5E5E1E1E2E3E3E4E4E4E4E6E6E6E7E7E7E7E7E7E5E5E6E5E5E6E7E7E7E6E6E7E4E4E5E4E4E4E4E5E4E7E7E7E5E5E4E2E2E2E5E5E5E5E5E5E4E3E4E4E3E3E4E5E5E7E7E8E4E4E4E5E4E5E5E5E4E6E7E7E8E7E8E5E5E5E6E6E5E6E6E5E3E2E2E4E4E4E3E5E4E4E3E4E2E1E3E4E4E5E5E5E5E4E4E4E2E2E2E4E4E3E1E0E1E0E0E1E4E3E3E6E5E5E5E4E3E3E3E3E3E3E3E4E5E5E1E2E2E3E3E3E3E3E3E1E1E1EAEAEAEAEAEAE9E9EAEAEAEAE9EAEAEDECECECEBEBEAEAEBEBEAE9E9E9E8EDEDECEEEEEDECECECE9E9E9E9E9E9EBEBEBECECECECECECEEEEEEECECEDEBEBEBE9E9E9EAEAE9EAEAE9E8E8E8EBEBEAEBEAEBEBEBEBEAE9E9ECECECEDEDEDECECECEDEDEDECECEDEBEBECECECECE9E8E9EBEAEBECECEBE8E9E9EAEAE9EBEBEAEBEBEBECECECEBEBEBEAEAEAE8E8E8EAE9EAEAE9EAE8E8E8E8E8E8E7E7E7E9E9E9E7E7E7E8E8E8E9E9E9E8E8E8E9E9E9E8E8E6E7E6E7E6E5E6E8E8E8E9EAEAE7E7E7E7E6E6E9E9E8E7E7E7E8E8E8E4E4E4E7E6E7E5E5E6E6E6E6E7E8E7E8E8E9E6E5E4E6E5E5EAE9E8E9EAE9EAE9E9EAEAE8E6E7E5E0E3E2DAE1DFD9E1E0D2DDDBCBDAD7C9D8D6C8D8D6C9D8D7D0DAD9DCE1E0E5E6E6E7E7E7E7E7E6E8E7E8E6E7E7E6E6E5E7E6E6E5E5E5E3E1E1E6E5E3E4E5E4E4E5E4E4E5E4E7E7E6E6E6E4E6E5E5E8E8E7E8E7E7E7E7E7E7E7E7E6E6E5E4E3E4E7E7E5E8E9E9E8E8E8E4E4E3E8E7E8E6E6E6E4E4E4E5E5E5E6E5E6E4E4E4E5E6E5E5E5E5E4E5E5E7E6E7E9E8E9E6E6E6E7E7E8E5E5E5E4E4E4E6E6E6E6E6E7E5E5E5E6E6E7E7E7E7E5E5E6E8E8E8E4E4E5E2E3E2E7E8E7E6E5E4E3E3E3E0E0E0E3E3E3E6E6E6E2E2E2E6E6E6E6E6E7E8E8E8E6E4E5E3E3E2E5E5E5E8E8E7E5E5E4E6E5E4E3E2E2E6E6E7E5E5E6E6E7E6E2E1E3E5E5E5E4E5E5E6E5E6E0E0E1E3E3E3E5E5E5DEDEDEE0E0E1E2E2E2E4E4E3E3E3E2E6E6E6E2E1E1E4E3E4E3E3E3E1E1E1DFDFE0DEDDDEE9E9E9EBEAEAEAEAEAEBEBEBE9E9E9EAEAEAECEBEBEAEAEAEAEAE8EAEAEAEDECECEEEDEDECECECE8E8E8ECEBEBEDEDEDEDEDEDEDEDEDEDEDEDECECECECECECECECECE9E9E9E9E9E9EAEAE9E8E7E7EDEBEDEEEBECECEAEBEAEAEAECECECEDEDEDECECEDE9E9E8E9E8E9ECEBEBEBEBEBE8E8E8E8E8E6EAEAEAEBEBEBEDEDEBEEEEEEE9E9E9E9E9E9E8E8E8E7E7E7E8E8E8E9EAE9EAEAEAE7E7E7E8E8E8E9E9E9EAEAEAE9E9E9E7E7E7E9E9E9E9E9E9E7E7E7E7E7E7E8E8E8E8E8E8E7E6E6E8E8E7E9E8E7E8E8E7E7E7E6E8E9E8E6E6E6E8E7E7E7E6E7E7E6E6E9E8E6E7E7E6E1E6E3D7E1DECADAD6B7CECCA3C4C28FB8B678ACAC68A5A55C9FA0549D9C4C9896449393429091438F8F438D8D4D8E8D70A19E97B5B4BFCDCDDBDFDDE7E6E4E8E8E7E6E5E5E2E2E2E7E6E5DAD2D1C1A9AACEB0B3D6C2C1DBCFCEE3DCDAE3E1DFE6E6E3E6E7E4E6E7E6E8E8E8E8E8E7E4E4E4E6E5E7E9E8E7E7E8E7E4E5E3E5E5E3E8E7E7E6E6E6E6E6E6E8E9E9E6E6E6E3E3E3E6E6E6E5E5E6E5E4E5E7E6E7E7E6E6E3E3E3E6E6E7E3E3E3E2E2E2E4E4E4E9E9E9E7E7E7E7E7E7E7E7E7E3E3E3E4E4E4E6E6E6E4E5E4E7E7E6E9E8E8E5E5E5E1E1E1E6E5E6E6E5E6E3E3E3E6E6E5E5E5E5E8E8E8E2E2E1E1E1DFE5E6E5E4E4E4E4E4E4E4E4E4E5E6E5E5E5E5E6E6E5E6E6E5E4E4E3E2E2E2E5E5E5EAE9EAE6E5E5E2E2E2E5E4E5E1E1DFDFDFDFE3E2E1E4E4E4E2E2E3E4E4E4E4E4E4E3E3E3E2E1E1E1E1E1E1E1E1E0E0E0EBEBEBECECEBEBEBEBEAEAEAECECECEAEAEAEBECEBEBEBEAE8E8E8E9E9EAEAEAEAEDEDEEEBEBEAEBEBEBEAEAEAEBEBEBECECECEBEBEBECECECECECECEBEAEAEBEBEBE8E8E8EBEBEBE9E9E8EAEAE9ECECECEDECEDECECEDEAEAEAEAEAEAECECECECEBEBECEAEBEBEBEAEBECEBEBEBEAE9EAE9E8E9E8EAEAE9EBEBEAEDECECEDEDEDE9E9E9E5E5E6E7E7E7EAEAEAEAEAEAEBEAEBE9E9E8EAEAEAE9EAE9EAE9EAE9E9E9E7E7E7E6E6E6E9E9E9E9E9E9E9E9E8E9EAE9E9E9E9E8E8E8E7E8E8E9E8E8EAEAEBE6E5E6E7E7E6E8E7E6E9E9E7E8EAE9DFE4E3CDDAD9B1CBCA8FB7B76FA5A75296983A8D8E2C8A8B268B8C208C8B1F92921F9897209E9B24A2A027A4A227A2A32AA3A22CA3A12CA2A02B9C9A2E9692388E884E8E8B749C99A9BEB9CED5D2E6E6E5E7E6E5E8E7E6ECE7E6DBBBC0B56F7BB15562BC6773BC7A82BE8C91CAA7A8D6C2C1DDD6D3E0DEDBE5E5E3E6E6E6E5E7E6E7E7E7E4E5E5E5E5E5E7E6E5E6E7E6E6E6E6E6E6E6E8E8E8E6E5E6E6E5E5E5E6E5E7E7E6E7E6E5E6E5E5E5E4E4E5E5E5E5E5E5E6E5E5E5E5E5E5E5E5E3E3E3E3E3E3E5E5E5E5E5E5E2E2E2E4E4E4E3E3E2E5E5E4E7E7E6E9E8E8E4E4E4E6E6E6E4E4E4E5E5E5E5E5E5E8E7E8E4E3E3E6E5E5E3E3E2E4E4E4E4E4E4E3E3E4E2E2E3E4E3E5E7E7E7E8E8E9E5E5E5E3E2E2E6E6E6E6E6E6E2E2E2E7E7E7E5E5E4E4E4E4E6E5E5E2E1E1E1E1E1E3E2E2E3E2E3E5E4E5E5E5E5E3E3E3E3E3E3E3E3E2E2E2E2E1E1E1E5E5E5ECECEBECECECEBEBEBEAEAEAECECEBECECECEAEAEBEDECEDEAE9EBEBEAEAECECECECECECEAEAEAECECECE9E9E9EAEAEAECECECEBEBEBE9E9E9E9E9E9EBEBEBEAEAEAEBEBEBE9E9E9EAEAEBEAEAEAEDEDEDEAE9E9EBEBEBEDECECECEBECE8E8E8EBEBE9ECECECECECECEBEBE9EBEBEBEBEBEAEAEAEAEAEAEAE9E9E9ECECECEBEBEBEAEAEAE8E8E8E6E6E6EAEAEAEBEBEBE8E8E8E7E7E7E8E9E9EAEAEAE9E9E9E6E6E7E7E7E7E6E7E6E8E8E8E8E7E8E6E5E5E7E7E7E8E8E8E6E6E5E6E7E8E8E8E8E8E7E8EAE7E8E6E8E7D1DDDCB2CBCA8FB8B967A2A44591942D8C8E208C911D9295209C9D24A3A528AAA929ABAA2CAFAC31B3B230B5B131B8B12FB5B032B7B231B4B034B5B035B6B234B5B236B6B238B3B137ACA73EA29D41938C43868061918C98B2AECDD5D2E7E7E6EEEEEEFAF4F6FDE9EDDFA0ACCA5A6CCE4E61C9505FBC4F5BB35A63B77278BF8E90C7A4A5D2BEBDDED6D4E3E3E1E5E5E5E5E5E5E3E3E2E8E7E7E4E2E3E5E4E6E4E4E4E7E6E6E5E5E4E3E3E2E5E4E4E6E5E5E5E5E5E5E4E4E5E5E5E5E4E5E6E6E4E4E4E4E6E6E6E4E4E4E5E5E5E5E5E6E3E3E3E6E6E6E6E6E6E4E4E4E5E5E5E6E6E6E8E8E8E3E4E3E1E1E1DFE0E0E6E7E6E6E6E6E9E8E8E4E4E5E6E5E5E6E5E5E5E5E4E3E4E4E4E4E5E1E1E1E4E3E4E5E5E6E1E0E1E4E3E3E4E4E4E3E2E3E4E4E5E5E5E5E3E4E3E3E4E4E7E6E6E3E3E2E4E4E4E4E4E3E3E3E2E3E3E2E5E5E4E6E6E6E3E3E4E0DFE0E4E4E4E4E2E3E1E1E1E5E5E5EBEBEBEBEBEBEDEDEDEEEEEEECECECEBEBEBEBEBEBE8E8E8EEEEEDECECECEBEBEBECECECE9E9E9ECECECE9E9E9EAEAEAECECECECECECECECECEAEAEAEAEAEAECECEBEAEAEAEBEBEAEBEBEBEDEDEEEBEBEBEAEAEAEBEBEBEDEDEDECEBECE9EAEAE7E7E7E9E9E9EBEBEBECECEBECECEDE9E9E9E9EAEAE9E8E9EAEAEAEAEAEAEAEAEBE9E9E9EAEAEAE8E8E8E6E6E6E9EAE9E9EAE9E9E9E8EAEAEBE8E8E9EAE9EAE8E6E7E8E8E8E9E9EAE9E7E8E8E7E7E8E8E8E9E9EAE8E7E8E7E6E5E9E9E8E6E8E6D1DCDAABC8C878AAAC489496298A8C1F8C8F1D959A209FA326A7AB2CAFB32DB3B52DB4B42EB6B62FB8B62EB8B62CB6B42DB7B72EB7B72EB6B52EB7B430B8B432B9B531B8B331B8B531B7B433B8B534B6B333B4B137B2AF43B0AB4AA89F489990448C83659790A9C0BCDFE3E1ECECECF3F3F3FEFBFBF3CDD2DE7B8AE86476EC6877E16271D35A67C55460B9535CB25B61B47479C19899CEB9B7D9D2D0E0DFDCE4E5E2E4E4E3E6E5E6E6E5E6E2E2E2E5E6E6E6E6E7E5E5E5E9E8E8E7E7E7E6E6E7E6E6E8E4E3E4E3E3E3E7E7E8E5E5E5E6E6E6E7E7E7E6E6E6E4E4E4E6E6E6E4E4E4E9E9E9E9E9E9E5E5E5E8E7E8E7E8E6E5E5E6E5E5E5E7E7E8E3E3E3E2E2E2E3E4E4E4E3E3E5E4E4E4E4E4E5E5E5E7E7E8E4E4E4EAE8E9E6E6E8E3E3E3E3E3E2E6E6E6E7E7E6E2E2E2E2E2E2E4E4E5E3E3E4E7E6E7E1E0E2E5E5E5E4E4E3E4E4E4E2E2E2E2E1E2E3E2E3E4E4E4E4E3E3E1E1E1E3E3E3DBDBDCDBDADBECECEBEBEBEBECECECECECECEDEDEDEBEBECECECECECECECEBEBECECEDECEDEDEDECECECEBEBEBEAEAEAEAEAEAEBECEBECECECEAEAEAEBEBEBECECECE9E9E9E8E8E7E8E8E8EAEAE9ECECECECECECEAEAEAEAE9EAECECECEBEBEBECECECEDECEDE9E9EAEAEAE9ECECECEEEEEFEBEBECEAEAE9EAEAEBEAEAEBEAE9EAEAEAEAE9E9E9E7E7E7EAEAEAE9E9E9E9E9E8E7E8E7E7E8E7E8E7E7E7E7E7E8E8E8E9E8E8E8E6E7E8E8E6E9EAE8E9E9E8E9EAE9E9E9E9EAE9E9E9EAE9DDE5E5B4CECF7EB0B14C9698288D901A91951E9EA224A9AD2AB1B529B3B62AB5B629B4B52DB8BA2AB5B72BB6B72CB6B52CB8B72CB7B82CB6B72CB7B62BB5B52CB6B52EB8B62DB7B42EB4B330B7B52FB6B42FB5B430B6B333B7B42FB4B130B3B033B4B03EB5AD55B7AB5BAFA14CA0914990867AA49DC4D0CDE7E7E5EBEBE9F7F7F5F9E4E6E1939DEA707DF47482F0717FEB6D7BE46773DD626DCE5B64BB5259AF565DB06D71BA8F8FCEB9B7DCD4D1E3E1E0E3E3E3E5E4E5E6E6E7E5E5E5E5E5E5E7E6E7E4E4E4E4E4E4E7E7E8E6E5E6E4E4E5E2E2E2E5E5E5E7E7E7E5E5E5E4E4E4E4E4E4E6E6E6E2E2E2E7E7E7E6E6E6E6E6E6E7E8E7E7E8E8E8E7E9E4E4E4E6E7E7E3E3E3DEDEDEE5E5E4E5E4E5E5E5E4E3E3E3E6E5E6E4E4E4E4E3E4E7E6E7E3E2E2E1E1E0E4E4E3E2E2E2E3E2E2E4E4E4E1E2E1E5E5E5E4E4E4E7E6E7E4E4E4E1E1E1E4E4E6E4E4E4E1E1E1DFDFE0E3E3E3E4E3E3E4E4E4E3E3E4E3E4E3DCDCDCDAD9D9ECECECEAEAEAEBEBEBECECEBEBEBEBEBEBEBEBEBEBECEBECEBEAEBEBEBEBEBEBEBEEEEEEECECECEBEBEBEAEAEAECECECEBEBEBE9E9E9ECECEDEDEDEDEAEAEAE8E8E8EDEDECEBEBEBECECEDEDEDEEECECECEBEBEBE9E9E9E9E9E9EBEBEBECEBECECECECECECEBEAEAE9ECECECE9E9E9EAEBEBEAEAEAEDEDEDEAE9E9EBEBEBEBEBEAE7E7E7E9E9E9E9E9E9E9E8E9E8E7E8E7E7E7E8E7E7E6E5E6E8E7E7E9E9E8E7E7E8E7E7E7E5E5E3E8E8E7E9E8E8E7EAEACDDCDD95BCBE569A9E2B8A901A8E931EA0A325ACAF29B2B428B4B629B4B728B5B626B5B626B5B628B6B629B6B729B6B82BB8B72DB6B52CB6B72DB6B82DB6B72FB8B82DB7B72EB7B730B7B732B8B830B6B531B6B630B5B430B4B430B6B431B6B431B7B432B8B333B8B433B8B33CB7B158BBB165B8A858AD9C499A8C5A928AA1B8B4D8DDDAEDECEBF7F7F6FDF3F3E5A6AAE7757EF77A85F37581EF717DEE717CEC707AE76A75DD606BCC555FB94F58A95459AE7576C4A6A5D7CCCAE1DEDDE1E1E1E5E5E5E6E6E6E6E5E6E6E6E6E6E6E6E7E7E6E4E4E5E6E6E7E5E5E5E5E5E5E6E6E6E4E4E4E5E5E5E3E3E3E5E5E5E6E6E6E4E4E4E4E4E4E3E3E4E6E6E7E6E5E5E7E6E6E4E4E4E5E5E5E7E6E6E5E5E5E4E3E4E6E7E6E5E5E5E6E6E7E6E6E6E3E3E2E5E5E5E6E6E6E4E3E3E2E2E1E3E3E2E4E4E3E0DFE0E5E5E5E6E6E6E5E5E6E7E7E7E6E6E6E4E3E4E2E2E2E3E3E3E5E5E5E2E2E2E2E1E1E2E1E2E3E2E2E2E2E2E3E4E3E0E0E0E1E2E1E6E6E5EAEAE9EDEDECEDEDECEBEBEBEBEBEBEBEBECEDEDEDE9E9E8EAE9E9EBE9EAEAEAEAECECECE9E9E9E9E9E9EAEAEAE9E9E9EAEAE9E9E9E8EBEBEBEAEAEAEBEBEBEBEAEAEAEAEAEDEDEDECECECECECECEAEAEAECECECE9E9E9EAEAEAEBEAEBEBEBEBECECECEAEAEAE9EAE9EDEDEDEAEAEBE9E9E9E7E7E7EAE9EAE9E9E9EAEAEBEBEBEBE9E9E9E8E8E7E7E6E6E9E8E9E9E9E7E8E7E8E9E9E8E7E8E7EAEAEAE8E8E8E6E6E7E7E7E7E9E8E7E2E7E6C1D5D681B0B33E8F931B888E19969D22A7AC26B0B326B3B527B4B625B3B324B4B427B7B827B7B726B6B628B7B82AB7B829B5B62AB6B72AB5B62BB4B42EB6B72DB7B72CB5B62FBAB92EB8B92FB8B930B5B632B6B830B5B630B5B430B4B431B5B531B6B530B4B334B8B733B9B632B7B333B9B432B9B53BB7B15BBCAF68B8A65FB19F50A3944B8D8288A8A0D3D8D5EFEDEBF5F5F2FCF5F2E4ADB0E7767EF77882F27580F1737EF2737FF0707DEF6F7BEC6D79E66B77D7626BBF565BAB5555AA6D6CBC9997D5C7C5E2DFDEE1E1E1E5E5E4E8E8E7E6E7E6E6E6E6E3E4E4E4E4E5E7E7E8E5E5E5E3E3E3E7E6E6E6E6E6E5E5E5E5E5E5E6E6E6E4E4E4E4E4E4E5E5E5E3E3E4E3E3E3E2E2E2E6E6E7E7E7E7E6E6E6E6E6E6E6E6E6E1E1E1E4E4E4E8E8E8E4E4E4E5E6E6E7E8E8E4E4E5E4E4E4E5E5E5E4E5E4E6E6E5E6E6E6E6E6E6E3E3E3E3E2E2E1E1E1E5E5E5E5E5E6E3E3E3E2E2E2E5E4E5E3E2E2E3E3E2E0E0E0E4E3E3E2E2E2E0E0E0E2E2E2E3E3E2E3E3E2EDEDECEBEBEAEAEAEAECECECEEEEEEEEEEEEECECECEAEAEAEAEAEAEAEAEAEBEBEBECECEBEAEAEAE9E8E9E9E9E9E9E9E9EBEBEBE8E8E8EBEBEBECECECEAE9E9E9E8E8EBEBEBEBEBEBE9E9E9EAEAEAEAEAEAE8E8E8E8E8E7EBEBEBECECEBE9E9E8E9E8E8EAEBEAEAEBEBEBEBEBE9E9E9E8E9E8E6E6E6E8E7E9E8E8E8E9E8E9EAEAE9E5E5E4E4E4E4E9E8E8E7E7E7E7E7E7E7E7E7E7E5E6E8E8E8E6E8E6E8E9E8ECEAEAE4E9E8BCD3D470A8AB2F888D17898D1B9DA124ADB128B3B625B3B425B6B626B6B724B5B524B6B626B7B726B6B727B7B72ABAB928B6B828B3B52DB8B92AB7B62CB8B92DB7B82CB6B72DB7B72EB7B82FB8B72DB6B631B9B92EB4B530B7B72EB5B52FB5B52EB3B330B6B531B7B534B9B834BBB931B7B431B8B432B8B430B7B430B6B338B2AB5DBCAE6BBCA863B6A257AA994B90837FA39CD1D7D4EAE9E7F2F2F0FDF7F6E6A8AEE76F79F57480F57682F1717DF37380F37380F37480EE737FEC7680E6757BDB7074C76567AE5C5BAA6C6ABF9D9AD7CBC9E2E0DEE1E2E2E6E6E5E7E7E6E5E5E4E4E5E3E7E6E7E5E6E5E3E4E4E3E3E2E3E2E3E5E5E6E5E6E6E1E2E1E2E2E2E3E3E3E2E3E3E5E6E6E4E4E4E4E3E3E6E6E6E7E7E7E3E3E4E5E5E5E4E4E5E2E1E2E5E4E5E5E5E4E5E5E5E5E5E6E5E5E5E3E3E3E3E3E3E5E5E5E3E3E3E0E0E0DEDEDFE4E3E3E2E3E3E3E3E2E1E1E0E2E3E3E8E8E8E4E4E4E3E3E3E3E2E3E3E3E3E4E4E4E3E2E3E4E3E3E3E3E3E3E3E3E1E2E1E1E0E0DEDEDDEEEEEDEBEBEBEBEBEBEEEEEEECECEBEDEDEDEBEBECECECECEDEDEDEAEAEAECECECEDEDEDE7E8E8E8E8E8EBEBEBECECECECECECEBEAEAEAEAEAEAEAEAEBEAE9E8E9E9EBEBEBEAEAEAECECECECECECECECECEAEAEAE9E9E9E9EAE9EBEBEBE9EAE9EAEAEAEBECEBE9E9E9E9E9E9E8E8E8E9E9E8E8E8E8E8E8E9EBEBEBEAEAEAE8E9E9E7E8E8E8E8E7E7E7E6E6E6E6E6E7E7E4E5E4E4E4E3E6E6E6E7E7E6E6EBEBC1D8D972AAAC2A898C148D9119A0A321ADB023B0B323B2B323B2B326B7B725B7B724B6B525B8B726B8B724B5B525B5B528BAB928B9BA28B7B829B6B72AB5B72BB7B82AB6B82CB8B92EB8B82CB5B52DB6B72FB6B730B8B82FB7B72EB6B62EB7B631B8B833B9BA30B6B730B7B730B6B633B8B832B8B630B6B531B7B530B6B432B9B631B9B630B7B33DB5AD65C2B06DBFA969BAA65FAF9E4F9586779E95CCD4D0E8E8E6F1F0EDFEF3F4E49BA4EB6B79F87583F37480F27480F37580F37781EF7680EF7880F17D83EB7C81E67D7FE07B7ACC6E6BAF5F5CA8716BBDA09BD5CDC9E0E0DEE4E4E4E3E3E2E3E3E3E5E4E4E5E5E4E3E3E2E4E3E3E3E2E3E5E5E5E5E6E6E3E3E3E3E3E2E5E5E4E3E3E3E5E5E5E4E4E3E3E3E3E6E6E6E2E2E2E4E4E4E1E1E1E2E2E2E5E5E5E4E4E4E1E1E1E5E3E4E4E4E3E5E5E4E7E7E6E4E5E4E2E3E3E2E1E1E1E2E1E1E1E1E5E5E4E3E4E2E4E3E4E5E5E4E5E5E3E9E8E8E4E4E4E3E3E3E6E5E6E1E1E1E3E3E3E0E0DFE1E1E0E3E3E3E3E3E4DDDDDDE3E3E2E4E4E4ECEDECEBEBEBECECECEDEDEDEBEBEBEDEDEDEBEBEBEAEAEAEAEAEAEDEDEDEEEDEEEBEBEBE9E8E8EAEAEAEBEBEBEFEFEFECECEBE9E9E7E8E8E7E8E8E7EBEBEAECECEBECECECEBEBEBEEEEEEEFEFEFEEEEEEEAEBEBEAECEBEAECEBEAEAEAE8EAE9ECEDEDEBEBECEBEBEBE9E9E9ECECECECECEBEBEAEAE8E8E9E7E8E7EAE9E9E9E8E9E6E7E7EAE9E9E7E7E7E6E6E7E7E8E7E6E8E7E7E7E6EAECECCFE1E277ADB02D8C8F158E941CA3A820ADB020B0B220B1B221B2B323B3B425B5B623B4B425B6B625B7B726B8B827B7B728B8B827B8B826B6B728B7B826B5B629B5B62CB7B92BB6B72BB4B52DB6B82CB6B52AB3B22CB6B72EB7B82FB7B72EB6B730B7B82FB7B831B9B930B7B830B7B731B7B830B7B731B7B730B8B732B7B731B8B52FB6B430B8B631B8B731B8B631B7B248B8AD6CC3AE6EBEA86CBAA562B19E4F9786739B93CAD4CFE5E5E3F0EFEDFDEAECE38F9BEE6E7DF67784F47682F37881F17881F17881F27981F27B82F17F84EE8083EB807FE6807CDD7C79C66E68AB6258A47369BEA59ED5CFCCE0E0DEE4E5E5E4E4E3E1E2E1E6E5E6E4E4E3E3E3E3E3E4E4E5E5E5E6E6E6E3E3E2E4E4E4E7E6E7E6E6E6E5E5E5E6E6E6E3E3E3E2E2E3E6E6E6E2E2E2E1E1E0E0E1E0DEDFDFE2E2E1E2E2E2E3E3E2E4E4E3E5E5E5E8E9E8E3E4E3E4E4E3E2E3E2E1E0E0E3E3E2E5E6E4E4E4E4E5E5E5E4E4E5E7E6E7E3E3E3E3E3E3E4E3E3E4E4E4E0E1E1E2E2E2E0E0E0E3E3E3E0E0E1DEDEDEE1E1E2E4E4E5ECECECEBEBE9EAEAEAE9E9E9ECECECECECECEBEBEBEBEBEBEAEAEAEAEAEAEEEEEEEBEAEBE7E6E6EBEAEAEEEDEDECECECEAEAEAEBEAE9E9EAE9E9E9E9ECEBEBECECEBEDEDEDEBEBEBEBEBEBEAEAEAEBEBEBEBECECE9E9E9E9E9E9E7E7E7E9E9E8EAEAEAE8E7E8EBEAEBEBEBEBEBEBEBECEBEBEAEAEBE6E6E6E9E9E8E9E8E8EAEAEBE7E8E8E9E9E9E9E9E9E8E8E8E6E5E4EAECEADDE7E799C3C43C9196148D931CA6A921B0B420B1B620B2B520B4B620B2B322B2B423B4B521B1B223B4B424B6B525B6B523B5B424B4B527B6B728B7B828B6B827B4B629B5B52AB7B72CB7B92DB6B82DB7B829B3B42DB5B72CB6B62EB8B82EB7B730B7B830B8B831B8B92FB8B92FB9BA2EB6B631B9B72FB9B731B9B72FB7B531B8B630B7B730B7B631B8B62DB5B42FB8B72FB7B430BBB731B5AF55BEAE71C2AD6FBDA76CBBA663B3A14C9286759D94CCD4D0E7E6E5F4F1F1F9E2E6E0838FF1747FF87B85F57A84F17882F17981F37B84F27C83EF7C80EF8080F08381EE8481E8847EE1827AD97F74C17163A56455A47A6CC1B0A6D8D5D0DFE0DEE5E5E4E6E5E4E5E5E5E5E6E5E5E4E4E6E5E5E6E6E6E5E4E4E6E6E6E3E2E3E5E5E4E4E4E3E5E5E5E7E7E7E7E7E7E1E1E1E5E5E5E5E5E5DFDFDFDFDFDFE5E5E5E5E5E5E5E5E6E6E6E6E3E3E3E6E7E7E3E3E3E2E2E2E1E2E1E3E3E2E4E4E4E2E1E3E1E0E1E3E3E3E7E7E8E7E7E7E2E1E1E2E2E2E4E4E4E4E4E4E2E2E2E3E2E2E2E1E2E2E2E2E1E1E0DFDFDFE1E2E2E2E2E2EBEBEBEBEBEAECECECEEEEEEEEEEEDEBEBEBEAEAEAEEEEEEEEEEEEEAEAEAEBEBEBEAEBEAE7E7E7EBEAEAEDEDEDEAEAEAEBEBEAEAEAE9EBEBEBECECECEBEBEBEDECEDEEEEEEECECECECECECECECEDECEDEDE9EAEAEAE9E9E9E9EAEAEAE9E9E9E8EAEBEBE9E9E9EAEAEAEBEBEBE9E9E9E8E8E8E8E8E8E8E8E8EAE9E9ECEBECEAEAEAE8E9E9E7E7E7E6E6E6EAEAEAE7ECEBB8D4D5589FA41B8D92189FA41EADB11DB0B320B6B71FB4B61EB3B71EB2B421B3B522B3B522B3B324B4B423B4B426B7B723B5B522B2B226B7B824B4B525B4B526B5B628B5B729B5B728B5B52AB7B72AB5B72CB7B92DB6B82BB3B62DB7B82EB5B72DB5B62FB7B72EB6B72EB6B62EB7B82FB8B92FB7B72FB9B72EB8B730BAB92CB5B42EB4B431B8B72EB6B630B7B630B8B72FB9B72DB7B42CB8B62FBBB938B5AE65C1B070C0A971C1AA6BBBA761B2A0498F827FA29BD5D9D6E7E6E6F7F4F4F3D1D4E27D85F67A84F47A85F17A83EF7B83F37F85F17D81F28084F28282F08381EF8481EE8581EA857CE7877EDF8678D27F6DB96D5AA26754AE8E81CAC1BADBDAD9E6E6E5E4E4E4E5E5E5E5E4E5E8E8E8E8E8E9E4E4E4E3E3E1E3E3E2E7E7E7E6E6E6E1E1E2E4E4E5E5E5E5E4E4E4E2E4E3E1E1E1E5E5E5E3E3E2E5E5E5E6E5E7E5E5E5E3E3E3E2E3E4E3E4E4E6E6E6E2E2E2E3E3E3E6E6E6E3E2E3E4E4E4E3E3E3E4E4E4E6E6E6E3E3E3E3E3E3DFDFDFE3E3E3E4E4E4E4E4E4DCDCDCE2E2E2E5E5E4E4E4E3E4E4E4E2E2E3E4E4E4EBEBEBECECEBECECECECECECECEBECEDEDEDEEEEEDEDEDEDEDEDEDEDEDEDECEBEDE9E9EAE8E8E8ECECECEBEBEBEAE9EAE9E8E9E8E8E8EAEAEAEDECEDEBECECEBEBEBE9E9E8EAEBEAECECEBECECEBECEDEDEAEBEAEBEBEBEBEBECEAEAEAE9E9E9E8E8E8E9E9E9E7E7E7EAEAEAEAEAEAE9E9E7E7E7E7E8E8E9E8E8E8EAEAE9EBEBEAE8E8E7E7E8E7E8EBE9D3E2E37EB0B32C8D921799A01EADB31FB2B61EB2B61EB3B620B5B81EB3B61FB5B61FB2B322B3B423B3B721B3B424B5B523B4B623B4B525B6B623B3B425B4B525B5B626B6B726B5B627B5B628B6B72AB6B729B5B429B5B629B4B62BB4B72AB5B62DB8B830B8B832BABB36BCBE37BDBF37BBBE37BBBF38BBBF33B3B630ABAC31AFAE28AFAF2EB8B72FB6B72DB5B52EB5B52DB5B42DB8B72DB6B62DB6B62BB7B52BB8B62CB3B24DBAB071C3AD70BEA76FBEA869B9A45DAC9A4A8A7E93AEA8DDDFDDE6E6E4F9F6F4EBBDBFE67980F77E87F17C84F37E84F27F82F18081F28183F18081EF807FEF8380EF8681EA837AE9867BE8877AE48977DB8572CB7D66AC6B53A27663BEABA2D9D6D4E1E2E1E3E3E2E3E3E2E4E4E5E4E4E4E4E4E3E4E4E3E4E5E4E3E4E4E5E5E5E3E3E3E3E3E3E7E7E7E5E4E5E2E2E2E2E2E1E4E4E5E0E1E2E4E4E4E5E5E6E6E6E6E4E5E4E2E1E2E3E2E3E4E5E5E1E1E1E3E3E3E4E3E4E5E4E5E6E6E7E3E3E4E2E2E2E4E4E4E4E3E4E4E4E4E4E4E4E5E5E5E6E5E5E3E3E3E1E1E0DEDDDEDEDEDEE4E4E4E1E1E1E3E3E3E5E5E5EAEAEAECECECEDEDEDEDEDEDEBEBEBEDEDECEEEEEEE9E9EAE9E9E9EDEDEDECECECEBEBEAEAEAEAEBEBEAEAE9E9EBE9EAE9E9E9EBEBECEAEAEAEAEAEAEBEAEBEAE9E8E8E8E5EAEBE9E9E9E8E8E8E8EBEBECE9E9E9EAEAEAEBEBEBECECEDEBEBEBEBEBEBEBEBEBE7E7E7E9E9E8ECECEBE9E9E9E8E8E8EAEAEAE7E6E6E7E7E7E8E8E8E6E5E4E7EAEAB3D1D149959A13888F1AA5AC1EB1B71AB0B41EB4B71CB1B61FB6B91DB2B71DB2B71FB3B520B1B220B1B221B2B522B5B823B4B822B2B524B6B624B5B625B6B625B4B526B5B626B6B625B3B525B3B527B3B528B5B628B5B62AB6B82FB9BB33BBBD36BABD35B5B934ADB52EA2AC2C99A52991A1238A9B22889B1A798C347E8AA1D2D4B3E4E478C5C53EAFAD2AB0AF2BB6B82DB6B72AB4B42BB7B72BB6B62BB6B72BB7B62BB7B62BB7B634B4AE62BFAE6FBCA76FBDA86FBDA86FBCA65CA898518B81AABDB8E2E3E1EAE9E7FCF6F4E7A5A8EF7B81F47F85F17D83F27F82F28281F1817FF18281F08381EF817FEE837EEE887CED887BED8A7BEB8B7BE88C79DD8972D48770BD765EA36E57AF9485D3CBC7E2E1E0E6E6E5E4E4E4E4E4E4E3E3E3E4E5E4E3E3E2E5E5E4E4E5E5E1E1E0E1E1E1E8E8E8E4E4E3E4E3E2E8E8E7E3E3E3E2E3E3E5E5E5E5E5E5E4E4E4E2E2E3DFDFDFE3E4E4E1E2E2E4E3E4E3E4E3E4E4E4E9E9E8E5E4E4E0E0E0E2E2E2E1E1E1E5E5E5E3E3E3E5E3E4E6E6E6E7E6E8E0E0E0E0E0E0E2E2E2E2E2E3E1E1E1E2E2E2E2E2E2DEDEDFEBEBEBEDEDEDEEEEEEECECECEBEAEAEDEDEDEDEDECEAEBEAEAEAEAE9E9E9EAE9E9ECEBEBEAEAEAEAEAEAEAE9E7EAEAEAEDECEDEBEBEAE9E9E9EAEAEAECEBECEAEAEAEAEAE8EAEAEAEBEAE9E8E7E8E7E6E6EAEAEAE8E7E8EAEAE9E9EAEAEBEBEBEBEBEBE9E9E9EAEAEAE8E8E8E8E8E8E7E7E7EAE9E9EBEBEAE7E7E6E5E6E6E7E6E7DBE6E787B6BA26878D12959C1AAAB21BB1B619B0B51AB1B41CB3B71BB3B61CB3B61DB2B61EB3B81FB2B620B1B421B1B521B3B721B2B524B6B922B3B522B1B523B2B526B6B723B3B326B5B724B4B525B3B427B4B52AB6B72FB8BA32B4B930ACB32C9FA92893A12283941B7589136B8110657C0D5F780F5E7812617D0955703C6F84CEDFE4FCFCFAF9F9F7F8FFFECAECEC6BBFBF2BA6A928B2B429B3B52AB6B72BB8B929B5B52AB8B92BB7B92AB6B82AB3B448B7AF6FBEAC71BDA873BFAA73BDA96DB7A457A090619187C3CDC9E7E6E5F0F0F0F8E4E4E48B8EF47F84F17E82F38182F38382F0827FF28580F0837FF0847FEF867EEF897DEE887BEC897AE98977E88B78E7907AE3927ADC8E76CB846BAD755CA58270C5B6ADDEDBD8E3E4E3E8E7E7E0DFE0DFE1E1E2E1E1E6E6E5E3E3E3E1E2E1E4E4E4E5E4E5E5E4E5E4E4E4E5E4E4E3E3E3E6E5E5E0E1E0E3E4E3E5E4E4DEDEDEE1E1E1E2E2E2E1E1E1E5E5E4E4E4E4E3E3E3E4E4E4E2E2E2E0E0E0E4E4E4E3E3E3E1E1E1E5E4E5E2E1E2E5E4E6E8E7E7DFDEDEDCDBDCDDDDDCE2E1E2E2E1E1E5E5E5E1E1E0DDDEDDE9E9E9EAEAEBEDEDEDEBEAEAEAE9E9EAEAEAEAEBEAEBECECEBEBEBE9E9E8EBEAE9ECECEDEEEEEFEBEBEBE9E9E9EBEBEAEDEDEDEDEDEDEBEAEAEAEBEBEBEBEBECEBEAE9E9E8ECEBECEAEAEAE9E8E8EAEBECEAEAEBE8E7E8EAEBEAEBEBEBEAEAEAEAE9E8E9E9E9EBEBEBEAEAE9EBEBEAE8E8E8E7E6E6E9E9E8E6E7E6EAEAE8D0E1E15EA1A514878D15A1A819AEB419B0B517AFB519B1B61BB0B41BB0B31BB3B71CB4B71FB5B71DB3B720B4B721B3B623B5B922B6B823B4B821B2B523B4B523B3B624B4B725B5B724B4B624B2B529B5B72FB7B830B1B52DA1AD238F9D177A8A146E8112677D13667B18677E16657C186A82176A83146981186C820F5C73417184D9E8EEF4F4F2E7E8E5E9EBE9EEEFEDF5F5F5EEFDFBA0D8D93BA9A825ADAF29B7B928B5B72AB6B62AB7B829B5B729B6B82AB5B836B2B162BEAF6FBCA672BDA873BCA874BCA86CB5A252978A7EA29AD9DEDAE8E7E5F8F9F5EEC6C6E87F82F68383F17F7EF27F7FF38481F0837FEF837FF0867FEF897EEE887AEE8A7CEB8A7BEC8D7AEA8E7BE8917CEA967DE5967CDE947AD58F75BC7F63A5795FB8A494D6D1CCDEDEDEE5E5E4E4E4E3E5E5E5E4E4E3E4E4E4E3E3E3E7E7E6E3E3E4E5E3E6E5E5E5E5E6E7E7E6E7E5E5E5E3E3E3E3E3E2E9E9E9E6E6E5E2E2E2E2E2E2E1E1E1E7E7E7E7E6E7E2E2E2E4E4E4E2E2E2E0E0E0E4E5E4E1E2E2E4E4E4E2E2E2DFDFE0E4E3E3E2E1E2DEDDDEDCDCDCDFDFDEE1E1E1E2E1E1E4E4E4E3E3E2E2E3E2ECECECEDEDEDECECECE9E9EAEEECEEECECECEAEBEAECECEDEBEAEAEBEBEBEDEDEEEBEBECEFEEEFEAEBEBE9E8E9EBEAEAEDEDECECEBEBEAEAEAEBE9EAE7E7E7EAE9EAEAEAE9EBEBEAEBEBEAEBEBEBEBECECE8E7E8EBEAEBE9E9E9E7E7E7EAE9E9E8E7E7E9E9E9EAEAEAEAEAEAECECECEAEAE9E7E8E7E3E4E3EAEDECBBD8D940929811909715A6AD17ADB316AFB418B1B518B1B618B1B619B1B71AB2B61AB0B51CB2B51CB2B41DB3B51EB4B620B3B621B3B622B6B822B3B722B3B822B5B724B6B826B9BA23B5B621A9AB30AEB42BA1AD218C9B17788B146B8215688115677D196A801A6C81196E83196E83186F8319718616708516718511647A3B7180D8E7EAEEEDEDE6E6E7E7E7E6E6E6E6E9E9E9E5E5E5EEEEECF9FDFCC9EEEE51B2B325B0B02AB9BB27B5B628B5B629B8B828B8B72AB7B829B1B24DBAB06FBFAB72BDA974BEA975BEAA73B9A766AF9F518E83A6BCB7E3E3E1EBEBE9FBF4F2E69F9FEF7C7DF2807FF17F7EF1817FEE817EEE837EF0887EED887AF18F7FEC8C7CEC8E7EED907DEB927CEA947CE7927BE7947BE79A7EE3987DDD9679C7896AA77556AC907AD2C9C0DFDDDAE4E3E3E5E5E4E6E5E5E2E2E1E4E4E5E5E4E5E2E2E2E4E4E5E4E4E4E5E5E5E3E1E2E4E3E3E3E3E4E2E2E2E3E3E4E6E7E7E4E3E4E5E4E4E3E3E2E3E3E3E6E5E7E4E4E4E1E1E2E5E5E5E3E3E3E1E1E1E4E4E4DCDCDCE0E0E0E4E3E4E0DFDEDBDBDBDFDFE0E3E3E2E2E2E2E5E5E6E1E1E1E0E0E0E3E3E3DFDFDFECEBEDEBEBEBEBEBEBE9E9E9EBEAEBEDEDEDEBEAEBE9E9EAEBEBEAEEEDEDECECEBECEBECECECECEBECECECECECECECECEBECEBEAEBEAE9EAE9E9E9E9E7E7E7EAE9EAEBEBEBEBECECEBEBEBEBEBECEAEAEAE9E8EAEBEBECE8E7E7E8E8E7EAE9E9E9E8E8E6E7E6E9E9E8EBEBEAE9E9E9E8E9E8E5E5E3E9EEECA2C9CC2A8D931199A218ACB317AEB416AFB417AFB417B0B516AFB418B0B619B1B719B2B71AB2B71DB2B71DB1B51CB2B61DB2B51FB2B51FB1B420B3B621B3B723B7BA23B9BB20B3B527AAAD47ADB086D0D153A4AF0E6A81156E86186F851B72881B73891970851A70841A7085166F84177084156F84167186167387146E822D6B7CCADCE1EEEFEDE5E5E5E5E5E5E5E5E5E4E4E5E6E6E6E5E5E5E4E3E4EBEBEBFAFBFBDDF7F75AB8B826B1B128B9BA26B6B626B6B729B7B727B5B725B3B638B4AF68BFAE6FBCA86FBCA970BBA674BDA86DB6A258A09066948CC9D0CDE5E4E2F7F6F3F3D6D4E3817DF78380F48481F0837FF0857FF0887EF08A7DEF8B7CEE8F7EEB8D7CEC8F7DEC907CEC937BEA937BEB957BEA997CE79A7CE69A7BE69C7BDF9A78CF8F6CAF7853A38166CABEB3D9D8D7E3E2E3E1E0E0DEDEDEE6E5E6E6E6E6E5E4E5E4E4E4E4E4E4E4E4E4E4E3E3E3E3E3E2E3E2E3E3E2E3E3E4E2E3E3E3E2E2E4E3E4E6E6E5E3E3E3E3E3E3E4E4E4E1E1E2E2E1E2E2E1E1E5E4E5E3E3E3E2E2E2E2E2E3E3E3E4E1E0E0DCDCDDE3E4E5E1E0E0DEDDDEDEDDDFDCDCDCE0E0DFE1E1DFDDDDDDEAEAEAE5E6E6E6E7E7EAEAE9ECEBECEBEBEBEBEBEBEAEAEBECECEBEBEBEBEAE9E9EBEAEAEBECEBEBEBEBEDEDEDEAEAEBEBEBEAE9E9E9EAEAEAEBEBEBECECECECECECEBECEBE9E9E8EBEAE9EAE9EAECEBEBE6E5E5E6E6E6EAEAEAEAEAEAEBEAEAE9E7E8E7E6E7E7E5E5E8E7E8E6E7E7E8E8E7E7EEEE89BBBD1B8A9111A0A816ACB316B0B518B2B718B1B618B0B618B0B515AFB416AFB519B1B619B1B61AB2B61AAFB31CB0B51DB1B61EB4B81EB2B61FB3B61EB3B723B7BA1FB1B528A8AC59B7B8A2D7D9DFF4F4CBE7EB2A738419768C1B7B8F19788B1876891776891876891A73871972871774891674881573851472861674891D6576AEC9D1F2F4F5E3E4E3E8E8E8E3E2E2E4E4E5E5E5E6E3E3E3E5E5E5E2E2E2E5E6E5E9E9E7FAFAF8DFF8F854B5B524B1B229B9BA25B5B626B4B528B7B729BABB2BB2B257BCAE6CBEA96BBCA86DBDA771BDA772BBA868B2A34D8F858EAAA5DBDDDCE9E8E5FBF4F1E9B5B2E1807BEF817CF58780F18880EF897EEF8A7DEF8D7EEE8F7FED907DEC917CEC927BEC957AE79278E9967AEC9B7DE69778E79A79E99D79E79E77DE9A72D49468B87F549F7A58C2B5A6DBD9D6DEDDDDE5E5E4E4E3E3E4E3E4E3E3E3E1E1E1E4E4E5E4E4E3E3E3E2E3E3E3E2E2E1E4E4E4E7E6E6E4E3E4E4E3E4E4E3E3E5E5E5E3E2E3E0DFDFE0E0E0E2E2E2E2E1E1E0DEDFE4E4E4E4E4E4DFE0E0E2E2E2DEDEDEE0DFDFE2E3E3DEDDDEE3E3E3E2E1E1E1E1E1E2E2E2DDDCDCE0DFE0DFDEDFEBEBEBEAEAEAE7E7E6E9E9E9EAE9EAE9E9E9E9E9E9EDEDEDECECECEBEBEBEBEBEBEAEAEAECECEBE8E8E7EAEAEAEAEAEAE7E7E7EBEBEAEBEBEBE9E9E8EAE9E9ECEBEBEAE9E9E7E7E7E9E8E9EBEAEBEBEBEBE7E7E7E9E9E9E9E9E9EAEAE9EAEBEBE8E8E8E7E6E7E7E7E8E6E6E6E8E7E7E4EDED78B0B4158C9212A6AD15ADB317B0B618B2B716B1B619B3B818B2B616AEB418B1B618B1B618B1B618B0B518AFB41AAFB51BB1B51BB0B51BB0B61EB3B81FB4B71DAEB128A9AC5EB8BBB2DFE1EAF7F7F2F3F2F3F9F86D9FA8106D80197C8F17798C197D8C16798B17798D187A8D1A798B17768A16788A1578881173841576890F64767EA5AEEFF4F5E6E6E6E7E6E6E3E3E3E4E4E5E4E4E4E5E5E5E4E5E5E6E5E6E4E3E4E2E1E2E4E4E4EEEDEDFBFAF9D3F2F345AEAF24B2B224B5B525B6B627B8B825B7B726B3B343B5AC69BFAD6BBDAA6CBCA76AB9A36CBBA66BB8A757A597558E84B9C6C3E2E1DFEEEDEBF9F2F1F4D6D3E4A49EE3857CEC857AF18C80EF8F7EEF9280EF9380ED917EEB937EEB937BEA9479EB987BEA987BEA9979E99B78E99E78E99B75E99F77E8A075E19C6ED89767C28859A37D55BBAC98DAD5D3E2E2E2E1E2E1E0E0E0E2E2E3E3E3E4E4E4E4E5E4E6E2E2E2E3E1E3E2E1E1E5E5E4E5E5E5E5E5E5E5E4E5E5E4E5E2E2E2E4E4E4E5E3E4E3E3E3E2E2E3E3E3E3E2E1E2E4E4E4DEDEDFDFDFDFE4E4E4E2E2E2E1E1E1DFDEDFDEDDDDDFDEDDE1E0E1E4E4E4E0E0E0DEDEDDE0E0E1E1E0E2EBEBEBEDECECE9E9E9E6E6E6EBEAEAEBEBEBEBEBEBEAEAEAE9E9E9E9E9E9EBECEBECECEBEEEEEEEAEAE9EAEAEAEAEAEBE9EAE8E9E9E9EAEAEAEBEAEAEBEBEAE9E9EAE9E7E7EAE9E8EAE9E9EAEAEAEBEBEBEAEAEAEAEAEAEBEAEAEAEAEAE8E9EAE7E8E8E4E5E4E6E7E7E9E9E7DFEBEB6AA8AC118B9216AAB117B2B715B0B516B0B615B1B615AFB417B0B518B3B718B1B618B1B718B1B616AEB316AFB519B0B619B1B619B2B61AB0B41DB1B51AABB01FA3A855B5B7AEDEDFECF9F9F7F7F7E9E8E9EBEAEAC6DEE2257483177D8F177E90177D8E177C8D167C8E177E8E177D8E177D8E177D8F167C8D157A8C167B8D117285427E8CDDEAEDE9E9E8E5E5E6E5E5E5E5E5E5E2E2E2E6E6E6E8E8E8E7E7E7E5E5E5E7E7E7E8E8E7E5E5E6E8E8E8EBEBE9FAFBFBBFE9E835A9A924B3B427B8B726B8B724B5B524B4B435B3AF60BEAF69BCAA69B8A469B8A36ABBA56BBBA661B3A046908483A59ED8DAD7E5E4E5ECEAEAF6F4F3FBF6F2F2D6D1E0A298E58D80ED907FEF9381ED927FEC937DEC957EEC967CED977BEB987BE99779E99A78EB9D79EA9E77EA9D75E79D74E79C72E9A371E5A16EDF9B69C48B58A27A4FB7A48ED9D6D0E3E3E1E4E3E4E6E5E6E6E6E7E4E4E3E2E1E3DFDFDFE2E2E3E2E3E2E0DFDFE4E3E4E4E4E3E5E4E5E6E5E5E6E5E4E4E4E4E3E2E2E2E1E2E3E3E3E0E0DFE4E3E4E1E1E2E0DFE0E5E6E5E2E3E3E4E4E4E4E4E4E0DFE0DDDDDCDFE0DFE2E1E2E3E2E3E1E1E1E4E4E4E4E4E4DEDDDEEAEAEAE8E8E8EBEBEAEBEBEBECECECEAEAEAECECEBEAE9E9EAEAEAECEBECECEBECEBEBE9EDEDEDEAEAE9EAEAE9EDEDECEBEBEAE8E8E8EBEAEAEAEAEAEAE9E8EAEAEAE9E9EAEAE9E9EAEAEAE9EAE9E9E9E9EBEBEBEAEAEAEBEBEBEBEBEAE7E7E6E8E8E8E7E7E6EAE9E9DCEBEB5DA2A70C899015AAB114AEB313AFB415B1B514B1B616B1B717AFB616ADB418B2B716AFB517AEB518B1B717AFB519B1B619B1B718B1B61AB2B81AB0B518A3A646ACAF9FD7D9E3F7F6F2F5F4EAEAEBE6E6E7E5E5E4EFF3F279ABB40F7484188495158191178394168091168191178291158091178194168192178192167F901880911D6F7FAEC9D1EEEEEFE5E5E4E6E8E6E7E7E7E6E6E6E3E3E3E5E5E4E7E7E7E4E4E4E5E5E5E7E7E7E8E9E8E6E6E7E6E6E6E7E7E7EDEBECF9FEFDA1DBDA2BA8A927B8B824B6B425B5B522B5B528B2B054BCB067BBA869BBA76ABBA668BAA46AB9A466B6A352A394518C84BBCBC7E2E2E0E4E4E4E5E4E4EDEDECF8F8F6FCF8F4F1D4CCE2A296E5907EEE947FED967DEC977BEC987CEC977AEB9778EC9A79E99B78EA9B76E89B74E89E74E99F74E89F71EAA370EAA46FE6A26DDA9B65C68E56A77D4CB7A48AD7D5CFE3E2E2E5E4E5E3E3E4E3E3E3E1E1E0E1E1E0E6E5E6E4E4E3E0E0E1E1E0E1E6E6E5E4E4E6E5E4E5E4E4E4E4E4E4E3E2E2E6E5E5E3E3E3E2E1E1DEDEDFDFDFDEE3E2E2E5E5E5E0E1E1E4E4E5E1E1E1DEDEDEE0E0E0E0E0DFDEDEDEE0E0E0E3E3E3E3E3E3E4E5E5E3E2E4EDEDEDE9E9E9EBEBEBECECEBEDEDEDEBEBEBECECECE9E9E8EBEAEBEAEAEAE9E8E9ECECEBECEBECEAEAEBE9E9E9EDEDECECEBEBEAE9E9ECEBECE9E8E8E8E7E7E9E8E8EAEAEBE8E8E9EAEAE9EAEAEAEAE8E9E8E8E8E9E9EAEAEAEAEBEBEBE9E9E9E8E8E8EAE8E7DBE9EA569EA20A8B9014A9AF12ACB112AEB410AEB313AFB413AFB415B2B817B1B716B0B517B0B617AFB517AEB518AFB517AEB416AFB417B0B51BB3B916A9AF2AA3A685CACCDBF4F3F3F6F5E7E6E6E4E4E4E4E4E4E3E4E4E9E8E7DAEDEE388793148292178694158595158795168595188696168596168595148395168597188597188697137788689AA6EBF1F2E4E4E2E5E5E5E5E5E5E4E6E6E7E7E7E3E3E3E6E6E5E6E6E7E2E1E2E1E1E1E6E5E5E4E4E4E6E7E7E9E9E9E7E7E8E7E7E8ECECE9F2FFFE74C6C520ACAB25B7B524B5B523B6B622B3B145B9AE64BBA869BCAA68BAA869BCA669BBA56ABAA65FB1A1448F8389ACA6DEE0DEE1E2E1E3E3E3E5E3E5E9E8EAF0F0F0F8FAF8F9F1ECECC4BAE09582EB937AEF997DEB977BEA9778EA9574ED9A75EA9A75EA9A74E99D75EAA175E99F70EAA36FEAA26FE9A570E9A670E4A36BDCA067CE995FA9814FB4A28AD8D6D2E3E3E3E4E3E3E0E0E0E5E5E4E3E2E1E2E2E2E1E1E1E2E1E2E3E3E3E5E5E5E1E1E1E3E3E4DDDDDEE5E4E5E4E3E3E4E4E4E6E5E6E5E5E5DCDCDDE1E1E1E2E2E1E1E1E2E2E2E0E1E1E0E2E2E2E0DFE0E1E0E1E0DFE0DEDFDFE1E2E0E2E2E2E2E1E1E2E2E2E3E2E2ECECEBECEBEAE9E9E9ECECECEBEBEBE9E9E9EDECEDE9E9E9E9E7E9ECECEDEAEAEAEAEBEAEBEBEBECECECEAE9E9EBEBEBEBECECECEBECEBEAEAEAEAEAEBEBEBE9E9E9E8E8E8E7E7E7EBEAEBECECECE8E8E8EAE9E9EAEAE9EAE9E9E8E8E8EAEAE9EAEAE8DEEBEC589FA40A8A9112A7AD12ACB312AEB413B0B612AFB412B0B512AFB614B1B715AFB414AEB316AFB518AFB517AFB515AEB317AFB419B2B719B0B71BA3A956B3B6BFE6E8F2FAFAECEBECE4E4E3E4E4E4E7E6E7E5E4E3E4E4E3F1F2F2A2CBD1157C8A198E9D168B9A158B98178D9A188D9B188A9A1788971487951689981688991588971588962C7D8AC1D5D9EDEDEDE4E5E4E4E4E3E8E8E7E5E7E6E6E7E7E4E5E4E7E7E7E7E7E7E4E4E5E5E5E6E4E4E3E4E4E4E8E7E7E8E8E8E6E6E7E6E6E5E8E9E7F3F3F1D4F4F342AFAF21B3B222B5B621B3B320B3B336B4AE61BFAD64B9A66ABCAA6ABDA86BBDA66BBDA762B5A151A3955A9088C3CDCCE4E3E2E3E3E3E4E4E4E7E8E8E8E8E8E8E6E6F1F2F0FBFBF8F5E0D7E0A593E39074EF9B7AEB9876EA9773EA9A73EA9C74EA9C75E99E75EAA073EAA170EAA26FE9A470E9A76FE9A76FEAA86EE6A76CDFA569CD9B5EA98351B8A88FDBD8D3E3E3E1E6E6E6E5E4E4E4E3E3E2E3E2E2E1E1E3E2E3E0E0E0E3E3E3E6E6E6E3E3E2E3E2E2DFE0E0E2E3E2E0E0E0E4E4E4E1E1E1E6E6E5E3E3E2E2E2E3E4E4E4E0E0E0E0E0DFE6E6E6E3E3E3DDDDDDDEDEDEE0E1E0E0E0DFE0E0E0E4E4E4E2E1E2DFDFDFEAEAE9EAEAE9ECECECEAEAE9EAEAEAE7E7E7E8E8E7EAE9EAEAEAEBEAEAEAEAEAEAEBECECEAE9EAE8E8E8E9E9E9EAE9EAEBEBEBEBEBECE7E8E7EBEAEBEDECECE9E9E9E9E9E9E9E9E9EAEAEAE9E9E9E7E7E7E8E7E7ECECEBE9E9E9E6E6E6EAE8E6E1EEEE60A6AB0C8C9412A8AF11ABB211ADB410AEB412AEB412AFB412AEB613B1B815B0B715AFB515AFB415AFB516AEB517B0B517AFB519B2B816AAB02DA4AA8CCCCEE6F8F8EEF0EFEAEAEAE8E7E9E5E5E4E5E5E4E6E6E6E2E3E2E6E5E4EDF7F65CA2AC0D829116909E158F9D15909C17909E168F9D16909F178F9D158D9B158C99168D9A148C9A0F7A8875A6AFEDF1F1E8E7E6E8E9E9E2E2E4E7E7E7E8E8E9E7E7E7E3E3E4E7E7E7E8E8E8E7E7E7E4E4E4E7E6E6E7E7E6E8E7E7E7E7E7E7E7E7E6E6E5E8E9E8E7E8E5F7FCFAA0DCDB22A6A522B4B41EB2B11EB2B22BB2B05ABDAF66BCA966B9A868BBA968BAA76ABBA769B9A760B1A24A908697B2B1DFE0E0E6E6E6E5E5E5E5E5E6E6E5E6E5E4E5E8E6E6EAE9E9F7F9F5FDF6EFE7C0AFDE9679EC9874EE9D78EB9D76E89C72E79B71E89E6FEBA270EAA370E7A16DE9A771E9A66EE8A66BEAA96DEAAB6CE7AA6BE1A969CE9D5EAA8652BBAB92DCD9D5E4E3E1E4E3E1E0E0E0DFDEDEE2E1E0E3E3E4E5E4E4E4E4E3E3E3E4E1DFE0E3E2E2DEDEDEDFDFDFE0E0E0E6E6E6E3E3E3DEDEDEDEDEDDE3E3E2E0E0DFE2E3E2E5E5E4E5E5E5E4E4E4DFDFDEDFDEDFE5E5E6E2E0E2E3E3E3E2E4E3E2E2E3E0DFE0EBEBEBE9E9E9EDEDEDEAEAEAE8E8E8E8E8E8EBECEBEAEAEBEDEEEDE9E8E8E9E8E9EBEBEBEBEBEBEBEBEBE9E9E9E9E9E9EAEAEAE9E9E9EAEAEBEAEAEAEAE9EAEAEAEAE8E8E8EAEAEAEAE9E9ECECECEBEBEBE9E9E9E9EAEAE7E8E7E9E7E6E7EFEE6CADB10D8C9515AAB213ACB310ADB310AFB511AFB513B0B613AEB512AEB513AFB714AFB514ADB316B0B615AEB514ACB216AFB417AFB615A3A851B1B5C4E9EAF3F9F9EAEAEAE8E9E7E9EAE9E9E8E9E8E9EAE6E5E7E4E3E3E3E4E3EBEAEACFE9EA288A9410909E1291A012929F1492A01592A01594A11294A21392A01592A015909F15909C138B992A818EC2D9DEECEBEAE5E5E4E5E5E6E4E4E5E5E5E5E6E6E6E4E4E4E7E7E6E7E7E7E7E7E7E4E4E3E6E6E6E5E5E5E3E3E2E5E5E5E7E7E6E6E6E6E5E5E5E2E4E4E3E4E2EDEEEAE8FCF958B8B71DAEAE20B2B220B2B225B1B051BCB064BDAB64B9AA65B9AA66BAAA67B7A76CB9A86AB7A7529F94699690D1D6D5E6E6E6E3E4E4E1E1E2E3E3E3E3E3E3E2E2E1E2E2E1E8E7E6F2F1F0FEFDF7F0D8C8DE9E80E89771EB9C73EB9D70EB9F70ECA471ECA670EAA670EBA873E8A66EE8A76EE8AA6CEAAC6EEAAD6DEBAF6BEAB06AE4AF69CF9F5DA98651B9AA92DAD6D2E2E2E0DFDFDFE0E0DFE1E1E0E2E1E1E3E2E1E4E2E2E6E5E6E1E0E0E1E1E0E7E6E7E2E2E2E1E1E0E5E5E3E1DFE0E1E1E0DFE0DFE3E3E2E1E2E1E4E5E5E2E2E3E1E1E1E0E1E0E2E2E2E4E4E5E4E3E4E1E0E1E1E2E2DFE0DFE0E0E1E2E1E1ECECECEBEBEAEAEAEBEBEBEAEBEBEBEEEDEDEAE9E9EBEBEBECECEDE6E7E8E9E9E9EAE9E9EAEAEAEBEAEBEBEAEAEBEBEBEBEBEBE6E6E6E4E3E4E7E8E8EAE9EAEAEAEAE9E9E9EAEAEAEBEBEBEAEAEBEAEAEAEAEAE9E8E8E8E6E7E6EBF4F27CB6BA108D9414ABB312ACB312ADB50FACB310AEB411AEB512AFB613ADB512AEB413ADB513ACB415AFB415AFB515AFB416AEB415ACB11B9EA477C3C6E3F8F8F2F3F2E6E6E5E6E7E6E9EAE9E7E7E7E8E7E8E7E7E7E8E8E7E8E9E9E6E7E6F3F6F59CCDD11187911499A51297A31296A21295A11496A31397A31499A51397A31597A41697A41795A31186936CA7B0E8EFF0E6E6E4E5E5E5E5E5E5E8E8E6E7E7E7E7E7E7E6E6E6E3E3E3E4E4E4E6E6E6E2E2E2E5E5E4E2E3E3E4E4E3E7E7E7E7E8E7E6E6E5E6E7E7E4E6E5E2E4E2E4E5E2F4F7F2B1E3E326A6A720B3B420B2B320AFAF45B6AD61BDAB60B9A862B9A864BAAA69BCAB66B6A66BBAA95EAFA14B8C83AEC1BDE3E3E2E3E4E3E3E3E4E3E3E4E2E1E0E3E3E2E3E4E3E3E4E3E7E8E5EAEAE6FAF9F4F8E9DDE1AD91E2986DEEA171ECA471ECA672EAA46FEBA671EBAA72EBAB6FEBAC6FEAAF6EEBB26DE8AE6AEAB069EAAF67EAB268E1AE66CD9E5AA7854EBFB19ADCD9D5E4E5E4E2E2E3E1E1E1E2E2E2E1E1E0E5E3E4E4E4E5E0E0E0E2E1E1E5E6E5E1E1E2E5E5E6E2E2E2E2E1E1E1E2E1E4E5E5E0E0E0E3E3E3E5E5E5DEDDDDE2E1E1DFE0DFE1E2E1E3E4E4E0E0E1DFDFDFE4E4E4E1E1E1DCDBDDDEDEDFEDEDECEEEEEEEBEBEAEAEAEAE8E8E9E9EAEAEAEAEAEAEAEAEAEBECEBEBEBEAEAEAEAEAEAEBEAEAE9E9E9EAEAEAE7E6E6EAEAEAEBEBEBE7E6E6E9E9E9E9EAEAEAEBEBEBEBEBECEBECEAEAEBEAEAEAE9E9E9E8E9E8E7E7E4ECF3F18FC1C4158C9414A9B211ABB211ADB411ADB512ACB410ACB410ADB312ADB312AEB513AEB514AEB613ACB314AFB412ACB216B0B612ABB027A0A59BD5D7F1FCFCEBECEBE5E8E6E6E7E6E7E7E7E8E7E8E8E7E7E8E7E8E6E5E4E4E5E4E5E7E7E7E6E5EFF9F85BA9B00E919E149CA7139CA6119AA4139CA5149AA6149BA6149CA6149BA6179DA91599A51599A6258A96B3D2D6EFEFEFE3E3E3E2E3E3E6E6E6E6E6E5E4E4E3E6E6E5E8E8E8E5E5E4E5E5E5E5E5E5E4E4E5E4E4E5E6E7E6E6E6E5E7E7E7E7E7E7E6E7E5E6E7E6E7E7E7E5E6E4E5E7E5E9E8E7E8F8F75DB9BA1AA9AC1DAFB21FAFAF3EB4AC5FBCAB5FBAA962BAA964BAAA65BBAA65B8A769BBAA64B5A747938981A7A3DDE0DFE3E3E2E3E4E3E2E2E1E4E3E3E3E3E3E3E4E3E2E4E2E1E4E2E4E5E3E7E6E5F3F4F0FDF6ECE6BFA3E19D72EAA271EBA671EBA570ECA772EAAA6FECAE6FE8AB6BE8AD6AE9B068EAB069E9B167ECB368EBB368E8B264E0AD60C99B51A88852C2B7A2DAD9D6E1E1E1E5E5E4E4E4E4DEDEDEE2E3E3E3E4E4E2E2E3E3E3E4E3E4E2E2E3E3E6E6E6E6E5E5E2E3E1DFDFDEE4E4E5E1E1E1E5E5E4E3E3E3E2E2E1E0E0E0DEDFDEE4E4E3E2E2E2E2E2E2DFDEDFE8E6E7E4E3E2DFDEDFDDDDDDEBEBEBECECECEBEBEBEBEBEBE9E9E9EAEBEBEAEBEBECEBECEBEAEAEAEAEAEAEAEAE7E7E7E9E9E9E8E8E7E8E8E8EAEAEAE9E9E9E6E6E6ECECECEAEAEAECECECE9E9E9E7E8E7E8E8E9E9E9E9EBEBEAE9EAEAE8E8E8EEEFEEAED4D61C898F10A3AA13ACB311ACB410A9B211AEB511ADB511AEB512AFB613AFB612ADB513AFB612ADB514ADB514ADB516B0B711A5AC3BA8ADBAE4E5F4FAFAE8E8E7E7E7E6E3E4E3E5E6E4E8E8E8E9E9E8E5E4E4E8E9E9E8E8E8E5E6E5E4E5E4EEEEECD8EFF0339AA3119DA814A1AB129FA9129FA9119DA7149FA9129DA7129DA6139DA7149DA8179FAA1395A2539DA6DFEAEBECEDECE6E6E4E7E7E6E8E8E8E5E5E5E6E6E6E4E4E5E5E5E5E9E9EAE6E7E7E6E7E5E6E6E5E6E6E6E6E6E4E7E7E7E4E4E4E8E7E7E4E6E4E6E7E6E4E4E4E3E3E3E5E6E5E2E3E1F3F5F3ABDFDF21A2A41CAFB21AACAE37B2AD5FBDAF5EB7A861B8A863B7A765B9A966BAAB65B9A864B8A74B9F945C928CCAD4D0E8E7E5E1E2E2E4E5E4E0E0DFDFE0DFE3E3E2E5E4E4E1E1E2E1E2E2E4E4E2E6E6E5F2F3F2FFFDF6EACDB7E0A27AEAA672EAA671EAA96DE9AA6DEAAB6EEAAE6DEBAF6DEAAF6AEBB26AEAB266EAB266EEB669E9B261E9B361DFAB5BC1954BA78C59C8BFAFDFDEDCE4E5E3E0E0E0DEDDDDE3E3E2E2E2E2DFDFDFE1E1E1E7E6E6E1E0E0E1E1E0E7E7E7E1E1E1E0DFDFDFDEDEE1E1E1E5E4E4E2E2E3E0E0E0E2E1E2DCDCDBE3E3E3E5E4E4E3E3E2E3E4E3E5E6E6E5E5E3E1E1DFE6E6E6EAEAEAECECEBEBEBEAECECEBE9E9E9EBEBEBEBEBEBE8E8E8E8E8E8E6E6E6EAE9E9E8E8E8E8E8E8EAE9E9E7E7E6EAEAEBE6E6E5E7E7E6EAEAEAEAEAEAECECECEAE9EAEAEAE9E8E8E7E7E7E5E8E9E7E8EAEBEEEEEDCBE3E42F8D930E9CA311A9B211ACB312ADB411ABB311ACB412AEB610ACB312ACB512ACB312ACB313AEB513AEB514ADB418B1B912A2A950AEB4D4F2F3F4F5F4E8E8E8E6E6E6E6E6E5E6E6E5E4E4E4E6E7E6E4E4E3E8E8E7E7E8E7E7E7E6E6E7E6E6E7E5F4F4F3B1DADD19939D16A5B014A2AC15A4AC15A3AD16A5AE13A2AB14A3AB15A3AD15A2AC159FA918A1AD198D9B98C3CAF2F3F2ECECEBE7E8E7E4E4E3E6E6E6E6E6E6E5E5E6E5E5E6E5E5E4E5E5E6E3E3E4E5E5E5E5E4E3E6E6E5E6E7E5E7E8E6E7E8E7E5E6E5E3E4E3E5E7E6E4E6E4E4E4E4E4E4E4E3E3E3EBEAE9E5F9F750B2B417A7AB1CADB232B1AF5DBCAF60B7A962B9AA61B8A961B7A763B9A963B8A866B8A855AC9F468C86ADC1BEE6E6E4E5E6E6E4E6E4E0E0DEE2E3E1E3E4E3E2E2E1E5E4E5E1E0E0E0E0DFE5E5E4E6E6E5F1F1F0FEFFFBEED6C3DFA47BECA873ECAB6FEAAB6DEBAE6FEBAF6EEAB06BE8AE68ECB269EEB767E8B062E9B262EBB562E9B461E6B35EDDAC5AB99248AB9365D1CDC0E2E2E1E2E2E2E3E2E2E1DFE0E1E0E1E3E2E2E2E2E1E3E4E3E2E1E1E0E1E0E4E4E4E1DFE0E1E0E1E0E0E0E1E1E1E2E1E2E3E3E3DEDEDDE1E1E0E2E1E1E0E0E0DDDDDEE1E1E0E1E0E1E2E2E2E4E4E4E0E0E0E0DFE0ECECEBEAEAEAE7E7E7E9E9E9E9E9E9E9E9E9E8E7E8E8E7E8E9E9E9EAEAE9E9E8E8EBEBEBE7E7E7E9E9E9ECEBEBEBEBEBEAEAEAEAEAEAE7E7E7EAEAEAEAEAEAEBEAEBEAEAE9E9E9E8E7E7E7E7E7E6EAEBEBDDECEC4C9B9F0B939B11A8B011AAB211AAB311A9B211ABB313ACB412ACB413ACB512ACB412ADB514AFB612ACB312AAB115AEB513A3A95EB5B9E1F7F8EFEFEFE3E3E2E3E4E2E6E6E5E6E5E5E8E8E8E5E5E4E5E6E5E6E6E5E3E4E4E5E7E6E7E7E6E5E4E5E7E7E7F4F8F67CBABE088C96109EA90D9BA40E9EA50E9DA60F9EA60F9DA70E9CA60E9BA40E99A30E98A309919D2C8B97C9DCDFEFEDECE9E9E8E4E4E5E5E5E5E6E6E6E6E6E6E9E9E9E7E7E6E7E7E6E4E4E4E3E2E3E5E5E5E3E3E1E2E2E1E4E4E3E6E7E6E8E9E9E7E7E7E6E6E6E3E5E3E2E3E3E3E4E3E5E6E4E3E2E1E3E2E1F4F8F493D3D41AA2A51EB0B62EB1AF5CBDB160BBAB61BBAC5FBAAC5EB9AB5EB7A960B7A762B9A959B3A641938B87AAA6E0E1DFE2E2E2E0E2E1E0E0DFE2E2E0E0E1DFE4E5E4E5E5E4E2E3E1E0E0E0E2E1E1E6E5E6E7E7E7ECEDECFBFAF7EED9C6DFA67DEDAD73EAAE6EEDB26EEBB06AEBB169EBB167EBB264ECB463EBB462E9B261E9B25FEAB662E9B660E4B35CD5A856B38E48B3A17DDAD8D3E2E2E3E3E3E3E3E2E2E2E1E2E1E1E1E3E3E3E4E4E3E3E3E2E2E3E3E0E0E1E1E0E1E2E2E2E1E1E0E1E1E1E2E2E1E3E3E3E4E4E4E0E0DFE3E3E2E2E2E3DEDEDFE1E1E1E0E0E1DEDEDEE2E1E2E2E3E2E2E2E3ECECECE9E9E8E9E9E9E9E9E8EAEAEAE9E9E9E8E7E8EBEAEBEAEAE9EBEAEAE8E7E8E7E7E7EAEAE9E8E8E8EBEBEBE9E9E9EAE9EAE8E8E7E7E7E7EAEAEAE9E9E9EAEAEAE9E9E9E6E6E6EBEBEBEAE9E8EDF3F277B2B80B899213AAB10EA7AF11AAB110A9B112ABB411AAB211AAB20FA9B011ABB212ABB313AEB514AFB514AEB416B0B612A1A862B8BCE7FAFAEFEDECE7E7E5E5E5E5E6E6E4E4E5E4E4E4E3E6E7E4E7E8E5E7E7E7E8E8E7E6E6E5E4E5E5E5E5E5E5E4E5E3E3E2EFF3F29AC7C966B7BC6DC0C56EC0C46FC2C46FC1C66EC0C56EBFC56BBDC36BBDC26ABCC26ABCC363B1B98ABAC0E3E8E9EBEAE9E7E7E7E6E6E6E8E8E8EAEAEAE5E5E5E7E7E7E7E7E7E7E6E7E4E4E3E4E4E5E8E7E8E5E6E5E2E2E2E6E6E7E8E8E9E8E8E9E7E8E8E3E3E2E6E6E6E3E5E5E2E2E2E4E5E5E2E2E2E3E3E3F0EFEDD2F0F035A8AB1CADB32CAFB059BBB05FB9AB5CB8AB5BB8AC5DBBAF5BB8AB5EBAAB5DB9AA5AB6A9439D935F9691CDD5D2E1E2E1E4E6E5E1E2E1E1E1E1E2E2E1E1E1E1E2E2E0E3E3E2E3E2E2E1E0E0E3E3E3E4E4E4E7E8E7EAEAEAFBFBF8F0DDCCE0AA7EEDAF71E8AC67EAAE66EBB167EBB164EAB260ECB663E8B15EE7B25FE8B561E9B660EAB75DEAB85CE6B55DD2A856AC8D4DBAAE93DDDDDAE2E1E1E3E3E2E2E1E2DFDFDFE3E2E2E6E5E5E1E2E1E5E5E5E0E0E1DFDEDFDFDFDFDFDFDFE1E2E1E3E3E3E1E0E2DDDDDEE1E0E1E3E2E3E2E2E2E5E4E4E2E2E2E3E2E3E1E1E1DFDFDFE3E4E4E3E3E4EAEAEAEBEAEAEBEBEBEBEBEAE9EAEAE9E9E9EAE8E9E9E9EAE9EAEAEAEAEAEAE9E9EAE9EAEBEBEBEAEAEAE5E5E5E9E9E9E8E8E8E9EAE9E9E9E9EAEAEAEBEBEBEAEAEAE8E8E7E8E8E7E6E5E5EEF0F0A2CACE17858F12A2AC13ABB311AAB211A9B210A9B212ABB410AAB113ACB411AAB211ABB113ACB414AEB512ACB316AFB513A2A962B7BCE7FAFAEDEDEBE6E5E4E7E7E6E7E7E7E7E7E6E3E4E3E4E4E4E9E9E7E8E8E6E6E6E4E8E7E8E6E6E6E4E3E4E4E3E4E6E5E5E6E7E6E7E9E7EEF2F3F1F9F8F2F9F8F2FAFAF3F9F9F4FAF8F4FAF9F4F9F9F4FAF9F5FCFBF5FBFAF2F9F7F2FAF8EEF3F2E8E9E7E8E8E7E9EAEAE6E6E6E6E6E6E8E8E7EAEAE9E5E5E4E9E9E9EBEAE9E7E7E6E5E6E5E8E7E8E8E8E7E6E6E6E7E7E7E5E6E5E7E6E7E6E7E7E6E7E7E7E6E6E6E5E5E2E3E2E0DFDFE3E3E3E3E4E3EAE8E7F2FCFA6ABEBF1AA8AC2BAFB056BBB05EBAAE5CB9AC5AB7AC58B7AC57B6AA5AB9AC54B4A655B6A845A69C468C87B7C9C5E2E3E1E6E6E6E4E4E3E2E2E1E2E2E2E4E4E4E4E5E5E3E2E3E1E0E0E2E2E1E1E1E1E4E4E3E3E3E3E3E3E3EBEAEAF9F9F7F3DDCBE4B07EECAD6AEDB168EAB163EAB160ECB562E7B15EEBB560E9B55FE8B55EE7B45CEAB85DEBB85CECBA5EE0B25BC8A252A48B52C9C3B0E5E5E4E0E0DFE2E2E2E3E3E3E0E1E0DFDFDFE0DFDFE4E4E3E3E2E2E1E1E0DFDFDFE2E2E2E4E4E4E0E1E0E0E0E0E1E1E0DFDEDFDEDEDEDFDEDEDFDEDEE2E1E1E4E4E5DFDFDFE2E1E2E3E2E2DFDFDEEBEAEAE9E8E9E9E8E9E9E9E9E9E9EAEAEAE9ECECECE8E8E8EBEBEBEAEAEAE6E7E7E7E7E7EBEBEAE8E8E7E7E7E7E8E8EAE9E9E9E9E9E9E8E8E8EAEAEAE8E8E8E7E7E7E3E3E3E6E6E6ECEBE9CEE6E72F8D960E9AA412A8B011AAB212ABB310AAB211AAB212ABB313ACB411A9B212AAB211AAB211AAB111A9B114ACB214A5AC58B5BADEF7F7ECECEAE9E9E6EAEAE8E7E7E7E3E3E3E5E6E5E5E5E5E6E6E5E8E8E8E7E6E6E6E7E7E6E5E6E5E5E5E5E5E5E5E5E4E4E3E3E9E9E9E5E6E5E5E6E6E5E6E6E4E5E5E3E4E4E5E5E7E5E5E6E6E6E5E7E7E7E7E8E9E9EAE9E8E8E9E9E9E9E9E9E9E8E8E8E8E8E8E6E6E6E6E6E7E7E7E8E7E8E8E7E8E9E6E7E7E8E9E9E9E9E9E9E8E9E7E8E8E8E9E9E9E9E8E8E8E7E6E6E7E8E8E7E4E5E4E4E4E3E5E5E4E5E7E6E5E5E6E5E4E4E3E3E2E0E0E0E2E2E3E2E2E3E6E6E5FAFBF8A2D8D81DA5A82BB3B355BBB25BB9AD58B9AC58B8AB54B5A954B7AA54B6AB51B5A851B7AA49AFA43A8C85A1BCB9E2E2DFE7E7E6E5E4E5E4E3E4E3E2E3E5E5E5E4E4E5E2E3E2E2E3E3E2E2E2DFE0DFE1E2E0E5E4E4E6E6E6E6E6E5E8E7E6F6EFE5E9C69EE6AB67EAAF64EDB563ECB461EAB360E9B35FE9B65FE8B55CEAB75CEAB85EE8B65BEAB85CEBBA5CEBBC5FDAB059B99448AC986ADAD8CEE0DFDFE2E1E0E3E3E3E1E1E1DEDEDEE2E1E2E4E3E3E3E2E3E2E1E2E3E3E3E1E0E1E1E1E2E3E3E3E0E0E0DFDEDEDFDEE0E1E1E2DFE0E0DEDDDDE0DFDFE3E2E3E2E1E2E0E0E0E2E1E2E0E1E0ECEBEBE7E7E7EBEAEDEBEBEAEBEBEBEBEBEAECECECE9E9E9EBECECECEDEDE7E7E7E8E8E8E6E6E6E6E6E6E8E8E8E9E9E8E8E8E8E6E6E6E7E7E7E4E4E4E9E9E9E8E7E8E7E8E8E7E7E8E8F0F25FA5AC098F9A14A9B411AAB010A9AF10A8B012ABB213ACB412ABB212AAB311A9B311AAB312ACB412ACB214ADB313AAB11CA2AA67B7BE8EB9BC9EBCBDB8CACACFD8D8DEE2E1E4E4E2E7E7E7E6E6E6E6E6E6E6E6E6E6E5E6E6E5E6E5E5E3E5E5E3E8E8E8E6E6E5E3E2E0D9D0D0D3CAC8D4CDCCD5CECCD4CECCD3CCCAD3CCCBD2CBCBD2CCC9D2CBC9D3CCCAD2CDCAD3CDCCD4CFCCD4CECCD4CFCCD5CFCAD4CEC9D4CDCAD5CFCCD5D0CBD4D0CAD5D1CCD5D1CBD6D2CCD5D2CED9D6D1DCD9D5DEDCDAE2E2E0E5E6E5E5E6E6E6E7E6E6E6E6E6E6E6E4E4E4E5E5E5E4E4E5E8E7E7E6E7E5E4E3E3E4E4E5E7E7E8F4F1EED1EFEE33A9AD27B0B051BBB159B9AB55B9AC53B7AB50B6AB50B8AB50B7AA4EB5A84FB7A948B1A536918A82AAA7DFE0DDE9E8E7E1E1E0E0E0E0E2E1E1E4E4E3E3E3E2E1E1E0E4E4E4E2E2E2E2E2E2E5E4E5E5E5E5DFDDD9D9D3C6CDBDA3C2A57AD4A76BEAB268E9B062ECB562EAB55EE9B35EEAB65EEBB85EE8B55BEAB75DEAB85CE8B85CEDBC5EEAB95BECBA5DE4B459D4A855AC8A45B9AB8CDAD9D5E1E0E1E3E1E3E1E1E0E0E1E0DFDFDFE0E0E0E3E3E3E1E1E1E0E0E0E2E2E2E4E3E5E4E4E4E0E0E0DDDDDDDFDEDEE0E0E0DFDFDEDEDEDDDCDBDCDFDFDFE0E0E1E0E1E1E1E2E2E1E1E1EAEAEAE9E8E8EAEAEBEBEAEAEBEBEAEBEBEBEBEBEBEAEAEAEBEBEBEAEAEAEBEBEBE9E8E9E7E7E7E6E6E5E6E5E5EAEAE9E8E8E8E7E7E7E8E8E8E5E5E5E6E6E6E8E8E8E7E7E7EEF1F198C6CB0F848D11A2AE11A7B010A8AF10A8B110A7B012AAB212ACB414AEB513ABB510A9B313ABB412ABB413ACB413ACB314ABB116A5AC108F991387901D868F2B868F448C93689EA194B4B6C0CDCEDDDFDEE5E4E3E7E7E6E5E4E5E5E5E6E7E5E5E3E3E3E5E5E3E6E5E6EADDDAB4817BB7786DBB7E72B97E71BA8072B98072B87F70B78070B7806FB6806FB6806EB6816EB6836FB4836EB3826EB5856CB6886CB58B6DB78B6EB48B6DB48D6DB38C6BB38C6AB48D6BB38C6AB28D6BB4916FB39676B59E83BDAA94C2B6A4CEC6BAD7D4CEE2E1DEE6E4E5E7E8E8E6E6E6E2E2E3E6E6E6E3E4E1E7E7E6E8E8E8E7E7E8ECEAE8EFFCF957B6B923A9AA4DB8B056B7AA53B8AB4EB7AC4EB7AD4CB5A94DB4A84DB6AA4DB8AB49B2A9379993699F9BD9DFDCE6E6E5E4E3E3E2E2E2E2E2E1E1E1E1E4E4E3E0E1E1E3E3E4E4E4E3E3E2E3E2DFDFD7CFC1C1AF90BA9B68C19654D7A459E7B062EBB463EBB561ECB961EBB75FE9B45DEBB75EEAB85CE9B95DE9B75CEBB95DE8B75BEDBB5EEDBC5CE9B857EABA5BE0B158C89E4AA5894EC9C1B0DDDDDDE3E2E1E1E0DFDEDDDEDFDFDFE0E0E0E1E0E0E2E1E0E3E2E3E3E2E3E2E1E2E2E1E1E0E0E0E0DFE0E3E3E3DFE0DFDFE0E0DFDEDDDBDADAE1E0E1E2E2E2E4E3E4E5E5E4E1E0E0E9EAE9EDEDEDEBEAEBEAEAEAEAE9EAE7E7E8EAEAEAE8E8E8EAEBEAEBEBEBECECECECECECEBEBEBEBEBEBE8E8E8E9E9E8EAEAEAEBEBEBE8E8E8E6E6E6E8E8E8E7E7E7E9EAE9CDE7E82B8B920D98A210A2AC0FA3AE11A8B110A7B012A7B210A8B111AAB113ADB411AAB313ACB512AAB512AAB312ABB212A9B315ADB413A9B113A5AE12A3AB119FA90E99A20E919A0E868F1A828C37868E6D9EA2ACC0C2D7DBDBE7E7E6E7E7E7E9E9E9EBEAEAE5E4E3E9E8E9F2E2DFCF837CD9766BD8786AD8786AD87B6AD67B68D87F6BD57E6BD87F6AD37C67D58169D48067D18064D28064D28467D38763D38C63D48F66D69267D69465D39464D29362D39662D39660D3965FD0955CCC9459C79156BF8D52B8894EB38851AF8B5CAD916DB6A58BCAC1B4DBD9D3E6E7E5E8E7E6E7E5E6E6E6E7E6E6E7E4E5E5E5E6E5EBEBE8F9FDFA81C9CA209FA14BBAB14FB4A84DB3A84DB5AA4DB7AA4CB5A94CB2A84CB3A74AB4A74DB7AC3CA29A599894D2DBD9E8E8E6E7E7E7E5E4E5E3E2E2E3E3E2E5E4E3E2E2E2E4E3E5E4E2E2DCD6CCC8B495B9975FC49952D2A252E2AE5BEAB360EAB461ECB864E9B55EEAB85DE8B65EE6B35CECB85DEBB95DEBBA5EE9B85BEAB85CEAB85CEBBA5BEBB95BE8B757E9B757E8B958DCAD53BA9244AA966BD8D5CCE2E2E0DDDCDCE1E0E0E1E1E1E1E0E0E0DFE0E2E2E1DFDEDEE0E0E0E2E1E1DFDEDEDEDDDEE2E2E2E4E4E5E1E0E1E1E0E0DEDEDDDBDCDADFDFDEE4E3E3E2E2E2E3E2E2DFDFDFEBEAEBEAEBEAEAEAE9EBEBEBEAEAEAE8E7E8EDECEDECECECECECECEAEAEAEAEAEAEAEAEAEAEAEAEAEAEAE8E9E9E9E8E8EAEAEAE8E9E9E8E8E8E6E6E6E8E8E8E8E7E7EDF4F466AAB0088A9411A2AB0EA2AB10A5AD0EA5AE10A6AE11A7B011A6B010A8B011A9B112AAB412ACB411A9B213ABB513ACB512AAB313ACB613AEB613ABB313ABB213A9B114A8AF15A4AC16A1AA169EA812949F12859029828B659BA0A6BBBCDFE1E0ECECECE9E9E9E9E8E9ECECECF4E6E3DD928CF08A81EE887EEC877BED8A7BEE8D7DEA8D7CE98D7BEB8F7EEB8E7DEC927BEA927AE89278EB957AEA9579EB9B78E69C73E69D75E89F73EBA573E9A473EAA572E8A671E9A873E8A970E6A76BE4A768E6AA68E2A865DDA260DEA460D49E58C69550B58B4DAB8A58B19E7BC7BEAEDCDAD5E4E4E3E7E7E7E7E7E7E6E6E6E7E7E8E4E4E2F8F8F5A6DADC21979845B5AE4DB7AA4AB4A74CB5A94AB2A74BB3A94EB6AA4BB3A94AB3A74DB7AA41ABA24C9592C6D5D1EAE8E6E3E4E4E4E3E3E3E2E3E0E0E0E5E4E4E3E3E3E2E1E0D5C9B7BC9E6DC1944CD6A351E1AD58E5B25CE9B45EEBB660E9B55CE8B55DE9B65DE9B75CEBB95EE7B55BE8B65BE9B65BEAB75BE8B65AECBB5DECBB5CEBBA5CEAB85BE7B559E8B556EAB857E7B75AD4A750AC8A45BFB398E1E0DDDDDCDCE2E2E1DFDFDEE3E2E2E0E0DFDFDFDEE1E0E0DFDFDFDEDEDEE0E0E0DCDCDADFDFDDE1E1E1E2E1E2DFDEDFDEDFDFDEDDDDDFDFE0E3E3E4E1E0E1E0E0E0E1E1E0ECEBECEAEAE9EAEAEAECECECEAEAE9EAE9EAEBEAEAECEBECEAEAEBE9E9E9EAE9E9E9E9E8E9E9E9EAEAEAE8E9E8E9E9E9E8E7E7E6E5E6E7E7E7E8E8E7E7E7E7F1F0F0B5D8DB15868F10A0AB0FA1AB10A2AC0FA4AD10A6AE10A4AE10A5AD10A6B010A8B011A8B112ABB212ACB311AAB211AAB212ABB313ACB312ACB212ABB513ACB513ADB512ACB314AAB114A8AF15A6AE17A5AD16A2AB169FA91598A30B7680598B8FE2E6E6EDEDECE9E9EAE9E9E8EAEBE9F3E6E3E0948FF18B81F28D82F28B80F28C80F08E80EE8E7EEE8F7EED907FEC917FEC937CED987CED997DED997DED997CEE9E7CECA079E99F77EBA175ECA373EAA473EBA472EDA573EEA975EDA871EBA76DEDAA6EECAC6DEAAB6BE9AB68E7AC65E8AE64E4AE63DDA95ED1A259C29857AF8F5CB29F7ECCC4B6E2E1DCE7E7E6E6E6E5E3E4E4E3E2E2F0F1ECC1E6E62C9A9A42B4AD4BB6AB49B5A849B4A64AB5A84AB5AA49B5A84AB4AA4EB7AC4FB9AC46B2A740938EB5CBC7EBEAE8E3E4E4E1E0E1E4E3E4E1E1E1E4E3E3E5E4E1D2C5AFB8955ACE9E4EE0AD59E6B25BE9B45BEDBA60EAB75DE7B459E6B459E9B75BE9B85DE9B65FE9B65CEBBA5EE8B65AE9B75BE6B258EAB75CEBB85CE8B75AEAB85BEBBA5AE7B558E7B558E9B656E9B858E3B459C59C4AA78E5BD6D0C5E0DFDFDCDADAE0DFDFE2E1E3E4E3E4E0E0E0DEDEDEDDDDDDDEDFDFE2E1E1E1E0E0DEDDDDDFDEDEE4E3E3DDDEDFDDDDDEDEDDDEE0DFDFE0E0E0E2E1E2E1E0E0E0E1E1EAE9EAE7E7E6E9E9EAECECEDEBEBE9EAEAEAE9E8E8EAE9EAE6E7E7E8E7E9EBEAEBE8E7E7ECECECE8E8E8E7E7E6EAEAE9E9E8E8E8E8E9E7E7E7E9E9E8E9E7E6E8F2F450A1A80B939D12A2AD10A1AB11A2AD10A4AF10A4AD11A4AF11A4AE11A4AF11A7B010A6AF10A7AF13ADB411ABB312ABB213ADB412ACB413ADB514ACB513ABB413ACB411ABB214ABB215A8B115A6AF17A8B017A6AE17A1AC158E9768B2B6D8EDEDEAEBEBE8E8E6E8E8E7E5E4E3EEEEEDF4E8E5E0958EF08D82EF8D82F08B80EE8C80EF8E81EE8F80EC8D7EEC8F7DEB907DED957DED9A7DEC9B7EEA997CEC9B7CEA9D78ECA279EAA078EBA277EAA072E9A172EBA371EAA270ECA673EEA873EBA46EEDA76EECAB6FECAB6CEDAB6AEDAF69ECAF68EBB168E9B368E4B064E3B266D8AB61C29956AF915EBDAD92D6D2CAE1E0DEE4E4E3E2E1E0ECECE6D4EFEC3DA0A041B2AA48B5AC47B4AA47B4A947B6AA48B6AE47B5AC4AB5AA4DB6AB4FBAAE45B3AC389591A3C1BFECECECE5E5E6E2E2E3E2E2E2E5E5E5E7E4E1D5C8B1BE9A60D8A856E4B35CE8B65EEBB85FEAB85DEAB85DECBA5EEAB75DE8B55BEAB85CEAB85DE9B85EE8B65AE7B459EAB95CE9B95CE8B55AEAB85CEBB85CE9B75BEAB85AEABA58EAB958E6B556E9B757EBB958E9B75ADAAD56B28F45B7A886DFDDDAE1DFE1E3E3E3DDDCDCE0E0DFDEDEDEDFDFDEE1E1E1DFDEDFE0DFDFE3E2E1DDDCDDDFDEDEE2E2E1DDDCDBDFDEDDE0DFDFDEDEDEE2E2E1E3E2E2E2E3E2E0E1E1EAEAEAE6E6E6EAEAEAE8E8E8EAEAEAEAEAEAE6E6E7EAE9EAEBEAEBEAEBEBE9E9E9EAEAEAEBEBE9E8E8E8E5E6E5E9E9E9EAE8E9EAE9EAE9E9E9E3E3E4EFF0F09ECBCF12899414A2AD10A1AA11A2AC11A3AD10A3AE0FA2AC10A2AE12A6AF11A5AF11A4AE12A7AF11A7B110A9B212ABB211A9B111ABB210A9B113ACB513ADB313ACB412ACB312ACB411AAB112A9B016A7B116A5AF16A3AC1D929C86C5CAE6F5F4E8E7E4E2E2E0DFDBD6C3BDB2DAD9D6EFEFEEF5E9E5E1968FEF887FEE8B81F18D81EE8F82EC8E7FEF9181EE9080EB8E7CEC907DEB937BEB977AE8987AE79778EA9D79E99E76E9A076EAA177EBA178ECA377EDA575F0A979EDA576EEA775F0A976ECA771ECA96EECAD6EEDAD6DECAC6AECAD6BEFB36EEDB26BEEB469EBB366E9B465E8B668E3B264D2A558B5904EAE986FCBC2B4DBDAD7E5E5E3E6E4E0E1F3F055A8A73EAEA545B4AA46B6AB46B8AE46B9B044B5AD48B5AF46B1AA48B6AC48B7AE45B5AE33969392B8B6E5E6E6E6E5E5E2E2E2E1E1E0E4E1E0D6C4B3BC975FDCAD5CE7B75FE8B85CEDBC5FEAB85CEBB85DEAB95DEABA5DE9B75DE9B55BE8B75BEBB95DE9B75CE9B75BE7B65AE8B65BE9B65AEAB75BE9B75AEBBA5DE9B85BEAB759EABA58EAB958EAB959EAB95BE9B757ECBA5BE5B459CBA24DA88D51CDC5B5E3E3E3E2E1E1DFDEDDE0DFDFE0DFDFDEDDDDE1E2E1E2E1E1DFDFDFE0E0DFE3E2E2E2E1E2D9D9D9DFDFDFDAD9DBE2E1E1DFDFDFDFDDDDE4E4E4E5E5E5E1E0E0EAE9E9E8E8E8EAEAEAEAEAE9E9E9EAEBEBEBE9EAE8EBEBEBEDEDEDE7E6E8E9E9E9EAEAEAE9E9E9E8E7E7E9E9EAEDEBECEAEAE9E7E8E7E8E9EAEAE9E9DEEFF03C98A00D9AA611A2AC11A5AD11A3AD10A2AD0FA2AC11A5AD10A3AC11A4AD10A4AC12A4AC12A5AC11A6AE11A8B112A7B012A8B011A9B112A8B111A7B212AAB314AEB613ACB414ADB513ADB514ACB516ACB415A4AF23969E9BD1D3EDF7F6E7E7E5E3E2DFDCD4C7AF9573A28A68E1DCD4EDEDEBF4E7E3E0938CF18980F28D82F08D82EF9084EB8F80EA8E7FEC917FEB8E7DEC917DEB937AEC987BEC9A7AEA997CEC997CED9A7BEC987BEA9579EA9378EC957AEB9478EE957BEB9277ED9478ED9276ED9576F29F76F4A777F4AD76F1B072EFB16FEBB06BEDB36BEEB469EDB367F1B76CEEB666EAB564E6B461DAAB58BE9448A98C59C1B7A3DEDEDBE2E2DFECF0ECB6DFDE4AA9A345B6AE45B7AD44B7AE45B9B143B7AF43B6AE43B6AE44B8B044B9B044B8B02F999483B0AFE4E6E5E2E2E2E1E1E1E1E1DFDECCC3BE9067DDAB5CE8B95FE7B85CE9B95DE9B85FE8B55DE8B55BECBC60EBBB60EAB95EE8B75DEAB95EEAB95DE9B85CEAB95DEBBB5EE9B85BEAB95CEBB85CE9B758EAB85AE7B558E9B758E9B857E9B758EAB95BEAB95BEAB858EDBD5AEAB95BDDB157B69244B19E77DAD7D2E3E2E1E2E2E1DEDEDEDEDEDEE0DFDEE0E1E1DFDFDFE2E1E1E2E2E2E3E3E3E1E0E0DBDADBDADADADDDDDDE2E2E2E0DFE0DFDDDEE1E0E1E2E1E2DFDEDEEBEBEBEAEAEAEBEBEBEBEBEBEBEBEBEBEBEBEBEBEBEAEAEAEBEBEBE8E8E9EAEAEBEBEBEBE8E7E7EAEAEAECECECEEEDEDEBEBEBE8E8E8E6E7E7F0F3F391C3C80A889312A3AD10A2AB11A4AD11A3AC10A1AB11A4AE10A4AD10A3AC11A5AD12A5AD11A3AB12A4AE12A5AD12A5AE12A5AC12A5AD11A7AF11A7AF12A5B012A8B213AAB213A9B213ABB213ABB414ACB515ABB32A9EA7AAD9DCF2F8F6E5E4E2E8E5E2D3C8B8B9976CB78642BD9D6CE2DDD3E9E9E6F3E1DFDF8C87F0837DEE877EEF8B80EF9083ED9181ED917FEE9380ED917FED9380ED927DEA8E79EC907CEB8F7DEC8C7CEB887BE98579EA847BEB857EEB837EEB807BEA7D79ED807DEC7F7BEB7D79EB7D79EB7E78EA7F77EA8475ED9075F09E75F1AA73F3B471EEB36AEDB368F0B66BEEB364EDB362EDB762E7B35DE2AF59C79A4AA7894FC2B79FE0DFDBE3E2DFF6FBF9A9D9D648ADA647BAB441B6AF41B6AE43B8B041B9B140B9B03EB6AD40B7AE40B6AF2B979374A7A6E2E5E4E3E2E2DFE0DFE9DCD9C8917DD89859EBB961E7B75CEAB95FE8B85DE7B75DEAB760EBBA61E9B85FE8B65FE8B75EE8B75EE9B85EE7B55AE7B75CE9B65BEAB75CE8B759EAB85CE7B358EAB758E8B758E8B75AE9B85AE8B659E7B659EBB95AEBB95BEAB95AEAB958E9B858E5B559CEA54EA98A48C4BBA6E0DFDFE1E1E0DFDFDCDFDEDFE1E1DFDEDEDDDDDDDCE0DFE0E4E4E4E4E3E4DDDDDDDBDBDCDEDEDFE3E3E3E3E4E4E0E1E1E4E3E3E2E0E1DFDEDEDFDFDFEAEAE9ECECEBECECEDECECECEBEBEBEBEBEBEDECECECECEBECECECEAEAEAEAEAEAE5E5E5E8E8E8EAEAE9E9E9E9ECEBEBEAE9E9E8E8E8E8E7E7D9EBED36929A0A97A211A2AC0FA2AA0FA1AB10A4AB10A3AC12A5AF10A2AC10A2AD10A3AC11A3AB10A2AC11A4AE11A4AD11A3AD12A4AD11A3AC10A6AD11A7AE12A5AE12A7B113A9B113A9B113ACB314ACB214ABB2249CA3A9D8DAF4F6F6E8E7E6E9E8E4CFC1B1B79365D09D57D29D50BE9E6CDFDDD3EAEAE8F2DFDEDF8884F2807AEE857CEF887EF08D81EF9182EF9281ED9180EB8E7DEF9181EB8A7CEB887BEA877BEC867CEC857DEC857EEC867DEE867FEF8882EE8882EE8681EE8381EF837FEF827EF18381F18381F17F81EF7A7FEF797FEC787BE97B77EA8173EC9070F3A772F2B16CF0B366ECB263ECB160EDB35FEEB660EAB45AE3B155CDA04AAA8B4DC3BAA3E1E1DEECEBE8F5FDFB8ECBC83DAFA840BCB340BAB13DB8B03DBAB23DB8AF3EB6AD3FB5AD3DB2AB2894906AA09EE5E9E8E3E2E2E7E2E1D9A9A7CA7756EEB263E7B55AEAB75EE9B75FEBB960EAB75EE9B760E9BA61E9B95FE5B45CE8B75EE9B65CEBB95EE7B559E9B75BEAB75CEAB85CEAB95CE9B759E8B559ECBA5DE8B75AE9B75BEAB75CEAB75BEAB85AEBB85BEBBA5BEAB858EDB95AEAB658E7B757DEB156BA9443AB9A6CD4D3CBDDDDDDE0DFDFE1E1E1E0E0E1DFDFDEDFDFDFE0E0DFE2E1E2DEDDDEE2E1E1E1E2E1E3E2E2E2E2E2E2E2E2E2E3E2DDDCDDE0DFE0E0E0E0E1E1E1EBEBEBEBEBEBECECEDECECECEAEAEBEEEEEEEAEAEAE7E7E7EAEAEAEBEBEBE8E8E7E6E6E5E9E8E9E7E8E7E9E8E8E7E6E6E8E8E8E5E6E6F4F5F591C3C80985910F9FA90FA1AA10A3AB0FA0AB10A2AD10A2AC10A2AE11A4AF11A3AE10A4AD12A4AD12A2AD12A6AF10A4AC11A4AC13A4AC11A3AB11A7AD13A7AE12A3AB12A5AE13A9AF15ABB113AAB216AEB4219CA3A1D4D6F0F3F2E5E5E3EBEAE8D4C7B8B99368D6A262E6B369D6A557C09F6FDEDAD1EAEBE9F2E0DDE08883F07C78EF837CF0867DED877FEF8D83ED8D80ED8F80EA897DED8B7EEE8C7FED8A7EEB897EEA867BEE887EEC867EED857FF08980EF887FEE8880EE8580F08482ED817EF28480F28280F08381EE7E7FF18180F07E81F07C81F17C7FED767AEB7576E87A71ED9170F3A86BF0B266EDB260EDB461EAB05DEDB65DEAB65AE4B258CDA351B0965DD0C9B7E8E8E5EFF0ECE5F8F762B9B339B6AC3DB9AF3EB9B23AB7AD3DB6AC3BB4AC39B0A937ADA82B908C98BEBCE7E9E7E0E0DEEBD1D4CB7372E4915EEAB45CE7B55CE8B65EE8B75DE7B85EE8B85EE9B961E8B760E7B85FE7B85EE9B760E9B761E7B45EEBB960EAB75DEAB75BEAB75BEAB759E8B456E8B457EAB65AEAB75BEAB85BE9B65BE9B85AEAB95AE9B659EABA59EBBB5AEAB859EBB95AE9B956DFB152CDA34BA68947C6BEA7DFDFDFE1E0E0DDDDDCDFDFE0E0E1E1E2E1E1E0DFDFE0E0DFE0E0E0E2E2E2E4E4E3E4E4E4E3E2E3E1E0E1E1E1E1DDDDDDDEDDDDDDDEDDE3E3E3EBEBECECECEDEAEAEAE9E9E9E9E9E8E9E8E8E7E7E7E8E8E8E8E8E8E9E9E8E8E9E8E8E7E8E8E7E8E8E8E8E5E5E5E6E6E6E9E9E9EAE9E9DCEDEE37919A08919E0D9CA60E9DA60E9CA811A0AC0F9EA911A1AB10A1AD10A1AD12A4AE11A4AE12A6B011A4AD12A6AE12A5AF13A4AD12A1AA15A7AE13A7AE15A7AE14A5AE14A6B014A8AF14A7AF18ACB4199CA38FCCD0F2F8F8E6E4E3ECEBE9D5C7B7BA946BDCA66CEAB372EBB770DAA95FC0A172DFDBD2ECEDEAF3E1DEE08985F3817EEF817AF0847AEF867EEC857DED897FED8A7FEF8D80EB897EEE8D80ED8B7FEC8A7EEE8A7FEE887FF08982ED8581EA827DEF8881EF8580ED837FEE8280F08481EE8280F18280F0817FF28381F07F7FEF7C7DEF7C7DEF7C7EF17C7FEF767DED707BE76D72E67A6BF19F6CF1B065ECB060EBAF5FEAB25EEDB65EEDB960E2B35CCAA253B29B6DD9D6CCE8E8E5F6F6F4BCE5E440ACA73DB7AF3AB3AA3AB5AB38B4AA37B1A93AB3AD2DA49F4F9D9AD5E3E0E3E3E0EAE5E4DD9FA6D2645CEFA764E9B45AE8B65CEAB85EE8B65DE7B95FE9BB61E9B860E9B95FEABB60E9BB61E7B860E7B661E7B55FEAB65FE4B15BE2B161E3B870E7C37FE8C584E5C280E4B76BEAB45CEAB65AE9B75AE8B759EBB95BEBB95BE8B859E8B759E8B658EAB656E9B855E6B555DBAD51B5903EAE9D73DCDBD6E1E1E1DDDEDCDFDFDFE0E1E0DEDEDDE0DFDFE0E0E0DEDFDFDEDDDEDBDBDBDFDFDFE0DFE0E0E0E1DEDEDFE0DFDFDEDEDEDFDFDFDEDDDEEBEBEBEEEEEEE9EAEAE8E8E7E9E9E8E9E9E8EAEAEAEBEBEAECECECEBEBECEBEBECEAEAEAE7E7E7E8E7E8E9E8E9EAEAEAE8E8E8F3F4F297C6CB0A808B109CA60D9CA60E9CA7109DA90F9CA8109FAA11A1AA11A1AB12A2AB109FAA11A0AC12A3AE12A3AD12A5AD13A7B012A3AC0C9BA40C98A20F969E14969E16979F1598A01098A10D9AA30D959E6BB8BDEEF8F7E8E7E5EAEAE8D9CABCB88F66DEA76FEDB379ECB474ECB771DAAA63C2A477DFDDD4EDEEEAF3E1DEE08886F17E7AF1837CEF837BF0857DEE867CEB837AEC857CEC877DEC887EEC8981EE8982ED8981EF8C83EE867EF18882F18782ED837EF08681F18681F08480F08481F18581F08381F18280F28381F28381F48081F47D80F07C7DEE797BEE787BEF767BEF737AED6F78ED6E78E4706BEF956AF4B168ECB05FEDB663E9B25EEEB960EBB960E1B35DC09B53BFAE8EE2E1DCE8E7E5EEF9F87BC4C038AEA639B2A839B1A837B5AC35B2A936B3AE2899958BBEBBE6E7E4E4E5E1EDD5D5CF6B76E47862EFB264E5B359E8B55DE8B75EE8B55EE9B85EE9B95FE9B65FE9B85FE7B75FE7B860E9B861E9B962E5B461DEB36CE8CA97F3E1C1F5ECD8F7F1E3F7F2E6F8F3E5FBF3DCECCD95E6B25DEBB85CE9B559EBB95AEAB85AE9B75AE9B759EBB85AEBB856EBB956EAB956E0B251C9A046A68B4DCBC7B7E0E1E1DDDDDCE4E4E5E2E2E2E1E1E1DFDFDFE1E1E2E1E0E1E4E4E4DBDCDBDFDEDFE1E1E1E1E0E0E3E2E2DFDEDFDCDBDCE2E2E2E1E0E1EBEBEAECECEBE9E9E9E7E7E7E8E8E7E8E9E8E8E8E7E9E9E9EAEAEAE9E9E9EBEAEBEAE9EAE7E8E8EAE9EBE9E9E9E9EBEAE9E8E8E7F2F24797A0078B960F9CA60E9AA60C99A30F9DA80E9CA70E9DA7109EA7109FAA12A1AC13A1AC11A0AB12A1AC17A7B112A3AC119AA12D9EA656AFB37BC4C894D2D6A5DCDFA9DEE0A3DBDD8FCFD36ABABF61ACB1D6EDEEEEECEBEBECE9DED2C4B99069DA9F6AEDAF79EDB079ECB173EBB572D8A863C1A378E2DFD8EDEEECF4E5E1E08B88F07C7BF0807CEE827BEF837CEE837DED8179ED807BEC817DEC867FED867FEF8882F1918BE68B86E38884E58A88E48A86E28B87E38C88E48B87E48A88E28988E48D8CE48C8AE58886E68583E98080EA797AF27A7EF47B7DF27A7CF0777AF17679F07577F07177F0717AEE6F7AE46E6CEF966EF4B66AECB461ECB55FEFBA61EDB961E9B861DAAD59B6975ACEC5B2E0E1DEEEEDEAC7EBE943AAA335B0A635B0A835B3AC34B2AC2FAFAB369998BDD8D5E7E8E3EFEDEAE4AEB2D45C64EE8D6AEEB662E7B55BE7B55CE8B55EE8B45EE9B65EE8B65EE9B65EEAB760EAB960E9B95FEAB864E0B267E3C390F3E5CDF2EFE7ECECEAE7E8E8E5E5E6E4E4E5E8E7E7F2F4F2FAF4DFE4BB78EEB95FEEBA5DE9B758EBB95BEAB758EAB757E9B455EAB755EBB954EAB751E9B955DDAF52B79242B6A784DDDDDBE1E1E0DEDEDEE4E3E4DEDEDEE0E0E0DEDEDEE1E0E0E3E3E3E1E1E1DFDFDFDFDFE0E1E1E1E1E1E0DFDFDFDDDDDDE0E0E0DFDFDFEAEAEAECECECEBEBEBEAEAEBE8E8E9E8E8E7E9E9E9E7E7E7E9E9E9EAEAEAEAEAE9E7E7E7E7E8E6E8E9E8E8E8E7E6E7E7F2F1F1B5D7DA13808A0D97A20C9AA50D9AA50E9CA60E9CA70E9BA60E9CA80F9CA80F9DA712A0AB11A0AA109FA815A5AF1398A23CA2A995CFD1D5F0F0F0FBF9F6FCFBF3F6F4F4F6F5F4F7F6F6F7F6F5F8F7EFF5F6EBF4F5E8E9E9EAEAE8E7DFD3BC936FD4955FEBA771EAA774EBAA75EDB075EAB273D9A663C4A57AE3DFD9F0F1F0F7E8E7E18F8EF38381F1837FF2827DEE817CED7F7AEF817BEE817DED807DEC827CEC8B85D6938EA17E7CDCC0BDF4E1DEF4E2DFF9E5E3F7E8E5F9E9E6F8E7E4F8E7E5F7E6E5F9E8E8F9E8E7F6E3E1F3DAD9EECBCAE6B1B2E29093E1797BEA7375F37779F27678F07477F27479EF7279ED717AEE727BE5726FF09D6EF1B666EBB45FEEB65FEEB95FECB960E6B55CCA9E4DB9A274DAD6CFE6E5E3ECF6F573BFBB2EA9A334B1AB32B1AB31B4AF25A5A259A6A7DBE7E3E6E7E3F3E8E7D6828AE16268EC9468EEB662E7B35BE8B55CE8B65DE8B65EE7B45DE6B45BE7B45DE8B65DEAB85CEAB85FD7AA63E6CFABF5EFE4EBEBE9E2E3E3E1E1DFE3E3E1DFE0DFDFE0E0E1E0E0E5E5E4F7F8F1F1DBB3E6B360EFBA5DE8B457EBB657EBB857E9B756E6B253EBB657E9B753EBB854EEBB57E6B457C99D48A98F5AD0CCC1DEDFDEDBDADBE2E1E1DFE0DEDCDBDBE1E1E1E1E1E1E0DFE0E1E1E2DFDFDFDEDEDEDFDFDFDEDFDEDFDFDFE0DFE0E1E1E1DCDCDCEAEAEAEAEAEAE7E7E7EAE9E9E9E9E9EBEBEAEAEAEAE7E7E7EAEAEAE8E8E8E9E9E9EAE9E8E8E7E7E7E7E6E8E8E7E9E8E8F2F9F86BADB3088793109CA60E9CA50E9BA40E9BA50E9BA60E9CA60F9CA5119EA8109CA6129EA7119DA6169FA922959E78BCC0DEF4F5F8FAFBF2F2F1ECECEBE8E8E7E5E4E2E2E3E1E6E6E6EAEAE9E7E6E6E6E6E6E8E8E7E7E7E8ECE6E1C39F83CD8B5CEBA370ECA673ECA874ECA974ECAD75ECB274D9A565C1A178E3DED8EFF0EFF4E7E5DF8F91F08281EF8380ED7E7BED7D7AEF807BF0817BEC7D79EA827ED58C899381834A7077285962C5D3D4FAFCF9F4F8F6F4F5F4F3F5F4F3F6F4F4F6F4F4F7F4F5F8F5F4F7F5F6F8F6F6F9F6F7FAF6FAFDFAFEFDFAFCF1EEF1D2D3E39FA1E17578EE7276F17478EF7379F2777EEF767DED777DEB727AE87A70F3A76DEDB560EDB65EF0BA60EEB85DE8B65BDBAC51B7944DCBC1A9E2E2DFEFF0EEB1E0DF31A4A32FB0AF2EB0AD2EB4B0259F9E85BBBBE9ECE9EDEDEBECCFCFD46873E96D70EF9D69ECB35DEBB45DE8B25BEBB861E7B35EE7B35CE9B65CE9B55EEAB55EE8B45CD4A85BDEC6A0F1EFE7E4E4E4E2E1E1E0E2E1E2E3E1DEDEDDE1E1E1DFE0DFDDDDDBE3E3E2F0F0EEFAF3E1E4BA79EAB359E9B357ECB558EAB556ECB757E9B453E9B757E9B655EAB554EDB856E8B656D8A950AD8B44BCB298DEDEDEE4E3E4DFDEDEDEDCDDE1E0E0E2E1E1E0E0DFDFDEDFDEDFDFDEDEDEE1E0DFE1E0E0DDDCDCDFDFDEE3E3E4E1E0E0E3E3E3E9E9EAE9E9E9E7E7E6E5E5E6E8E8E8E9E9E8EBEBEBE9E9E9E9E9E9E7E7E7E9E9E9E8E8E8E7E6E7E7E7E8E4E6E6EBEAE9D5EAEA2B8C940D94A10F9AA70F9AA40E9AA40E9CA70F9DA90C9AA50D9BA40F9AA41099A4129AA5189BA8147F8D7CB1B8F1FBFAECECEAE7E7E7E3E4E4E5E4E5E9E9E9E5E5E5E3E3E3E7E7E6E8E8E9E7E6E7E6E5E7E7E7E9EDECEAD3B8A5C7865DE79F6FECA375EAA174EBA574EBA773EDAA75E9AB71D59E60C1A078E2DDD6F0F0EFF5E9E6E08F8FF28482F08683EE837FEF837EEF817CED807BE28885A5828457798126737F1A73811F626DB4C6C7EBE9E8E8E8E8E7E6E6E8E7E7E9E8E7E9E9E9E9E8E8E9E9E8E6E5E6E7E5E6E6E6E5E8E8E6EDECEAEAE9E7F0F0EDF7F8F5FDF9F7F0CCCDDE8489ED7479F2787EEF757DEF777FED767DEE767CE86F75E7836BF2AF68EDB65DEDB55BECB458EAB458E4B355C89D47BAA578DEDBD4E8E8E4DDF4F352B3B228AEAD2FB4B12EB5B32A9A9AA9CDCCE9E9E5F1F2F0E3AEB2DF6470EA7173EE9F68EEB661E8B05CE9B25DE8B15CE9B15EE9B25FEAB55FE9B55EEAB45DE1AE5BCEB07FEDE7DEE2E2E1E2E2E2E0E0E0E4E5E4E1E2E2DEDEDEE1E1E1DEDEDCDDDCDBDFDEDEE4E4E4F6F6F1F0D7AEE5AE5AEAB258EAB155EAB555E9B456E8B354E8B557EAB758EBB556ECB755EEBA58E4B255BF9643AE9A6DD7D5CDE0E0E0E0DFDFE2E0E1DFDFDFE0E0E1E0DFDFDCDCDCDBDADADDDCDCDFDFDFDEDDDEDEDDDEDADBDADFE0E0E3E4E3E6E6E5E9E9E9EAE9EAE9E9E8E9E9E9E8E8E8E8E8E7E8E9E9E9E9E9E7E7E7E8E8E8ECECECE7E7E7E7E7E6EAEAEAE6E5E6F5F4F39DCACE0C828D129AA7119AA70E9BA50C98A30E9BA40F9DA70D9AA6109BA61099A41097A1179CA815889A256373D1DCE1E6E5E5E3E3E2E7E7E7E7E7E6E7E7E7E6E5E6E4E4E4E6E6E6E6E6E6E5E6E5E4E3E4E4E3E4ECECEBE6D5C9C38A69E59A70EBA077ECA278EDA377EDA677EDA773EDA873E9A76ED69A5DC19C74E0DCD3F0F1F0F7E9E8E0918FF28481F08581EE8681EC847EEE8883D38F8D797E822F74801F7D8C1E7E8D1B758420626CB2C4C5E9E9E7E4E4E2E4E4E3E6E6E6E7E8E7E3E3E4E7E7E8E7E8E7E5E5E5E6E6E6E6E6E4E6E6E5E6E5E4E8E7E6E9E8E8EBEBEAF0F0EEFAFAF8F8E6E8DF9497EB787BF57C80EF767CEC747AEC747AEE747CE56F70F0986DF3B562ECB259EDB459ECB457E7B356D9A94EBA9859D4CBBBE4E5E0F0F6F486CCCB25AAA92CB6B426AEAD3A9C9CC4D9D9E7E6E3F4F0EEDA8E95E6636FE66E6FEE9C69ECB261EAB15FE9B05DE9B25DEBB35FE9B15FE9B35FE6B25EE8B360CDA35EDDCFB7E8E7E5E2E2E1DCDCDCE1E0E0E3E3E3E0E1E0DFE0DFE1E0E1DCDCDBDDDDDDDFDFDFE2E2E2ECEDEBF9F0DBE5B870ECB258EAB255EAB553EAB555ECB758E9B556EBB658ECB659E9B454EEB956E8B655D3A64CAB8C4AC8C0AEE1E1DFE0DFE0E0DFE0DEDEDEE1E1E0DEDEDDE1E1E0DBDBDBDCDCDCDFDFDEDFDDDEDFDEDEDEDEDDDFE0DFE1E1E0DCDCDCE8E8E9EAEAEBEAEAEBEAEAE9EBEBECEAEAEAE9E8E8E7E7E6E7E7E7E9E9E8EBEBEBE9E9E8E8E8E7E8E8E8EBE8E9EFF6F555A1A8088B981199A60E97A40E9AA50F98A30D99A50D9BA70E9AA8139DA91097A31599A51A91A202576E7C9CA9EEEFF0E2E1DFE5E5E5E6E6E6E4E4E4E8E8E8E8E8E8E9E9E9E8E8E8E8E8E8E7E7E6E7E7E6E5E6E5F0E8E2CA9D86DC9572EBA07AEA9F78EDA37BECA279EDA378EDA374EBA571E9A66DD5985CBF9971E1DCD3EFF0EDF6E6E5DF8D8CF18181F08481EF8380EE8A88C591925D7D83227A871D82911E82911E7F8F1D7889216470B2C4C7E6E7E5E5E5E4E4E4E3E4E4E5E6E7E7E4E5E5E4E4E5E6E7E6E6E6E5E7E7E6E6E6E5E6E7E6E1E2E2E3E3E2E4E4E5E7E7E8E8E7E6EAE9E6F6F7F5FAECECDF9193EF7A7DF0787CED757AED737AEC7078EC6E79E3776AF4AB67EBB258EBB258E9B257E9B357E3B055C2994DC8B99CE1E2DEEFF0ECBAE5E42EA9AA2CB9BA22ABAB4C9F9FD5E0DFE7E7E5F4E7E7D47882EC6673E76C6FF0996AEFB463EAB15EECB45FEBB45FECB461EAB15DE9B15FE8B35FDFAD5CC4A676E6E1D8E5E4E3E2E1E1DFE0DFE2E2E2E1E1E1DFDFDFDEDDDDE2E1E1DDDCDDDEDEDEE1E0E0E0DFE0E4E3E3F8F6EFEBCC9BE4AC56ECB458ECB556ECB657EBB657EAB555E9B555EAB558EAB557EAB553EBB857DFAF53B68E40B8A784DDDCD8DEDDDEDDDDDDE3E2E2E1E0E1E0DFDFE3E2E3DDDDDDDDDCDCE0DFE0E1E1E2DBDBDBDCDCDDE1E1E2DEDEDDDADBDBEAE9EAE8E7E8EAEBEBEAEAEBE9E8E8E8E8E9EBEBEBE8E8E8E9E9EAEBEBEAEBEBEBE7E7E7E8E7E7E7E7E7EFEDEBCCE7E82189930E95A30F99A50F9BA60E98A50F98A40E9AA60C99A30F9BA60F9AA51197A2168E9C09677E205A6FC5D3DAE9E8E8E3E2E1E4E3E3E3E2E3E2E2E2E6E5E5E4E4E4E4E5E5E6E5E6E4E3E3E7E7E6E8E9E8EFEEECD9BCADCE8C6DEBA17EEAA07DECA07FE99E79EBA179EBA278EDA377E9A270EAA570D6985EBE9770DED7D0ECECEAF4E2E0DD8687F07C7DF1817FEE8886BB8F904E7D8423808E2184941E83921F84931F83921E7C8D256A75B4C7CAE7E7E6E4E5E5E4E4E4E4E3E3E8E8E7E4E4E4E4E4E4E6E6E5E7E5E6E6E6E6E3E3E3E3E3E4E1E2E1E4E4E5E4E4E5E3E3E3E3E2E2E8E7E6ECEAE9F9FAF7F3D9DAE18182F2797CEF747AF0747AEF7178EC6D79E46C6EED9567F2B55EECB259ECB45AEBB45AE8B559CEA250C1AB82E0DFDAECEBE9DBF3F145B2B225B6B71CA1A35FA8A6DDE4E2E4E6E4F2DBDCD86A76F06575E86870EE916AEFB263ECB562EBB260E9B05FE9B15FE9B05EE8B15FEAB662CA9B50C7B291EAE9E5E0DFDFE0E0E0E0DFDFE0DFE0DEDEDDE1E0E0DFDEDEDDDDDDDFDDDEDFDFE0E1E0E0E2E2E2E2E1E1EDEDECF6E8CDE4B166ECB155EBB355E8B154ECB557ECB558EBB457E9B356ECB757ECB655EBB754E5B353C79A44AD935ED7D2C8E3E2E2DCDCDCE2E1E1E1E0E2DFDEDEDFDFDFDEDEDFDADADADFDFE0E0E0E0DBDBDBE0E0DFE0E0DFE0E0E0DFDFE0EAEAEAE9E9E9E9E9E9E9E9EAE8E8E7E5E5E6E8E8E8E8E8E8E9E8E8E7E7E8EBEBECE7E8E8E6E7E6E7E7E7F5F7F593C7CB088390119BA80F9AA60E98A50F97A40D98A30D98A30D97A20F99A5109AA51996A40E738A04556E58808FE5E8EBE5E4E5E5E5E5E5E4E3E5E4E3E3E3E2E6E5E6E7E7E6E6E6E5E3E3E3E6E5E6E7E6E7E9E9E9EFE2DBCA937CE79B7CEDA281ECA182EDA182ECA17FECA27BEDA47BECA379ECA474E9A671D5965FBE9671E0D8D1EFEDEBF4E0DEDC8484EF7C7AEF8482BD8B8D497A8120828E2388962083931E83921F85932087931F818F256B76B4C7CAE8E7E7E8E8E8E6E7E5E4E4E3E4E5E4E4E5E4E4E5E4E4E5E4E5E5E5E5E6E5E4E4E5E5E5E7E6E6E6E4E4E4E6E7E7E6E6E6E5E5E4E4E4E5E6E5E5EEEDEBFFFDFCE7B1B3E77176F2747BF07279EC6E76EF7178EC6F74E9836BF3AF62EBB056EBB45AEBB559EAB45AD7A753BC9E68DDD8CCE8E8E6EDF8F75FBDBC1EADAF199A9A67A7A7DCE2E0E7E9E7F0D3D6DB636FF36877EB6A75EE8B6DF0B266E9B05FEAB15FEAB160ECB363EAB160E8B15FE5B15FBE9350CABBA2E8E7E6E2E2E2E1E1E0DEDEDEDFDFDEDEDFDEE2E2E2DEDEDDDDDDDCDDDDDDDCDCDCDDDDDCE0E0DFDEDFDEE4E4E5FAF7EBE7C086E9AD53EBB254EBB455EBB556ECB658ECB657E9B355ECB655EBB555EAB654E9B755D2A44BAD8A47C9BFAADFDFDFDFDEDEE2E1E2E0DFDFDFDFDFDEDFDDDDDDDDE1E1E0E1E1DFE1E1E0DFE0DFDBDBDADCDCDCDFE0DFDAD9D8E7E7E7E8E8E8EAEAEAE9E9E8E6E6E5E9E9E9E6E6E6E9E9E9EBEAEAE9E9E9E8E8E9E5E6E6E4E5E4E7E6E5EDF8F751A1A7068D9A109BA70E9AA50D97A30E97A30E97A50F98A50E96A31099A61699A80D788D0F6A850D536B9FB6C0EDEEEDE6E6E5E5E5E5E6E6E6E7E6E7E6E5E5E5E5E5E5E5E5E5E5E5E2E2E2E7E7E7E4E5E6EFECEAD7B3A3D78D75EB9D80EC9E81EC9D81EC9F80EBA07EEA9F7DE99F7AECA37BE8A174E7A470D59761BF9773E1D9D2ECEBEAF2DDDCDA8180ED7E7CC388894B757D20808E2086952084932186952087951F86932188941F8390266E78B4C8C9E8E8E5E6E7E6E5E6E5E3E4E4E5E5E5E4E4E3E5E4E3E2E3E3E5E6E6E9E9E9E6E6E6E6E6E6E6E6E6E1E1E1E4E4E4E4E4E5E3E3E3E8E7E7E5E5E6E7E6E5F3F2F1F7E4E5DF7E82F27278F17377EE7075EE7176EE7177E5746BF2A566EDB259ECB45AECB45AEAB55ADFAF57BF9D5AD5CBB9E5E5E3F3F9F680CCCB1CA4A61696966FACABE0E4E1E9EDEAEECED2DE6271F26978ED6B78EA7F6DF1AE66E9B05DECB160EBB162E9AF63EAB162E9B261E2AF60BA9356CEC3B0E6E6E4E2E2E1DFDFDFDDDDDDE0E0DFDFDFDFE1E0E0DDDDDDDBDBDCDEDEDEE0E0DEDEDEDEE1E1E2DFDFE0E0E0E0F2F2EEF1D9B3E5AA58EFB357EBB456EAB355ECB756EBB555ECB656EBB554EDB755EDB754EBB754DFAD51B98E41BAA888DBDAD9E0DEDFE1E0E1DEDEDDDFDFE0E1E1E1E1E1E0DFDFDDE3E2E3E1E1E1E1E2DFDDDEDCDFDEDEE0E0E0DAD9DAE9E9E9E8E8E7EAEAEAE9E9E9E8E8E8EAEAEAE6E6E6E9E9E9E9EAEAEAEAEAE9E9E9E6E5E5E3E4E4ECEBEAD1E9E92388910B95A20B96A30C96A30E96A31098A30F97A31299A50F96A2169AA81283960B6A840A637D2E677AD3DDE3EBE9E9E8E8E7E4E4E3E8E8E7E5E4E4E3E3E2E3E4E2E4E4E3E2E1E0E7E7E6E7E7E7E9EAE9EBDCD4CD8E78E7967CEC9A80ED9C80EC9B7EEF9F81EC9D7EEB9F7FECA27EECA37DEAA479EAA875D89966C19877E1DAD4EBEAE9F1DCDBDA8081D683845E787F1E7D891E86941D83921F84941E84931F8794208B982089951F8590266F79B5C8CAE9E9E7E4E4E5E3E3E4E4E5E4E7E8E8E3E4E3E3E3E3E6E7E6E5E5E5E6E6E7E4E4E4E5E5E4E7E7E6E2E2E4E4E3E4E4E4E5E3E4E3E5E5E5E3E2E2E3E2E2EAE9E7FBF7F7E7A6A8E86D73EF7276EF7377ED7176EF7278E86E70EE9668F1B761ECB55CEFB75DEDB85EE5B45BC29C53CDC2A7E4E4E1F0F4F09AD6D61DA1A214929474ADAEDFE3E3ECEEEDEFCED0DF6570F06976ED6A79E7726CF1A66AEAAF5FEBB160E9AF61E8AD62EAB162EAB465E0AE60B79157CBC1B2E5E5E4E2E2E1DFDFDFE0E0E1DEDEDEDFE0DFE0E0DFDFDEDDE1E0DFE1E1E0DDDDDCE0E0DFDEDFDFDFDEDEDFDEDEE9E9E9F8EBD7E4B16BEEB258EDB659ECB656EAB454EAB454EBB656EAB453ECB654EDB656EBB654E8B455C79844B29969D9D6D2E1E1E2E0DFE0DFDFDFDDDCDCDFDEDEDEDFDFE0E0DFE1DFE1DFDFDFDEDEDDDFDEDEDFDFDFDFDFDEDFDFDEE8E8E8E7E7E7E8E8E8E7E7E7E8E8E7E7E7E7E9E9E9E8E8E8E9E9E9E9E9E9E8E8E8E9E8E8E6E6E7F4F3F2A8D1D40C808C0D96A30E98A40D96A30E97A30F96A20E96A20E94A01298A5158F9F0C6F8616708B065871698F9DEBEEEFE7E7E5E6E5E5E5E4E4E6E5E5E4E3E3E3E2E2E6E6E6E6E6E6E6E7E4E4E4E4E6E6E5F2F0EBD8AFA2D8856EEC957CED987FEC987EEB997EEA9A7DED9E7FEDA07FECA27EEAA07CE9A27AEAA979D89A69C19A7BE3DCD6EDEDEBF2DDDCD2898A887E84247C871F8A96218B981E8895218896208895228A971F8895228C971E8390266F79B6CACBE9E9E7E6E6E6E6E6E5E7E7E6E4E4E4E6E6E4E4E4E4E4E3E3E4E5E4E7E7E8E5E5E6E5E6E6E6E6E6E7E7E7E5E6E6E3E3E3E5E5E5E4E4E4E3E2E2E6E5E5E6E6E4F4F5F2EFCACAE47377F37579EE7276EF7578EE7379E86D74EA8B6AF1B263EAB35AECB55BECB55BE7B359C99F52C7B795DEDEDAEBEBE7B0DFDE22A2A311909275AEB0E1E4E3EDEFEDEFD0D1E06671F36A76F06C79E66C6EEE996BEEB264E7AD5DE8AE61E8AF64EBB363ECB568DFAC5FB58C4FC8BCA7DFE0DDE0E1E0E0E2E1DFDFDFDEDEDEDDDDDDDFDFDFE0DFDFDFDFDFDDDDDDDFDFDFDCDCDCDEDEDFDDDEDCE2E2E0E5E6E5F7F3EAEAC48DE8AB54EBB257EBB357EBB457ECB656ECB657EBB355ECB557ECB657EDB753EAB756D2A249AF8E4DD0CABDE1E0E1DBDBDCDCDCDDE0DFDEE0DEDFDDDCDCDFDEDEDCDBDCDFDFDEE1E1E0DFDFDFDDDDDEDDDDDDE3E2E1E9E9E9EAEAE9E9E9E9E7E7E7E7E7E6E7E7E6E8E8E7EAEAEAE9EAEAE5E5E5E7E7E7E9E9E9E8E8E8F8FBF971B1B602808E0E95A30C94A10C94A00E97A30E95A10F94A11197A61797A60D7A8F0F6C87156D8A0F546EA5BBC4EBEBEAE4E5E4E9E9E9E6E6E5E6E5E5E8E8E7E6E5E5E8E8E7E7E7E7E8E9E8E4E5E5E6E7E4EFDFD7CF8675EC8C77EB8F7AED957FED977FED987FEC9A7EED9C7EEC9D7EEB9D7DE99F7CE8A079E8A679D4976DC3A28AE9E5DFEDEEEBF5E5E4A490923A7A861C88971E8A971E8A97208C98208A971E8794208A971E8995208B961C8390236F79B3C8C9EBE9E9E5E6E5E4E4E4E6E6E6E6E6E6E7E7E6E4E5E4E3E4E4E4E4E4E2E2E2E5E4E5E6E6E6E5E4E4E4E4E4E3E2E3E1E2E2E2E2E3E7E7E7E5E4E4E5E4E5E4E5E4EEF0EEF6E1DFE07B7DF47779F07678EE7779EF7479EA6F74E8846CF2B067ECB35BECB35CEEB65DEAB65DCFA452C5B088DFDDD7EBE9E8BFE6E529A6A810939669A8A9DDE1E0EAECEAF2D6D7E06A74F36B77F06D7AE76871EA886AF0AF65EAB060EAB164EAB265E9B163E8B164DEA95DB88C49C0AF91E0E0DCDEDFDEE0E1E0DADBDBDDDCDDDFDFDFDDDDDEDFDFE0DCDCDDDDDEDEDDDDDDDBDBDBDFDFE0DBDCDBDFDFDFE1E0E1F2F1ECF1D9B4E5AB5BECB058EBB359EAB457EAB358EBB357EBB557EAB356EBB455EAB553E5B152DAA94EB58F44C5B89DDFDDDDDFDFE0DFDFDEDEDDDCDEDDDDDAD9D9DCDCDBE0DFE0E1E0E0DEDEDDDEDDDCDBDADADDDDDDE0DEDFEAEAEAEAEAEAEBEBEBEAEAE9E8E8E7E7E7E7E8E8E8E8E8E8E8E8E8E8E8E8EAEAEAE6E6E7E9E8E8E9F6F541969E0588970D94A20C94A10D94A10E96A20E94A10F94A11398A512889A0D6F8713718B0D64802A6377D0DDE0EAE9E7E5E6E5E7E8E7E6E6E6E6E6E6E6E6E5E6E6E5E8E7E7E4E5E4E7E7E7E6E5E5F1EEEBDDB1A9D97A6DF18E7DED907DEA8F7CED947CED967FEC977CEB977BEB997BEC9A7CEA9C7CE9A07AE9A57DC99374E4D2C7EDECEAEBEBEAECEDEF598B911D85921F8E9D1C8A981D8B98208E9B208E9B1D8B981C8A97208E991E8C971C8792227279B4C9CAE9E8E7E5E6E6E4E4E4E6E5E5E3E3E3E4E4E4E6E5E5E3E4E4E6E6E7E3E3E4E4E5E4E3E3E3E5E6E5DFE0E0E5E5E6E6E6E6E5E5E3E6E6E5E6E6E5E3E2E3E2E2E1E8EAE8F7E8E5E28584EF7476EF7879EE7777F17678EC7375E7806CF4AF69EDB45EEEB45FECB45CE9B45AD1A350C1AA7FDEDCD5E9E7E6C9EAE931A9AB1096995CA1A4DBE2E4EAECECF5DDDEDF707AF06876EE6A77EC6975E47568F1A96AEAAF5EECB263E9B063E7AE61E5AD60E3AC60C5954BB69D73DDDBD3DFE0DEDFDFDFDCDDDCDDDCDBDDDDDDDEDEDEDEDEDEDCDCDBDCDBDCDADADADBDBDBDFDFDFDBDBDADDDCDCDFDEDEE8E9E8F6E7D0E4AE67ECB159EBB55AE8B355EAB356EBB357EBB556EBB655EAB455E9B355E9B355E4B054C09643BBA77EE0DFDBE1E0E1DEDEDDDBDBDBDAD9D9DADAD9D9DAD9E0E0DFE0E0DFDFDFDFDDDCDAE0DFDEDFDEDEDBDBDBEAEAEAE7E7E7EAEAEAEAEAEAE8E8E7E8E8E8E7E7E7E8E8E7E8E8E7EBEBEAECECEDE4E4E5EDEBEBC9E3E61E8390098E9C0B94A00D95A10D94A20D96A30F95A10D949F1594A20C758C106F8915718C0859755C8492E8ECECE8E7E7E7E7E7E7E7E6E4E5E5E4E4E5E5E5E5E5E4E3E9E7E8E5E5E4E6E6E4E9E9E8F2E3E0D38782EA8278EF8B7BED8E7DEB8E7CEB917BEB947DE9937AEB957BED9A7DEB9A7CEA9A7CEBA07EDE997AD6B2A1F1EDEAE7E7E5ECEBEBDEEEEF398C94198A981D8D9B1D8F9D1F909E1E919D1E939C1C909C1B909A1F939C20949D1A8B9421747AB4C9CBE8E7E7E8E8E7E7E8E6E6E6E5E3E3E3E4E4E4E8E8E8E4E4E4E5E4E6E4E4E3E3E4E2E4E5E4E5E5E5E4E4E4E6E6E6E8E8E8E7E7E6E3E2E2E4E4E4E3E3E1E1E1DEE4E5E1F6E9E5E28C89ED7474F07A79EE7777EF7879ED7779E7806CF0AA65EFB360EEB35FECB35CEAB35AD5A451C3AA7EDEDCD6E7E4E3D0EBEB37ABAD0F989B4B989CD2DCDDE6E7E8F6E5E7DB7881EF6675EE6A77EF6C77E76D6EEB966BEFB468EAAF60E8AE60E6AC5FE9AF62E8AF61D49F51B28D52CCC3AFE2E2DFDEDEDEDEDFE0DDDDDDDDDDDDE0E0DFE1E1DFE1E0DFDDDBDDDCDCDEDBDBDBDCDCDCDEDFDFDEE0DFDBDCDCE0E1E0F5EEE1E5BA7EE8AD55ECB55BEAB457EBB456EBB455E9B352ECB656EAB455EAB455EAB455E5B152CA9C45B39964D9D5CDDEDEDEDADAD8DDDDDDDEDDDDDEDDDCDDDDDCDFDFDEDBDBDBDDDDDDDEDEDEE1E1E1E0E0E0DEDEDEEAEAEAE9E9E9EBEBEBEBEBEBE9E9E9E8E8E8E7E7E8E7E7E7EAE9E8EAEAE9EAEAEAE6E6E6F3F4F3A5CED30A7B890B909F0B929F0C95A10B92A10D93A11096A21397A41084980C6E8812708B16718C0C536E90A9B5EEEEEEE7E7E6E5E5E5E6E5E4E4E3E4E6E6E5E5E6E6E7E7E7E7E7E7E8E7E7E4E5E3EDECEBE5C1BED67670F38A7FF08D80ED8C7FEC8E7EEB907DEA927DE9917AEE997DEC997CEA997BE8997BEA9C7FD29882ECDCD4ECECEAE4E4E3EFEEEDDBEEEE378F97188C9C1C8E9C1C929E1D95A01D939E1D959F1A939D19939C1C959D1C959C188D9521747CB5CACBE8E7E7E7E8E7E7E7E6E4E4E3E5E5E3E6E6E6E6E6E6E5E4E3E7E7E7E4E4E3E5E5E5E2E2E2E1E1E1E5E5E5E5E4E4E2E1E2E8E8E7E4E3E2E2E2E1E4E4E3E2E1DFE4E4E1F6E7E3E18D8BEE7575EE7878F07A7BF0787AEE7879E9836FF2AB6AEAAC5CEBAC5DEEB15EECB35ED6A553C5AC81DEDDD6E6E4E3CFEBEC38A9AD129B9F359193C3D6D6E7E5E4F6ECEDDE8992EF6672F16F7AF06F78EC6D75E67B6AF1AA6CEAAE61EAAD63E6AB60E7AD5FE7AD5EE0A959BD8F47B39B75DAD7CFE1E1E2DBDCDCE1E0E0DDDCDCDFDFDFDDDDDBDFDFDFDCDCDCDCDCDCDFDEDEE0E1E1DFDEE0DDDDDDDDDDDEDDDDDDF1F0EAEDCD9DE6AC57E9B057ECB558EBB555EAB354EBB555E7AF53EBB456E8B254EBB556E7B252D6A44BB08E50CEC6B6DCDCDCDCDCDBDFDFDEE0E0E0E0E0DFE1DFE0DEDEDEDADAD9D9D9D8DEDDDEE0DEDFDFDEDEDDDDDCECECECE8E8E7E6E7E7EAEAEAE9E8E9E9E9E9E6E5E5E6E7E6E7E7E7EAE9EAEBEBEBE6E5E5F6F9FA7DB6BC027B8A0B909D0D919E0D94A10D93A10F94A00D94A01593A20C778C0E7088106F88136A871C596FBBCAD0ECECEBE7E8E6E7E8E6E8E9E9E5E6E6E7E7E6E7E7E7E5E5E6E7E7E7E3E3E3E5E5E6F6EFEDD89998E77B79F0857EEC867EEC887DEB8B7BEC8F7DEA927EEA937CEC957CEA9379E89478E79579D98D75D6AFA3F1EDEAE3E4E1E9EAE7EEEEECDDEFEF3890991892A01B93A01B93A01A96A01A95A019939E1A96A21995A119979F19969E188F9921777FB5CACCEAE9E7E7E7E7E5E5E5E3E3E4E7E7E6E5E5E5E5E5E5E4E5E4E4E3E4E3E3E3E3E3E3E0E0E1E1E1E1E2E3E3E4E5E4E2E2E2E4E4E4E5E6E6E3E4E3E1E1E1E2E0DFE2E4E0F1E1DEDF8684ED7573EC7676EE7979ED7878EB7576EA8570F2A86AECAC62EBAB61F0B264EBB260D3A255C6AF86DDDBD5E7E6E3C9EAE934A9AB17A1A522898CA8C5C6E3E4E2F7F6F5E6A5ABE96871F17179EF6E78EE6F77E76C6EEA8F6AEEAF68E8A95FEAAD60E9AD5FE8AD5FE5AC5FD4A054AB8448C1B39ADDDEDAE2E1E1E0DFDFDFDEDCDEDEDDDADBDBDEDFE0DEDEDDDADAD9DFDEDFDCDDDDDCDDDDDBDCDCDADADAE0DFDFEDEDEBF2DCB8E3AD5DEBB259EAB358E9B254E9B254E7B153EBB556E9B354EBB556E9B354ECB656E0AB50B48D42C3B79DDFDFDEDDDCDCE3E2E2DCDCDCDCDBDBE1E0E0DEDEDEDAD9DADBDBDBDDDCDCDDDDDBDADAD8DCDCDCEAEAEAE9E9E9E6E6E6E7E7E7EAEAEAE9E9E9E6E6E6E8E8E8E9E9E9E9E9E9E9E9E8E9E8E8F1F9FA539BA403818F0A8F9B0B909C0C919F0F95A00F95A01095A11287980B6F8710708913708A0B617B417285DAE1E4E7E6E6E9E9E9E6E7E7E5E5E5E6E5E5E5E4E4E5E5E4E6E6E5E6E7E6E4E4E3E9E9E9F1DCDAD67E7DF07F7DEF827FEF8580EF887FEC897CEB8B7CEA8F7DEA937DE9907CE8907BE89179E89179CD8B7AE7D4CEECECEAE6E6E4E4E6E4EDECECDCEEEF3591991694A01895A21796A11897A11999A41697A11597A31599A31598A2199AA318939D227A82B7CCCDE8E7E5E4E4E4E4E4E4E6E6E6E5E5E5E4E4E4E5E4E5E3E3E4E5E4E6E4E4E4E5E5E5E8E7E7E1E1E0E1E1E0E4E4E3E3E4E4E4E4E4E2E2E1E3E4E2E1E2E1DEDDDEE4E6E2EDD6D1DB7976EF7574EF7775EF7978ED797AEA7675EB8A70F1AA6CEAAC64ECAC64EFB167EBB363D1A258CBB793DEDCD7E5E4E1B8E2E127A4A61AA4A717878C88B2B4E2E4E3F3F6F5EDC6CAE06A72F37278F06F78ED6C76ED6D77E3726AEE9F6CE9AA60E9AB5FEAAC61E8AC60E9AD60E1A85DC7954DA58451C2B7A4DADBD7E1E1E1DFDEDFDEDEDEE0E0E0DEDEDED8D8D8DDDEDEE3E4E4E0E0E0DDDDDDDCDCDCDCDCDCDFDFDEE8E8E7F3E6CEE2B169EBB357E8B156EAB256EAB254EAB457E8B255EAB456EBB554EAB452EBB455E2AD50BA8F3DBAAA85DDDDD9DEDDDCE0DFDFDFDEDEE1E0DFDDDCDCDCDDDCDCDCDCDAD9D9DADAD9DFDFDFDFDFDEDDDDDBE9E9E9EBEBEAE7E7E6E8E8E9EAEAEAEAEAEAE8E7E8E8E8E8E9E9E8E8E9E8E7E7E7EBEAEAE3F2F22F88930689980B909C0A909B0C909C0D919D0E939E1393A20C7A8D0E6F870F708711718A075A726A909EE8EBECE4E4E3E7E7E7E7E7E8E8E7E7E5E4E3E6E5E5E6E6E5E4E4E4E5E5E5E5E4E4EFEFEDE5BEBDDC7473F37E7EEF807EEE827FEF857FEE8A7FEB8A7DEC8D7CEB8F7CE88D7CE68D7AE9907CDD8974CD9F94EBE4E1E6E5E3E8E7E5E7E8E7EFEEEDDCF0F033939B1496A31699A51498A2159AA51497A31197A11499A4169CA5149CA4189DA515959E217C84B6CCCDEBEAE8E7E8E7E5E5E4E5E5E4E5E5E4E3E3E2E5E5E4E6E5E5E7E7E7E6E6E6E5E5E4E5E4E4E2E2E0E1E1E0E3E3E1E3E3E2E5E5E4E0E1DFE0E2E0E5E5E4E2E2E0E9E9E5EAC4C0D96E6BEF7674EC7474EF7777ED7878E97874EB906EF1AE6DEDAC67EBAA65EEAF68EAB064D0A05BCEBC9EDDDCDAE8E9E7A6DAD91DA1A31CA8A9138F9160A0A3D9E0E0F2F2F1F7E6E8E07C81F57278EF6F77EF6D76F06D78EA6A72E67D69F1A868E7A95FE8A960E9AA5EEAAB60E7AB61DAA35ABF8F4BA58554BCB19DDCDAD7E2E1E1E1E0E0DEDEDDDDDDDDDCDCDCE0E1E1E1E0DFDFE0DEDDDCDDDBDADBDBDBDBDFE0DFE5E6E3F6EFDFE5B979EBB055EAB357EAB356EAB355E9B255EAB356E8B155E8B254E8B052E9B153E4AF50C3953FB39D71DBD9D3E0E0E0DDDDDDDFDEDEDEDFDDDFDFDFDEDDDEDDDDDCDCDBDBDEDCDCDAD9DADBDBDAE0E0DFEAEBEBE7E7E7E9E9E9EBEBEBEAEAEAEAEAEBE6E6E6E6E5E5EAE9E9EBEBEBE9E9E9F1F0EFCAE4E51A7F8B078D9B0A8E9B0C909D0E929F0C909D0E929F128C9C0A728711728A10718913728C0C597190ADB6E8EAEAE5E5E5E5E5E5E6E7E6E7E7E8E5E5E5E6E6E6E5E5E5E5E4E4E4E4E3E2E2E2F1F0EEDEA6A4E57574F37F81F1807FF08380EF8680ED897FEC8A7DEC8A7BED8E7EE78B79E98E7CEC907EC98070D6BCB4E9E7E4E5E5E1E3E3E2E7E7E5F1F0F0DCF0F034979C1298A3159AA6159DA7139CA7129AA4129AA5139DA6139DA6129CA5189FA81496A01F7D85B4CCCEE8E6E6E4E4E4E4E4E5E6E6E7E7E7E7E1E1E0E3E3E4E6E6E6E6E6E4E7E7E7E4E4E3E1E1E1E2E2E2E2E1E0E5E5E5E2E2E1E2E2E0E3E3E3E2E3E2DEDEDEE1E1DFEFEAE6DDA3A0DC6F69EF7B75EC7875EB7474EB7776E77970EC966EF2AD6DEDAA68EBA966EBAB66EDB067CEA060D2C3ABE0E0DDE8EAE78DCECC19A1A21FAAAC179C9E368F93C2D5D6EBEBE9FBF9F8E4A2A6EB6F74EF7277EF6E77F06E76EE6B75E4686BE88869F0AC6AE8AA60EAAC62EBAC61E9AC62E3A960DAA55CC1924EA78453B6A58FD4D1CADFDFDDDFDFDEDBDBDCDDDCDBD9D9D9DFDFDEE0E0DFDADADBDADADBDDDDDDDBDCDBE2E2E2F3F0E6EAC58FE6AC53EDB459EAB256E9B155E9B253ECB556E8B054E7B153ECB656E8B051E8B151CD9B42B0955DD8D5CBDDDDDCE0DEDFDBDBDBDADADADCDBDCDCDBDBDEDDDDE0DFE0DCDCDCDCDCDBDFDFDFDDDDDCE9EAEAE7E8E7E6E8E7EBECECE9E9E9E8E8E8E8E7E7E8E8E8E8E8E8E7E7E7E5E5E5F4F4F2AFD5D90B78860B919D0A8F9B0B8F9B0E919E0D919E10919E0F8294096D840D6F860E70880E6C86165B72B2C5CCE9EAE8E4E5E5E6E6E6E6E6E5E4E3E3E3E3E2E6E6E5E1E1E0E5E5E4E7E7E6E7E6E7F2E8E8D4898AED7678F27E7FF28180F08280ED837EEC857DEE897FEC8A7EEC8D7EEC8D7FEC8E80E28879C58E82E0D5D2E9E9E7E6E7E5E2E2E2E3E4E3EFEEEDDCF0F035989F1099A4139BA7139EA8129EA8159FA8139CA6119BA6129BA515A0AA169DA71496A11E7E87B5CDCEEAE8E7E3E4E5E5E6E6E6E6E6E5E5E4E4E4E3E6E6E6E6E6E6E3E3E2E5E5E5E3E3E3E0E1E1E1E1E1E3E2E2E4E3E2E0E0DFE2E2E1E5E4E3E2E3E2E5E5E4E6E7E5EDDCDACD7C79E87873ED7C76EC7A74EB7874EC7A76E67D6DEF9E6EEDA767EEA867EEAA68EDAC68E9AB65CBA167D7CDBBDBDBD8E5EDEB6EBFBF16A0A21FACAE1BA5A81B8C8F95BDBEE7E7E5F5F6F5F1D2D6DF7278F37177EF6E76EE6A74EE6973EE6A74E56B6AE98F68F0AD68E8AA61E6A960ECAF65E9AC64E6AB62DEA65FC99553AA814BAD9677C7C0B5DAD9D7DEDEDDDCDCDBDBDADADEDEDEDBDBDADADADADBDBDBDCDCDCDCDCDCDDDDDDF0EFE9EBD0A6E3AB57EDB35AE7AD52E6AF53E8B052EBB253EAB354EAB354EBB455E8B252E7B052D3A047B29253D4CEC2DCDBDCE0DFDFDDDDDCDBDBDADEDDDEDFDEDEDEDCDDDAD9D9DCDBDAE1E0E0DDDDDDD4D4D3EAEAEBE7E7E7E8E7E7EAE9EAE8E7E9EAE9E9EAEBEAE9E9E9E9E9E9E7E7E7E5E6E5F5F7F493C3C8067A8A0B8F9D088C9A0C8F9D0E919E0D8F9D138F9E0C798D0C6D860E6F870E70880A6780286479CBD9DDE6E6E3E5E6E6E4E4E4E6E5E5E5E5E5E3E3E3E5E5E5E7E6E6E4E5E4E6E6E6EBEDECE9D7D5D3797AF1787AF1787AF17C7DF18180ED807EED8480ED8780EB877EE7897CEA8C7FEB8C81D27F74CEAAA2E5E4E2E3E4E4E7E6E5E7E7E7E3E5E5EBEBE9DAEFEF339AA10D9AA4129CA7129EA913A2AB119EA7109EA7109DA6139EA8129EA8149FA71298A11D7F87B2CACCE9E8E7E3E3E4E5E5E4E7E7E6E5E5E5E5E5E5E5E5E5E5E5E5E4E4E3E2E2E2E5E5E5E5E5E4E1E0DEE2E2E1E3E2E1E4E3E2E1E0E1E1E3E2E1E3E1E4E4E2ECE9E8DAB0ADD3736EEE8079EC7D77EB7B76EC7B77EA7A74E7856DF0A46EECA667EAA466EAA564EEA967E1A45FCAA473E0DACFDEDDDBDDECEA4FB2B216A6A91DACAF20AFB116989C579E9FD8E1DFECECECFBF5F5DF9298EE6A72F26D75EF6A72EF6B73EF6D75EF6C75E46D6AEC946CEEAC69E9AB64E9AC64EAAC64E9AD64E6A962DDA35CD09B54B28547A28458B4A58ED0CBC4DCDCD9DFE0DCDEDEDCDEDDDDDCDCDDD7D7D8DADADADBDADBDEDEDDEDEEEBEED9B8E4AB5CECB057E8B054E8B054EAB155E9B052E9B152E8B052E9B153E9B253E7B152D8A34AB48E4CCEC5B3DDDEDDDCDCDCDEDEDFDDDCDDDCDBDCDFDEDDDDDDDEE1E1E1E1E1DFE1E1DFDDDDDCDDDCDCE9E9E9E9E9E9E9E8E8E7E6E6ECEBEBEAEAEAE6E6E6E7E6E7E9E9E9EAEAEAE6E6E6F8FCFB77B4BB027A8B0A8D9C088B990A8E9C0B8E9B0D8E9C128A9A0971870C6E860E72890F748A06627B3D7183DCE5E8E7E7E6E5E5E4E5E4E5E5E4E5E4E5E4E6E7E7E6E6E6E5E5E6E3E4E3E4E4E4F2F3F2DFC2C1D87274F4797EF1787CF17B7DF17F7FED807DEB827DEC8580EC8780EA877DEC8B7FE7877DC88077DDC7C3E7E7E5E5E5E5E7E7E7E5E5E4E5E5E5EDEDECD8EFEE31989F0C9AA4129FA9129FA910A0A9119EA912A0AB13A1AA119FA8129FA914A1AA1199A21C7E86B0CACBE7E5E5E1E0E1E4E4E5E7E7E7E4E4E4E5E5E5E4E4E4E2E2E2E4E4E3E7E6E6E3E3E2E1E1E0E2E2E1E2E1E1E1E1E1E2E1E2DFDFDFE0E1E1E1E0E0E5E4E2E9D3D0C67B78E57A76EB7F78EC817AED807BEC7D78E87A70EA906BF0A56BECA369E9A368EAA364EAA462D89B58CDAF89E5E1DCE8E7E4CCE8E636A8AA18ADB01BAFB01DAFB21AA4A721888DA6C6C6EAEAE9F2F4F3F1CDD1DC6871F16973EF6B72F06C73EF6E74ED6C74ED6D75E3716CED946FF0AD6CE6AA62E9AD64E9AC64E8AA62E9AB62E4A960DBA359C3904AA88045A38A65BFB5A4D5D4CEDBDCDADEDFDDDDDDDDDDDDDCDEDEDDDCDCDCDBDBDAE8EAEAF3E2CBE3AC61EBAF56E8AF55EAAF55EAB055E8AF53EAB054E9B152EAB253E9B254E8B154DEA84EB78D45C7B9A1DEDEDDE0DFDEE0E0DFE1E1E3DDDCDDDEDEDEE2E1E2DCDCDCDEDEDEDADAD9DADADBDADADAE8E8E8E9E9EAE8E8E8E8E8E8E9E9E9E8E8E8E6E6E6E7E7E7E7E8E7EAEAEAE9E9E9F5FCFB5EA3AC017D8E0A8E9A098D9A0A8D9B0C8D9C0E8E9D0F8596096E850D70880E728912758D035C75568391E9EDEFE7E7E8E5E5E6E6E5E6E6E6E6E6E6E6E4E4E4E4E4E4E5E6E6E5E5E5E5E5E4F3F4F2D1AFB1D96F77F2777FF2797FF17C7EF07E7EEE817DEB7F7BEE847FED867FEB857EEB867FE18179C68882E8DDD9E6E6E4E5E5E4E6E6E6E5E4E4E8E8E7EEEEECD8EFEF33989F0C99A3109DA7109EA8109FA7119FA914A2AD12A0AB129EA9119FA916A4AC129AA31B7D86AEC8CBE8E7E6E1E2E1E3E3E4E2E3E3E5E5E5E3E3E3E4E4E4E4E4E4E1E1E1E3E4E4E4E4E3E5E5E4E5E4E5E3E3E3DFDFDDE1E1DFE0E0DEE1E2E1E3E2E0E9D9D5C2827DD96F6BED7D77E97F76EA8179E98179E87F76E7836EEF9E6FEDA268EA9F67ECA269E8A164EBA364D0965AD6C2A8E3E3E0EAEAE6A4D6D51C9FA21AADB219ADB11BADB01EA9AC108C91609C9EDDE2E0E6E6E5FAF1F2E39DA4E5626DF26A73F16D74EE6F75EB6E74EC6F75EB7074E4716BE98E6AF0AB6CEAAC64E9AA60E8A95EE9A95FE8AA60E7AB5FDFA85BD19E52BB8F47A4834CAD9B7CC8C3B7D9DAD7E1E1E1E1E1DFDCDCDBDDDDDCDCDBDAE5E6E8F3E8D6E4B16CE7AA53E7AC53E8AE51EAB254E9AE53E8AE52E9B053EBB357E7AF53E8B053E3AC52BB8D43C6B397E0E0DFE1E0DFDEDDDDDFDFE0DEDEE0DFDFDFDFDFDFD8D8D7DCDDDDDCDCDBDCDCDCDADADBE9E9E9E9E9E9E9E9E9E7E7E7E6E6E6E6E5E6E7E6E7E8E7E8E5E5E6E8E7E7EFEDEEF0FAF949959E0481910B8F9B098C9B0A8D9B0A8C9A12909F0D7F910B70870D70880E718910728B0359716A909DEEEEF1E7E6E5E2E2E2E4E4E4E7E7E7E6E4E5E4E4E4E5E5E5E5E5E5E8E8E7E4E4E3F3F7F6BBA0A3DD747CF3787EF0787DF17B7EEE7C7DF08281ED807EED827FEC837FEA847EEC8680DB7C76C7948EE9E4E1E7E8E6E1E1E0E2E2E2EAEAE9E5E5E6EDEDECD9F0F031989F0D9AA4119EA8109EA813A3AB13A2AB13A2AC12A0AB11A0AB11A1AA14A1AA129AA41C7E86B0CACCE4E3E2E2E3E2E2E3E3E3E3E4E1E1E1E1E1E0E3E3E3E4E3E3E3E4E3E3E3E3E0E0DFE2E2E2E5E4E5E1E1E1DFDFDEE2E1DEE3E3E0DFDFDBDDCFCBBE857FCB655EEB7B73EE7F76EC8076EB8077E88076E57F72EA9171EDA06FEAA06CECA16CECA16AEDA469E39D5ECA9B6ADFD4C6E0DFDCE6EDEB72C0C0119FA51AABB316AAB11BADB01FABAE129095438D91D0DAD8E1DFDDECEBE9FAE6E8DB7F87EF6973F5747AF17478F07578ED7177EC7175EC7274E5726EE7866BF0A46BEBAB62E9AB5EE9AB5FE7AA5EE6AA5DE5AB5CE1AA5ADEA85ACC9C4FB08944A78C5CBAAD95CFCCC4D9D8D6DCDCDBDFDFDEDCDBDADFE0E0F5ECDDE2B073EDAA54ECAE56EBAF53EAB154E5AB52E8AF54E9B055E9B056E6AE54EBB358E7B057C19346BDA886DFDEDBE2E2E0DBDBDADCDBDBDEDEDDDCDCDBDCDCDCDADADADBDBDBD8D8D7DDDCDCDCDCDBE7E7E7E8E7E7E8E8E8E6E6E6E6E5E6E4E3E4E4E4E4E5E5E6E6E6E7E6E6E6EEEDECE9F8F8388B95058493098B990888970A8B9A0B8B99118C9C0B798C096D850D70880E728910728A05566E80A1ACEDEEEFE4E4E3E6E5E6E3E2E3E3E3E3E4E4E4E4E4E3E6E6E6E6E6E5E8E8E8E8E6E5EAF4F3A49197E2777FF1747CF1787DF1787BEE7A7BEE7F7DEF8380ED817FEA807CEB827EEC8481D17471CEA6A3ECEAE8E2E2E1E4E4E4E4E4E3E6E6E5E8E7E7EDEBEBDBEFF032989F0C98A20F9BA6109DA812A1AA12A4AD10A1AA12A1AA10A1AA13A4AD16A4AE139CA41D7F87AFC8CBE7E7E6E1E2E3E2E3E3E4E4E4E2E2E2DFDEDFE2E1E1E3E3E1E6E7E5E6E5E5E4E3E3E3E3E2E3E3E3E4E3E1E2E2E0E3E3E2DEDDD9D6C2BCB57772C5615BE6766CEB7B72EC7D76EA7D76EA7D75E97F76E58270EF9D75ECA16FEBA16FE89B6BEBA16DEDA56BD7975CD1B290E5E2DDDEDEDDCCE4E43CA5A914A6AE18ACB318ABB11BACAE20ABAD149398408D91D0D9D8DEDDDCE0E1DFF3F2F1F5D9DCDE7980F17377F07577EE7275F17478EF7377EB7074EB7174E46E6DE37B67ED9C69EDAA62E7A95DE6A85DE8AA5BE9AB5DE8AF5EE5AE5CDFAC5AD9AA58C89B4FB18B4BA99063BFB39CD3CFC7DCDCD9DBDBDADEDFDEEEE8DFE9C69DE1A45AEBA750EEAD53E9AD53E8AD53E6AC53E8AF55EAB258E8B156EAB358E6B058C39344BAA37BDEDEDADEDEDFE0DFDEDEDDDCDDDDDDDEDEDDDCDCDCDCDBDBDDDCDCDADAD9DCDCDBDFDEDDE7E7E7E7E7E7E8E8E8E9E8E8E6E6E6E4E3E3E4E4E3E7E6E6E7E8E7E4E5E6EEEDECDFF1F22B848F0685940B8A980A87970B89990D8C9A108A990B73890C6F870B70870E72890F708809576F95B1BBEDEDEDE7E7E6E8E7E8E4E3E3E6E6E6E6E6E6E4E4E5E1E1E1E4E4E4E6E6E6EDECECE3F3F28C858BE27881F3747EF2777EF3797CEF7B7BF07F7EED807FED8180EE817FEC827FE9817DC66F6ED4B7B6ECECEAE5E4E5E6E5E6E7E7E6E1E1E0E6E6E5EFEDEDDCF0F03299A00A97A4119DA7109DA70F9FA810A0A9119FAA12A2AC13A4AC12A3AB15A5AD129EA51E8189B0C9CBE7E6E5E3E4E5E4E4E5E7E6E6E3E3E3E4E4E4E4E5E3E2E2E1E6E7E5E5E3E4E5E4E5E4E5E4E7E7E6E4E4E1E0DBD9D7CAC7C09E98AC6861CA6560E87870EC7B72EC7B74E87972E97A75E77A73E57D70EC9272EC9F70EB9F6FECA071EDA06FEDA370EAA36CCE996ADFD1C0DFE0DFE3E6E59CD1D117969D14A5AE13A6AB16A7AD19A6A91DA7A91193973D8D90CDD7D6E0E1DFDEDEDDE3E3E3F9F8F8F1CFD1DE787BF37579EE7376EF7276EC7173EB7072EC7173EB7173E97071E27266E88D65EEA667EAAA61E8AA5DE8AC5DE7AD5EE8AF5DE5AD5BE5AF5CE0AD5BD6A554C3964AAC8647AC946CC0B7A2CECCC6DCDCDAE3E2DFF0E9E0F2D8B8E3AF70E6A451EEAF55EBAF55E7AD54E8AF56E9B057E9B25AE8B057E6AF58C99746B79D71D8D6D1D9D8D8DEDEDDDFDEDDDEDEDDDEDFDFDCDBDBDAD9D8D9D9D8DEDDDDDBDBDADBDBDAE8E8E8E9E9E9EAE9E9E9E9E9E7E6E6E7E7E7E6E7E7E7E7E7E8E8E7E6E7E7F2F0EFD6EAEA227F8B0885950C8A990B8A990C8A990C8C9A0D86960A70860D6E870D71880F738B0F6F880E586EA4BAC4EEECECE5E5E5E6E6E6E4E4E4E4E4E4E7E6E6E5E4E5E3E4E4E1E1E2E4E4E4F3F0F1D6EEEF787E85E07B84F1737CF2757FF2777CEE7A7CEF7E7EEE807EED7F7EED807EEC817EE47B79C17271D9C5C3ECEDEBE7E6E6E6E5E6E2E2E2E6E6E5E5E5E5EDECECDCF2F13199A00C9AA6119EA80F9DA610A0A8119FA811A0AB10A1AB11A3AB12A4AB14A3AC149FA71D8289B3CBCEECE9E8E6E7E6E7E8E7E5E5E4E1DFDDDCD8D5D8D1CCD3CAC6D5C9C6D5CAC5D3C6C3CBBCB7CAB7B1C1A79EB68F88AB7068B8685ED37469E47A73E97A73EC7C74ED7C75EA7B75EA7B76E4796DEC8C70EE9C70E89B6BEC9D6DE99B6EEB9F6FEDA370E09A65D3AE8FE7E4DEDEDEDDDBEAEA56AAAE0E969D13A0A912A0A714A3A816A3A61CA6A91093973B8D90CEDADADFDFDEDBDBDBE2E2E2EBEAE9FCFBFAEFC8CADF737AF27176F07074EF7073EF7073EB6F72EE7174EC6E72EB6F72E46F6CE27F66ED9F6BEEAE67EAAF61E9AC5EECB060E9AD5CE9AD5CE9B15DE0AA57DCA653D39E4BBB8D3FA78346AE9A75C4BDAED9D8D4DBDCDAE8E7E3F7EAD8E9C392E4A85CEAAC57E9AF58E7AF57E8AE58E8AF57E8AE56E7B058CD9A48B4996BD7D5CFDDDDDDDBDBDBD8D8D8E0E0DFDDDDDDDDDCDEDBDBDADCDBDADADAD9DBDADADADADAE9E8E8E7E7E6E9E9E8E9E9E9E7E6E7E8E8E8E6E7E7E6E7E6E7E7E7E6E7E6F6F5F3D0E7E81C7D880885950B89980887970C89990F8B9B1185980970870D70880D71890C72890D6F8711596DAEC2C8EDECEBE5E5E5E4E3E3E4E3E4E3E3E3E5E5E5E6E6E6E4E5E5E3E3E3E2E2E2F3F2F2C9E7E863787FDD7D87F4737EF0737DF3767EF0797EED797CEC7C7DED7D7FEE7E7EEA7E7FE17779C07474D9CAC7E6E7E5EBEAEAE6E5E6E5E4E4E2E2E1E3E3E3EEEDEDDBF0F13098A20D9CA80F9DA80F9DA712A1AC11A0A911A0A911A3AB13A5AC14A5AC14A4AC139EA620868BB5D0D1E8E7E6DDDBD8D4CAC6C1ACA7B38F8AAB7D77A9756CA36E63A26A61A26B60A26A5FA26559A36053AB6253BA685AD07468E07D71E57F73EA7E74EC7D74EB7B74EF7F78EB7C74E57970E98770F09970EB9B6CEA9B6BEB9B6BEC9F70EBA071E99F6DCF956AE2D2C1E1E2E2E2E3E2ACD5D71F9196129CA4139EA6149FA7139FA516A1A619A2A60F92973C8E92D3DEE0E5E4E5DDDEDCD3D5D3E3E3E1EFEFECFBF9F7EDC2C5DC6E76EF6A71F27175ED6E71ED6F72EE7074EA6E72E96F73EC7376E87373E2776BE89069EFA867EBAE60EDB15FEBAE5DEBAD5BEAAF58E8AD56E5AB54E3A951DEA54DCE9A46B3883DA28450B2A389D1CFC6D7D8D4E2E1DEF9F4ECF2DAB8E2B06BE8AF5AECB35CEBB05AE7AE54E8AE54E8B056CF9B46B29564D8D4CCDEDEDEDCDCDBDAD8D8DFDEDEDEDEDEDAD9DBDBDBDADAD8D8DCDBDADBDAD9D8D6D6E8E8E7E4E4E4E4E5E5EAE9EAE9E8E8E6E6E6E4E4E4E7E7E7E8E8E8E7E8E7F4F3F1CAE4E51879860985940A88970A88970C8A990E8B990E82940970860D70880D728911758C0D6E86165C6FBACCD1ECECEBE4E5E5E5E4E4E5E5E5E6E6E6E4E4E5E7E7E8E3E2E2E0E0E0E6E6E6F6F5F4C1E2E44E777FD48089F4717BF1727DF1737CF1757CF07A7EEE7B7EEE7D7FEE7F7FED8181E1797BBE7779DED1D0EAEBEAE8E7E6E6E5E5E2E2E2E4E4E5E4E4E4EFEFEEDBF1F13097A10B9CA60F9EA80F9DA7109FA812A0AA14A0AA12A1AB12A1AA14A2AC16A4AC15A0A9218389B3C4C2CBB5B0B18C87AE756CAE665DB6645DBF6960C26B61C26B60C66D60C56C5FC46C5FCA6F60D17264D77768DF7C6EE67E72E97F71EF8377EF8076ED8076ED8079ED8077E97F73E98671EF9874EE9C70EB9A6DE9996CE9996DEB9D70ECA06FDA9566D7B49BE7E3DFDFDEDDDEEBEB58A7AA0D9398139FA4149DA5139CA3159FA416A0A3179EA10F91963F9093D3DFDEE3E3E0E6EAE994AEADB0C4C3E6E7E6E5E6E3F5F2F1F1CACCDA747CE9656CF17275EF7477ED7375EB7375EB7375EB7475EC7476EC7678E6756FE47F66EC9A69EEAB63EDAF5FEAAC59E9AD56E8AC55E8AA53EAAE53E9AE53E6AC52D6A048C39342AC8544AC9772CCC6B9DBDAD6E6E6E3F6F4EFF5E5C9E0B272E8AC59EAAF57EBB158E9AF56E5AD52CC9641AF915AD8D3C9DCDCDCDAD9D9DFDEDEDDDCDCD7D7D7D4D3D4DAD9D9DADAD9D8D6D6DFDEDEDBDADAE7E7E6E5E5E4E9E8E9E9E9EAE7E8E7E6E7E7E7E7E8EBEBEBE8E8E8E5E6E6F8F8F6C5E2E21478850985950B88970887950B89980F8B990E80920A71870D72880E738910738A0D6B861B5D72BECED3EBEBEAE4E4E4E1E1E2E5E4E6E8E7E9E6E6E6E5E6E5E4E4E4E5E5E5E6E6E5F9F9F8BDE1E23C7880C37F8BF5717DF2727DF2747DF0747BEF767BEE797FEC7A7EED7E80EC7E80DC7577BB7A7CE1D8D6E8E9E8E6E6E5E4E4E4E3E3E2E2E2E2E4E4E5EFEFEFD9EFF13098A10A9BA60FA0AA10A1AB12A2AA13A1AB12A2AB12A2AB13A2AB13A2AB14A3AA1D989D4A7A7DA17A77B66C65C26B64D17369DA786FE17C75DF7A73DE7871E07A70E17B71E27D71DF7B70E17A6DE57D6FE87E72E97C72ED7E74EE7D74EE7E74EE7F76EE7E77EC7E76E87E72EA8A74ED9675EC9872EC9A71EC9A71EA9A70EC9D72ED9C6DE29666D3A17EECE0D5DDDCDCE4E6E5A5CFD11C8F9415A0A6129BA0129BA1169CA3139BA0139B9F199EA21293973F8F92D2DDDEE2E0E0E5ECEC70ABAA358181A9C4C3DBDEDCE4E4E0F2F1EEF6DBDCDD8B91E26A70F07477EE7476EA7475E97375EA7377EB7476EC7475EB7375E77070E47069E57E63ED9A65EEA961E9AA58E7A855E9A855EAAB53E8AD51EBAE53E4AB4EDEA94FD4A24EBA8F46A98E5DC5BAA8D8D7D3E1E0DDF0EFEBF6E7CFE1B172E7A953EAAE55E8AC51E6AD50CF9941AF8F58D3CEC3DADAD8DAD9D9DCDCDBD9D8D8DAD9D9DEDEDFDDDCDDD9DAD9DDDDDDDEDDDEDBDBDBE4E4E3E7E7E5E9E9E9E8E8E7E9E9E9E5E6E5E8E9E8E5E5E5E3E3E4E5E6E6F7F6F4C2E0E21176830983940C87960985940885940C87971081930A6F860C70870E738910758B0C6B841E5F71C1CFD5E9E8E8E4E3E4E2E3E3E7E5E6E6E4E4E6E6E5E3E4E4E6E6E7E6E6E5E4E4E4F5F5F4BBE0E1277A82AB7F8BF5717FF2707CF2737EF0737CF2777FF07A81EB787DED7B7FEC7D82D87074B8797BE3DBD9E7E7E5E3E3E3E4E4E4E4E3E3E4E3E2E2E2E1EBEAE9D9EFF02F98A10A9AA60EA0AA0EA2AB12A4AD12A1AB12A3AB12A2AB14A3AC179CA5379097777F81B3706FD06B69DD746FE57974E87B75EB7D78EB7C77EA7B77EA7C75EC7D74EE7E77EC7E75EA7E74EA7C73EE8077EC7D74E87B72ED7D75EC7A73ED7D74ED7D75ED7D74E97F70EE8E76EB9475E6936FEA9671ED9973EE9A75EB9971EB996EE9976AD1966DE8D3C1E6E4E2DBDDDCCEE3E343999D11969D159EA6159DA2139B9F149AA21299A0139B9F179CA10D8D93408E92D3DEDFDFDEDDE5ECEA84C5C41186842E838394B7B7D9DFDCE5E5E1EFEFEDFAF0F0E8B6B9E0767AEC6C70F27578EC7577EC7577ED7578ED7375EB7173EA7173EC7073E66A6CE16D65E48060EE9E61EEAA5DE7A654E9A953E7AA53ECAD55ECAF53EBB256E3AD53DBA752C59749A98A53B5A892D4D2CFDEDDDCEEEDE8F5E6CAE0AE68EAA94FECAD4EE8AD4FD19A41B08E57D4CEC4DFDFDEDEDDDEDDDBDDDAD9D9DBDADBE0E0E0DCDCDCDADADADDDDDEDEDDDEDBDCDBE9E9EAE6E7E6E5E6E5E8E8E8E8E7E7E8E8E8E7E7E6E7E7E6E7E7E7E7E7E8F9F8F7BCDDDF0F75820883930883930884930884940C86960D7E910C71880D72890E748A11778D0C6B82206173C1CED4E6E6E6E6E7E8E4E2E4E5E4E5E6E6E6E6E6E6E5E5E4E6E6E6E4E4E4E8E8E8F7F7F5B9DFE1187C858A818DEF7381F26E7BF3727EF1747EEF757CF17A7FEE797FED787DEE7C82D76C72B97A7DE1D7D6E3E3E2E4E4E3E4E4E3E2E2E1E4E5E2E4E4E3EAE9E7D6EEEE2E97A00B9BA60F9FA90FA2AC11A3AD13A3AD13A3AD14A3AD2498A25C8891AE7981DD7274E77170EB7576EA7776EB7775ED7978EF7C7BEC7979EF7C7BEE7B78ED7B77EE7C79F07D7AED7C77ED7D78EB7B75EB7A74E97974EB7A73EB7972ED7C74E97B70EB8573EE8F75ED9373E89371E79471EC9773EE9B76ED9B75EB9B74EA9A72D5936DE6CCB7EAE7E2DDDDDCDCE5E472ADB011858C159AA1139A9F1499A1149AA11399A1129AA0159CA1179BA00D89913C868CD1DCDBE0DEDDE5EAE988C8C719979418939021808081B0B0D3DCDBE5E5E3EDEEEBFAFBFAF3D7D9E18C90E46D71ED7275F07678EE7376EB6F72EB6F72EA6E70E96B6EEA6B6FEC6B70E66869E16F61E68960F2A561ECA858E6A853E7A951ECAE56E9AF55EBB357E8B259DDA853CA9B4AAA884AB7AA8FD4D3CDDEDEDBECEBE5F2DCBCE2A75BEDAB4FE9AD50D39D43B19157D6D0C5DEDFDEDDDCDDE1E0E1DCDBDBD9D9D9D7D7D7DCDBDCDEDDDEDBDBDBDFDFDFD8D8D7EBEBECE9E9E8E6E5E3E7E7E6E6E6E6E6E6E6E7E7E6E8E8E8E8E8E8E5E5E6F8F9F7C0DFE11175820883920A84930784920B85940D88970C7D900D738A0E748B0D748B10748B0D6A831F6073C1D0D3EAEBE8E3E3E2E6E6E6E5E5E5E3E4E3E5E6E5E2E2E3E6E5E5E4E5E4E5E5E4F8F9F8BCDFE2117E895C808CE37986F46E7CF3737FF3767FF2767DEE767DED767DEF787DED787FD76871B57377DFD4D3E5E4E3E3E3E1E5E5E4E8E8E8E2E2E3E4E5E5EDEDECD7EDEE2F989F0A9CA60C9BA60D9EA810A2AB13A2AD15A1AB2E969D828A91D17D83EC7277EC6F72EE7375EF7476EE7577EE7476F07678EF7678F07979EC7777ED7778F17B7AED7977EE7979EE7978EC7877EB7673F07B77EE7C75E9796FEA7D6FED8473EE8973EE8F73EC9171ED9373EC9572EB9773ED9A75EC9A75EB9974E99B75D79574E7CCB8F2EFEBE2E2E1E7E9E99CC1C31B7D8415909A12929C11939A13969F1397A013979F13989F13989E16979D0B828A3F868BD1DEDDDEDDDBE6ECEA86C9C7199D9821A6A11D9E9A1C878664A2A2C2D5D4E1E3DFE7E7E3F2F4F1F9EFF0E9B9BBDD7E81E5696EEE6A6FF17075EB6B70EB6C70ED6E71E86B6EEB6C70EB6C71E7696EE46B68E27760EE9964EFAD5FE9AD57E7AB54E7AD56E9AF55EAB157E5AD54E2AC55CE9F49A98646BBAD93D4D2CDDDDCDAF0ECE3EDCFA2E1A34FECAC4ED39C43B49357D7D1C4E1E0E1DEDDDDDCDCDBDDDCDCDBDBDBD8D8D7DCDDDCE0E0E1DEDDDED7D6D5D9D8D6EBEAEBE7E7E6E8E8E8E6E7E6E6E8E7E8E8E8E8E8E8E7E6E7E7E6E6E5E6E6F4F3F2C7E3E51374830881910A83930983930A84930C87960C80910A72870E748A0E748A11758C0F6D861C5E70BDCDD0EAEAE8E6E6E6E6E6E5E6E6E7E6E7E7E6E7E5E3E3E3E3E3E2E3E3E3E5E5E5F6F6F4C5E4E6128390338391C97F8CF6717FF4727EF1727CF1747DEF767DEF757EEF757EED757FD86670B46C72DDD0CFE5E6E4E5E4E3E4E4E3E5E6E5E4E4E4E5E6E5EEEFEDD9F0EF3199A10B9CA70E9EA80D9DA7109FA9149EA83A919A99888FE37B83F17277F1747AF07379ED7176EE7276EF7276EE7175ED7175EF7477EE7577ED7677EE7878EE7A77EE7A77EE7A77EE7A77F07878EF7C77EC7F73EC8271EC8671ED8B71EB8C70EB8C6EEC8E70EC8E6FEC9272ED9372EC9572E99571ED9B76E99974D69677E8CFBDF2F1EDE5E5E4E8E8E8C7DDDE32828A118590138E9813909B16929B14909B14949E14959E13949D14949D15949C0B7E8740858AD5E2E0DFE0DBE3EBE77FC8C41AA39D24B0AA25AEA826A9A51C908D449392A0C3C2D7E0DBDFE1DBE8E8E5F7F5F5F5E0E1E2A0A4DB6C72E76168EF686FEE6B71EC6B6EEB6D6FEA6C6FEA6E6FE86E6FE86D70E76C6DE16D65E58562EFA463EDAE5AE9AE56E8AE55E6AB53E6AC52E6AE51E2AB4FCC9944A48145BDB19BD6D6D1DDDEDBF3EEDFE5BD83E5A64FD7A049B8965FD8D2C8DDDEDEDCDCDDDCDCDBDCDBDBDBDADAD8D7D7DEDEDDDDDDDBD9D9D9D4D4D4DCDCDAEAEAEAE9E9EAE8E8E9E7E7E7E5E5E6E8E8E9E7E7E7E6E6E6E6E6E6E6E7E6F7F6F5C9E3E51575830880910982930A83930A83930B84950D81920A72870D72890E738910758B0E6F84195C6CB3C5C9E9E9E8E5E5E5E4E6E5E5E5E5E5E5E5E3E3E2E4E5E4E5E6E5E3E3E4E5E5E6F4F5F2D1ECED1B879616859599808EF47583F36D7CF0707BEE727CEE727CF0747EEE717CED747DDA6670B5666FDBCACBE7E8E7E3E3E2E2E2E1E5E5E4E5E5E5E8E8E7EFEEECDAF0EF3098A20998A30D9CA80E9DA8119AA53B8E96A6828CE97781F06D77F2707AF07078EE7076EF7278F2747AEF7277F07378F07478ED7174ED7276EF7377ED7476ED7877EF7878F07A79F07A7AEE7578EE7C76EE8873EA896FEC8C70EA8B70E98A70EA8B6EED8E6FEA8E6EEA8F6FEC9370ED9371EC9572E49371D99D7FEDD7C7F0EFEAE5E6E4E4E5E4F0F2F287B4B70F7682188D9A138B96128C98148D97128B9716919C14919A138F9A15929D149099097C8748898FD9E2E1DEDDDAE2ECE879C5C018A49F22B2AD25B0A929B0A926AAA41E9C9A1E8687649EA0B6CBCAD6DAD7DDDDDCE9E9E8F7F0F0F3D5D6DE9195DB656BE76168ED686DEE6D71EB6D71EB7072EA6F71EA6F71EA6D70EA6A6FE26767E17461EB9560F1AC5CEAAC52EBAD54E7AC50E5A94DE6AB4FE1A84DC39141A1844EC8C0AFDFDFDBE5E5E0F4E5CCDEB06CD7A04FBD9D69D8D4CBDDDDDDDBDBDBDBDBDADEDDDDDADAD9D8D8D8DDDEDDDBDBDAE0E0E0E1E2E2DADBDBECECECE9E9E9E7E7E8E7E7E7E6E6E6E8E8E8E4E3E4E6E6E6E6E6E6E5E5E4F6F5F4CEE5E6177483077F900981910982920983930A84930D7F910771850C72890E738A0F738A0D6D83145A6BACC0C4E5E5E4E0E0E0E3E4E4E3E3E3E3E3E2E5E6E5E4E4E4E3E4E3E1E1E2E5E6E7F1F1F0DDF3F2258B9806889A5F818EE27B8AF06A78F06D7BEF6F7BEB6C79ED6E7BF0717DEE717CDF6974B36068D6C3C4EBECEBE5E4E2E4E4E3E5E5E4E5E5E5E5E6E5F1F0EFDBF0F1329AA30998A30D9CA60D99A3318B95A07E8AEA717EEF6B78F06E7AF16D79EF6E76EF7077ED6F74EE7075F17379F17479F07378EE7074EE7075EF7276EF7577EE7577EF7477EF7478F17678F07678EA7472F18776EF8D72ED8D72EB8C73EB8C72EB8D70EE9173EC9073E98C6EEF9171E88D6DDD8F71DFB09BF0E2D7EAEBE7E1E2E1E8E8E9E2E4E3F2F4F388B8BC107C89158A99158996148A95158B96128B97128B97128B97128B98138D99148E990B7A83538E94DEE4E3DEDDDCE4EEEC6DBFBA18A5A020AFAA25B0AB27B1AA29B0AB25AEAC159C9F0A808730838982ACAFC2D1D1DADDDDE1E1DEEEEDECF8F0EFEFCBCDDD8E94DD6970EB6A70EF7175EC6F73EB6D71EB6E71EA6D71E96B6FEA6D70E76B6EDF6961E5835CF2A65CEBAB53E6A950E8AB51E8AC51E6AB50DBA24BB6893CAC956DD5D2CBDEDFDCEFEEE7EBD1A7D19D4EBFA06CDAD7D0DEDEDEE1E1E0DEDFDDD9D9D9D9D9D9DEDDDDDDDDDDDBDBDBE1E0E1E1E2E1DCDCDCECEBEBEBEBEBE9E9E9E9E9E9EAEAEAE8E8E8E8E8E8E6E6E7E7E7E7E6E7E5F7F5F3D4E8EA1E7887077D8F067E8F0881900983920C86960C80920773860973880D758A10758B0E70850E586BA0B8BDEBEBEAE4E5E3E2E2E2E4E4E5E9E9E9E9EAE9E4E4E3E2E2E2E4E4E4E5E5E5EFEDECE7F6F634929E028A9927818FB47D8DF06D7CEF6C79EF6C79EE6C78EE6E7AF0707DEF727EE36C76B55C63D0B6B7E9EBE8E7E7E6E4E5E4E3E4E3E4E4E4E2E2E3ECEBEADCF1F13198A00A98A40D9AA5258C96917F8BE5707EEE6875EE6B77EE6A78F06C78F16E79F16E77F07077ED7076F0727AF07178F07177ED6F75EE7276EE7275EC7275EE7377ED7175EF7376EF7276F17579EE7377ED7B74EF8A74ED8D73EC8C73EF8E75EE8E73EE9075E98D71EC8E72E38F73DC9E86EACDBEF3EDE8E5E5E5E2E2E1E1E2E2E3E3E4E0E1DFF4F7F58AB7BC0E7A87178B99148595138794158A96128998128896148997128997138A96158B9709737D66999EE1E5E3E0DFDEE1EEED59B4B01AA7A120AFA921AEA726B0A926B0AA20ABAC15A1A6139DA40D8D96117D843F8B8F92B5B7CFD5D2DEDDDCE7E6E5F0F0EEFAF3F2ECCCCEDE9195DF6F72EE6F74EB6C73E96C71E96D6FEA6D70E86C6EE66A6CE5676BDD5F63E1785DEEA05CEAA952E6A850E8AA50E9AB4FE3A94ED19D47A98445BEB29ADFDFDCE8E9E6FAEFDCCEA565C1A271DFDCD6DDDDDCDEDDDDDEDFDFD9DBDADBDBDBDDDDDDDEDDDDDADADBDADADADFDDDDD9D8D7E9E8E8E8E8E8E9E9E9EBEBEBE6E6E7E6E6E6E8E8E8E9E9E9E7E7E8E6E6E6F2F1EFDCEEEF277C8A067B8E087F9007808F0882910B84940C81920876890975870C758A0F768A0E72860855688CA8B0E9EAEAE2E2E1E3E3E2E7E7E7E6E6E6E7E7E7E5E6E5E3E3E4E1E1E1E1E1E0EBEAE9EEFBFC449AA40184930B8393707D8CE47582F06A77EE6B79EF6C7AEF707BF0727CEE737DE8727ABB5A61C8A3A6EAE9E8E5E6E5E2E3E2E4E5E5E5E4E4E0E0DFECEBEADBEFF031979E0B96A31A909A787F89DE717FF06876F06B77EE6A77EF6C79EE6B76F06D78F16E77F16F76F06F77EF6F78F27079F27179F07279EC6F75EF7278EE7276ED6F74ED7076F07278F07277EF7176F27479EF7476ED8173EE8D74EB8A71EF8E75EC8B72EA8B72EE9075DD8569DDAA94F6EBE0EDEBE8E3E3E1E3E2E2E1E2E1E0E0E0DFDFDFE2E3E2F5F7F68AB6BB0F77851686961383951484951385941285941387951384921284911489941587930A6D777CA5A9E7EBE9E2E1DFD9EBED42AAA61AA9A41FADAA1EACA523ADA522ABA61FAAAC15A4AC13A2AB14A0A9119BA20A8B93257B81BACCCDE1DFDFE0E0DEE2E1DFE6E6E3F5F6F4F9F2F2ECC4C3DB7F82E5686DF06E73EC6A6FEB6A6FE5676AE6676BE6656BE8656EDF5F64DF715AED9C5BE8A64EE9A84EE8A84DE7AC51E1AA53C59649AF9465D4D0C6E3E3E1F5F3ECDAC098BEA277E5E2DCDADADADBDBDBD9D9DAD8D6D7DAD9D9DDDDDCDDDCDCDADADADBDBDBDCDADBD9D8D8E8E8E8E7E8E8E7E7E7E7E7E7E2E2E3E9E9E9E5E4E5E5E5E5E6E6E6E8E8E7F0F0EEE6F6F631818D04788A0C8092098090077F900980910D82910879890775870A75890E768B1073880355687C9BA3EBEBEBE2E3E2E5E5E5E5E5E4E3E2E2E4E5E5E4E5E5E4E4E4E5E5E4E1E2E2E8E7E8F4FEFE5BA6AD017F8F098A992E7B88B97B8AF16C7BEF6C7BF06E7DF0707CF0727CEE727AEA747BC25B62BB8B8EE8E5E5E8E8E7E2E1E0E5E4E3E5E4E4E4E5E3EDECECD8EEEE2E959B0D919C58848DD17883F16A78F26B79F16A77F06B78F06D79EE6B76F06C77F16D78F06D77EE6C76F06E77F06E78EF7079EF7279EF727AEF7379F07176EF6F76EF6F77ED6E75EF6F75F17178F17378ED7074EC7875EF8877ED8B73EE8C74ED8B73E98A70EA8C71D98365B27E66D8CDC2E3E2E1E2E3E2E0DFE0DEDDDDDDDEDDE0E0E0DFDFDEF4F6F48CB8BD0E728217849613819313829213829112829013839112808F11818E1687921484900B657293B4B8E9EAEAE5E5E5C5E4E52BA19D18ABA719A9A61EAAA621ABA522ACA81BA9AB12A3AA12A5AD12A5AC14A5AD119DA82A8D95C0D5D5E4E3E2DCDCDCDFDEDDE2E1DFE3E2E1E9E9E6F9F9F6F6E5E5E0989AE1646BED646EEA646CEA646BEB656BEA666BE6656BE6656CE16064DE6F59EF9E5BEAA84FE6A84CE9AD52E7AE55DAA653B18A49BCAE96D9D9D7E7E7E6EADCC8C4B093E2E0DCD8D8D8DBDCDBD7D7D6D6D6D5DAD9D8DCDCDCDBDADBD9D9D8DADADADAD9D9DBDBDAE6E6E6E8E8E8EBEBEBE8E8E8E6E6E7E6E6E6E5E4E6E8E7E8E8E8E8E6E7E8EEEDEDEEFAF9428C960173870A7D8F097D8F077E90087F900D81920B7B8C0875890A768A0E768A0F738A0155696A8F99E8E9E8E4E4E4E4E4E4E2E2E2E5E4E5E4E5E5E3E2E3E5E5E5E3E3E3E2E2E3E3E3E3F7FCFB7BB8BE037D8B0E8C9B0D82916A7B89E27785F16D7AF06E7BEF6E7BF0707CF0727CEC747CCC5F65B07275E2D9DAE4E4E4E1E2E0E4E5E3E1DFDFE5E6E6EEEDEBD8EBEB2F929A31848FB67D88F16D7AF16B79F16A79F06977F16C78F16C79F16D7AEE6A77F06C78EE6A75EF6D77F06E79EF7078ED7077EE7077F07378E66E72E07377DE7B7FE47078ED6F77EF7077F17179EF7179EF7178EC7074EE7D74F18B74EE8972ED8971EB8970E8896EE38B6CBA7455B1927FDFDCD7E5E4E4E0DFE1DFDEDFDEDEDEE1E1DFE0E0E0F4F6F48FBABE0D7180158090127E8E12808F137F9012808E14819014809011818F158491117D8A166672AFC5C9E5E5E5E9EAEAA3D6D41C9D9B1AACAC19AAA91DABA81CA8A622ACAC16A4A811A1A911A6AC14A9AF15A7AF0F9BA5399198CEDDDCE1E0DEDEDEDEDEDEDFDEDDDDDEDDDDE0DFDDE6E6E3EDEDE9FBF2EFE5AEB1D9646DEC636DED646EEE656CE96369E4626AE7656CE8656CE36368DC6F58EEA05BEBAC50EAAC50E8AD51E2AC54C19346AF956AD3D1CCDCDDDDE4E1DBD3CDC3D8D7D6DDDDDCDCDBDAD9D9D7DFDEDEDFDEDEDDDDDBDCDDDDDADAD8DDDCDCDCDCDCDDDBDCE7E6E7E5E5E4E5E5E5EAEAEAE9E9E9E5E6E5E6E5E5E8E8E8E7E7E6E5E6E5E7E7E7F5FDFC5898A2017082097D8F087C8D097E900B80920E82920C7C8D06728707768A09768A0D738701596E527C88E1E3E5E4E3E3E3E3E2E3E2E2E3E3E4E5E4E4E4E4E4E3E3E4E1E1E2E3E3E4E4E4E4F7F9F89CCED2067A880D88990B8998267F8DAC808EF0727EF16F7AEF6F7AF2727DF2737DEF757EDA696FAB5C62D3BEC0E3E4E2E7E6E6E2E3E2E0E1E0E4E4E5EDEBEAD8EBEB3C8991827C89EB737FF26A77F26C79F06A78F16D7BF26D7BF16A78F06A78EE6876EF6975EE6A75F06C77ED6D79EE6E78F17079EB6B73DD7075E29FA1EFCECFF4E5E3E8B5B7E07076F17279EF7177EE7179EE7078EF6E75EB6F71EE7E71EC8570EB866FEC8970ED8C73E78C70D38365AA7359C7B6A9E4E3E1E4E4E4DEDEDEDEDDDEDEDEDEE1E1E2F6F6F68BB5BB0B6C7B167D8C147B8C137C8D157F8F157F8F158091137F8F137F8E137F8D0E72812E6E78C9D7D8DFDFDBE1E7E678BFBE10999817A8A719AAA818A8A71CA7A71EAAAB14A2A8109FA910A4AC11A6AC15A8AF0B96A04F9BA0DAE3E2E3E2E1DFDFDEDCDCDBDCDBDBDDDCDCDDDDDDDEDEDDE5E4E2E9E8E5FCF7F5EEC2C6D76873EA616DEB646CEB656CE8656DE6646BE6656BE5656DE06266DF775AF0A559EAAA4DEBAC4FE6AA50D5A14EAF8B51C4BCADD9DADADDDDDCDDDDDDD7D7D7D9D9D9DBDBDAD9D9D8DAD9DADDDDDCDCDCDBDDDDDDDADADADEDDDEDEDEDED9D8D8E6E5E6E6E6E7E9E9EAEAEAEBE8E8E9E7E7E8E6E6E6E9E9E9E8E8E8E4E4E3E0E0E0FAFEFE71AAB3006B7E0B7E900A7D8F0B7D8F0D7E900D7F900C7D8E0674880876890A768A0C7388025E74396B7AD5DBDEE2E2E2E5E6E6E4E3E4E2E2E2E2E2E2E5E5E5E4E4E4E2E2E0E0E0DFE2E2E3F2F1F1C0E1E4177D8D0C889A0D8A9A108A9956828ED57F8BF06F7BF0707BF2737DF0727DED737DE26A75AE4C56BC969AE2E0DFE3E3E2E1E1E0DFE1DFE0E1E0EAE9E9D6EAEB638189C67781F56C78F26B79F26B79F26B79F16A78F36D7AF16A76F36B78EF6777F06877F16978F16A77ED6974F16D78E36871DD888CEFD1CFF6F2EFF1F2F0F2F4F1FDF9F7DF979BE86D74F1717AEF6D77F06D76F16E76ED6A72EC7270EE8270EC866FED8871EE8C74E88B72DF8A6FC47B61AB816DD7CFC8E2E2E1DFDEDFDFDDDEE1E0E1DFE0DFF4F7F685B1B6096776127586137787147A8A167C8E147B8C127A8C137C8D147B8C18809009667751818AD9E2E0DBDDDAD5E7E74AAAAB0E9E9F16A7A614A4A416A5A51BA8A71AA8AA12A0A710A0A811A3AB13A5AD16A7B00C8F996EA9ADE2E5E4E2E0E0D9D9D9DBDBDADCDCDADCDCDCD9DAD9DDDCDBDFDEDEE1E1DFE5E4E2F9F7F4EDC0C4D7636DED6571EA636DEA646DE8646DE3646AE5686CE7676FDF6263E6845CF2AC56EAAB4BEDAC4FDFA34DB78841B5A489D8D7D7DADAD9DBD9DBDAD9D9D6D6D6DEDEDDDBDADADCDBDBDFDFDFDEDDDED8D8D8D8D8D8DEDEDEDCDCDCDBDCDBE8E8E8E8E8E8E8E8E9E8E8E9E7E7E7E9E9EBE5E5E5E6E6E6E6E6E6E3E4E5E8E8E8FAFBFA8BBAC002687C0D7C90097A8D0B7C8F0D7E910C7E900C7D9009778A09768A0A778A0A748806647A235D6EC5CFD4E4E3E2E4E4E5E3E3E4E2E1E2E7E6E6E5E5E5E3E4E4E3E3E1DCDCDBE2E3E3EFEEEEE2F5F6358F9B08859611899B0F8E9E188696818391E67A87F06C79F2707CF06F7CEE6D7BE86976C0505CAB6F76DBD3D1DFDFDDE1E0E0E2E2E2E2E2E3EAEAEAE0E5E7A47E87E56D79F26A77F16A78F06977F26A77F06977F16A78F36B79EF6876EF6876F06877F06877F06976F16975DD656FDE9DA1F6E7E6F0F1EFE5E6E5E3E3E3E7E8E6F4F5F3F3DADCDB757CF06C76EE6974F06B77EE6A76EF6B74EA6A70EE7A72ED8471EB866FEC8A72EB8C73E68C72D9886FB2725AB59A8CDCDAD6E2E1E0DEDFDDE0E0DFDDDEDFF2F6F584B0B608627212708311718412758712768812788A127A8A157B8C157B8D187F910D617284A3AAE2E3E2E6E7E6BADEDF239C9D13A6A615A4A614A4A617A6A61CA8A817A5A811A0A811A0AA11A0AA13A2AB12A1AA1189928CB7BAE3E3E1DDDDDCD7D7D7D8D8D7DDDDDCDDDDDDDADBDADEDEDEDFDFE0DDDCDBE0DFDEE4E4E0FAF6F4E5ACB2DD5F6CEC636EEA636EE9656DE7656BE8666CE7666FE96770DD645FED955BEFAB4EEAA848E7A84DC69140AD9167D2CFCADAD9D9DCDBDBDAD9D9D9D9D8DEDEDFDCDDDDDDDCDBDBDBDBDEDDDDDAD9D8DADADADDDCDCDBDADAD9D9D8E7E7E7E8E7E8E9E9EAE8E9E9E8E8E8E9E9E9E7E7E7E6E6E6E5E5E5E4E4E4E6E7E8F8F8F6A7CCD207687B0C7A9009788C0B7A8E0B7B8F0C7D8F0E7D900A788B0875890875890975870A6C7F0F5364ADBDC3E8E6E6E5E4E5E3E3E3E1E1E1E5E4E5E5E5E5E5E5E5E4E4E4E2E3E3E6E6E6EAEAE9F8FFFF60A9B005809010899A0E899A0E8D9E29808FA68390EE7384EF6A79EC6A76EF6A78EB6876D35865A65259CFB9BAE0DEDDE1E0DEE3E2E1E6E5E4EBEAE9F0E4E6D57C86F06876F16978F06877F16977F36978EF6875F06876F06877EE6876F26C78F06976EF6877EF6874DB636EE3A9AEF4ECEAE5E4E2E3E3E1E2E1E1DFE1E0E3E4E3EBEBEAFAF7F6E5AAAFE56471F36C79EF6874F06A75EE6B75EC6A74EA6F74F07F76EE8774ED8871EA8770EC8D74E38C71CE8166AA735DC5B4A9DEDEDAE3E3E2E2E2E1DFE0E0F2F6F484B1B6055F6F146E81136E80127085147589117689127889127588127588137589236672BECDD0DFDFDDE5EAEA86C5C60E969715A7A614A3A515A3A51BA7A71CA8A815A2A8119EA8119FA913A1AA12A1A90F9CA61B868EAECACCE4E4E1DCDCDBDBDBDADADAD9DEDFDEDEDEDDDDDDDCDEDFDFDDDDDDDBDBDADDDDDCDDDDDBE7E7E5FAEFF0DC8A90E45F67EC656FE9666DEA686FE8666CE7656DEA646FE7616FDF6D5AF2A155ECA945E8A749D39943AE8C54CCC7BBDADADADEDCDDDBDADADCDCDCE1E1E1DDDDDBDCDBDBDEDDDCDFDFDDDBDADBE1E0E0DBDADBD9D9D8DBDBD9E9E9EAE4E4E4E7E6E7EAEAEAE7E7E7E9E9E9E6E6E6E7E7E7E8E8E8E8E8E8E6E6E6F5F5F4C2DDE0106B7C09798E09788B0B7B8F09798D0C7C8F1080920D7B8D07758909778B0A778A0C7184034F61859EA6E6E5E7E4E4E4E5E5E4E5E4E4E2E2E1E2E2E2E8E7E8E3E3E3E1E1E2E6E6E7E3E3E4FDFEFD96C8CB0B7D8C0F8C9C0F8999108D9D0E8A993C7A88B77A89EB6A7BED6777ED6776EC6675E3626FAD454FB68B8FE3DFDEE6E6E3E3E3E2E6E6E5EDEBEAF3E2E3DD7881F16573F26A78F06675EF6676F06776F06876F06876F06876EE6875F06A77F06A77F26C79DE6771E0A5A8F7EFEEE4E4E3E0E0DFE0E0E0E1E0DFE4E4E3E3E4E3E1E2E1EDEDECF9E9EBDB808AEC6372F26A78F06A77EC6974ED6B76ED6D75EE7776EF8577EA856FE9846DED8972EA8B72DF886EBF765DA77C6AD4CBC4E2E1DEE2E2E0DFDEDEF1F4F486B0B5065D6D126B7D126C7E116D82116F831273871173871272871374880C657954818ADCE2E1E0DFDEDAEAEA4FABAB0F9C9D16A7A713A3A317A5A51AA5A41AA6A7129EA60E9CA5109CA6109DA612A0A90E95A0308890C6D6D7E2E1E0DCDDDCD9D8D9DCDDDBDEDEDEDADBDBDCDCDCDDDDDDDEDEDEDADBDBD8D9D8DDDEDCDDDDDCEDEDECEFCDCFD7666CEB656DE9686EE9666CE9666DE9656CEB636FE8616FE15E65EA845BEEA74BE5A443DDA045B38B49C5BCACDBDCDCDEDFDEDCDBDADEDEDEDFDEDEDDDDDCDFDFDFDDDDDCDCDDDCD9DADADDDDDDDBDCDCDBDBDADBDBD9EBEAEBE9E9E9E9E9E9E7E7E7E7E7E8E9E9EAE5E5E5E7E7E7E7E7E7E7E7E7E9E9E9F1F0F0DCEEF022748505748909788C08788C0A798D0B7B8E0B7B8D0C7B8D09768A09778B0B778B0E7286005063628690E0E3E4E5E5E5E5E5E5E4E2E3E4E4E3E5E4E6E6E6E7E5E4E5E5E4E4E3E3E3E5E5E5F6F6F5CEE9EA1F81900C889A0E86980C86970D8798118192487582BF7585EB6778EE6776ED6675E66372C4525FA5636ADDD0CFE7E7E7E4E4E4E2E2E3ECEBECF4E2E4DC7982EF6370EE6472F06675F16677EF6675EE6573F06776EE6974F06A77F16C78F16E77E66A73DB9499F5EAEAE2E2E0E0E0E1DFDEDFDEDDDDDFDFDEE1E1E2E2E3E5E0E0E0E5E4E5F6F4F5EEC8CCDD6A76EF6A78EC6B77ED6B76EF6F7AED6B76EB6C74EE7B75EE8673EA846EEA856FE9856EE6886ED48065AF6D53B29484DEDAD6DEDEDEE1E0E1F3F5F587AEB4085C6F126A7E0F687C106A7D106A7F136D84116D83126D83167287125A6B9BB2B8E4E4E3E5E5E4B4DBDA20989715A6A615A5A511A2A215A2A418A3A417A1A50E99A20F9DA7119DA7109DA5129EA709879258999EDAE1E1E0E0DFDDDDDEDFDEDEDEDEDEDEDEDEDFDEDFDEDEDEDCDCDCDCDCDCDDDDDCDFDEDEDBDBDBDADAD9E4E3E1F6EFEFDE8D93E35F68EB6870E9656DEA646CE8626BE8606DEA636FE65E6BDF645DEE9A54EAA746DD9F42B88A44C2B59FDEDEDDDAD9D9D8D6D7DEDEDFDDDDDEDEDEDDDBDADADCDCDCDCDBDBDDDEDEDADADADCDCDBDAD9DADAD9DAE9E9E9EAEAEBE8E8E8E4E4E4E6E6E6E8E8E8E8E8E8E6E6E6E8E8E8E5E5E6E9E9E9ECEBECEFFAFA3F8491026D8309768B0A788C0B7A8E0B7A8E0B7B8E0D7C8E0B798C09768B0A76890E728503586C396775D2D9DDE8E7E7E5E5E5E4E4E4E7E7E7E6E6E6E6E6E6E5E5E3E4E4E3E5E5E4E4E5E5EBECEBF0FCFB4997A0057E8D0E86970E86980D8395108596127F8F4E7382C17385EB6778EE6675EC6977DD6571A94F56BFA0A0E7E7E5E4E5E4E6E6E5ECECEBF4E0E2DC7581F16272F06473F26474F16475F16775F06675F06876F06876EF6774EE6874EF717BB96E76CCBFC1EBE8E7E2E0E0DFE0E0DFDEDEDFE0DFE1E2E2DDDEDDDBDCDCE1E1E1E3E4E3E9E8E8FBF6F8E09EA5E56671F06E77EC6C77EC6E77ED6C77ED6975EB6E70EE8273E9846DE8846CE8826CE7856DDF846BCB7A61A06A52C5B5ABE0E0DEE0E0E0F6F7F58BAFB60A5C71136B800F667910677B12687E12688012697E146B7F0F627641707DD8DFE1DDDBDCE4ECEB6FB8BA109A9A17A8A713A3A213A2A314A2A417A4A6149EA50D98A20F9AA50D97A20F99A31199A40B7B8587B3B6E0E2E1DEDDDDDAD9D9DEDEDDDCDCDCDFDEDFE0DFE0DFDFDDDADADADCDCDCDEDFDEDDDDDDDBDBDCDBDBD9E1E0DFF0EFEFE8B7BADB5F67ED6770E9646EE8616CEA636EE8616EE9616FE8616EE25E66E78258EDA64AE0A243BA8A3EC0B095DDDDDADADAD9D7D7D7DBDADBDEDEDFD9D9D8DAD9D9DDDDDDDDDCDCD9D9D9DBDBDBDADADADCDBDCDCDCDCE7E6E8E5E5E6E9E8E9E8E8E8E7E7E7E8E7E7E7E7E6E5E5E6E6E6E7E6E6E6E8E8E9E6E6E6F8FDFD669AA501657B0B768B0A768A0B798E09788C0C798E0D7A8E0C7A8C08758A0874880B7385086477165162B5C3C9E7E7E6E4E5E4E5E6E4E6E6E5E6E6E6E3E3E3E4E3E2E4E5E4E6E6E6E4E4E5E4E5E5FBFEFE86BEC00475831187981185971083960F82950F8295127C8E4F7183C47789EF6A7AEC6773E36973C45760A06365D8CECEE3E3E3E6E6E5EBEBE9F2DCDFDA6E7CF26172F26475EF6372EF6574F06776EE6673ED6674EF6675EE6674EF6977CF79855C6971B6CCCEE9E7E5E3E3E2DFE1E1DFDEDFE2E1E2E1E0E0DDDDDCDDDDDDE0E0E1DDDDDDE4E4E4F0F0F0F7E4E5DA7A81EF6D75F06E78EE6C76F06D77ED6873EA6671EB7470EE8472E8816BEB846EE9856DE6856DD98267B76F56A67E6DD7D2CCE0E1DFF6F7F68DB0B6085A6F136C810E64790E637810667A11647A10647B13687D0E4F6198AFB5E2E4E1E0DFDDC1DEDE2B979911A4A313A4A416A5A613A2A311A0A115A1A41197A10D95A10F97A21098A31199A30E909C207D84B6CFCEDFDFDDDDDDDDDADAD9DBDCDCDEDDDEDDDEDDDDDDDDDBDCDCDBDBDADAD8D9DFDFE0E1E1E2DCDCDCDADADADFDEDDE8E8E6EFD2D1D9676EED646EE8626BEB646DEA646FE8616FE96170E8606EE85F6CE16A5BF0A053E1A243BB8A3BBDAC8EDCDDDADEDEDEDEDEDDDBDADBDADADADCDCDCDEDEDEDEDDDDD6D6D6D9D8D8DAD9D8DADAD8DBDADBDEDEDFE7E6E7E5E6E6E8E7E7E8E8E8E9E8E9E9EAEAE6E6E6E3E3E3E4E4E4E5E5E6E7E7E8E7E7E7F9FAFA93BAC103627709758B08758A0A768B09768A0A788D0A788C0D7B8F0B798D0C778B0B75880C6E8106506289A1A9E8E8E8E6E5E5E5E5E5E4E4E4E7E7E7E3E5E3E3E3E3E3E3E2E4E5E4E4E3E3E3E3E3F3F3F2C8E7E81B7A860E81941282961180941081941082940F83961581924F7787BE7A89ED6F7DE86975D9666EA54C53B59194DFDDDDE4E4E2ECEBE8F1D9DBDA6C7AF36173EF6373EF6875F16B78EF6775F06976F06876ED6674ED6572E072807477821F6B72B6D0D1E9E7E5E0E1DFE0DFDFDEDDDDDEDEDDE0E0E0DEDFDEE1E1E0DEDEDFE0E0DFE0E0E0E6E6E5F9F8F8EBC0C2DE6A72F26E78EE6B76EF6C76EC6874EB6673EB6A70EC7970EA816DE9836DE9836CEA8770E1846ED07E67A96B55B49E91DDDBD8F5F5F489ADB305586C10677D0E637B0E637B0F657B11637A10647B0653674D7782D8DFDED7D6D2E0E8E673B6B60C949315A8A715A4A414A4A5119EA015A1A2139DA20D929E0E93A00E929F0C949E1298A308838F4D9096D6DFDEDFDFDDDEDFDFDBDBDBDBDCDBDDDDDDDBDBDCDEDFDFDEE0DFDADADADAD9D9E1E1E2E0DFE0DDDCDBDBDBDADEDEDCE3E5E2F1DFDEDB7179EB626EEB6570E8626DE9636DE7626EE9626EE7616CE85F6DDF5C5FEA8E55E9A54ABC883CBDAC8EDEDDDDDDDCDBDCDCDCDFDFDFDEDFDEDDDDDCDEDEDEE0DFE0D9D8D9D6D5D5E0DFE0DCDCDCDEDDDEE0DFE0E6E6E5E7E6E6E8E7E7E8E7E7E9E8E8E8E9E8E5E5E4E6E6E6E5E5E5E6E5E6E7E7E7E5E6E5F6F6F6C0DBDE10677907748A0B768B0C768B0973890C798D0B788C0A798C0C798E0B778B0B778B0F768A02566B577E8BE3E6E8E5E5E5E3E4E4E4E3E4E7E7E7E5E5E4E2E2E2E5E6E5E6E6E5E4E5E3E1E2E1E8E8E7F2FEFC589EA6047688148497138396148397128296118395128799158294447888AC7A8BE57081E46974C35864935159CBBABBE2E2E2EDECEAF3DADDDB707CEF6170EF6675EF6775EE6876EF6978ED6674ED6775ED6573EB6C7B9B7986237984156D77B3CBCCE4E3E2DFDFDFE0E0E0E0E0DFE1E1E0DEDEDEDFE0E0DFDFE0DEDEDFE0E0E0DEDFDFE0E0E0EBEBE9FBF4F4DC9196E96671F46E7AEE6A76EB6874EC6774EA676FE8706FEE8374E7826CE8846CE7846EE4846FD9826DC27760A06F5CC7BAB1EDEFEC88ACB304546A10667F0D627A0D637C0F647D0E637C0E6078165364B4C7CCDEDDDBDCDBD9B9D6D6269190109F9F0FA0A010A0A113A1A315A1A3139EA210979F0D929E0E929F0F94A00E939E1093A00C798584AEB3E1E3E2DAD9D8DBDBDADADADADDDDDBDBDADBDEDEDDE0E0E0DADADADCDCDCDDDDDCDCDCDBDEDDDEDFDEDCDEDEDDDDDCDCDDDFDFF4E3E3D8747BE8606BE9626EEA636EE9636EE9636EE7616CE7616CE7606DE15C65E67F58ECA651BD883EC2B193DFE0DDD7D8D7DCDBDBDDDCDBDBDCDADDDCDCD8D8D8DBDBD9DDDBDCD8D7D8DADADBDCDCDCDBDADCD8D8D8E7E6E5E6E5E5E7E6E7E7E6E6E9E9E8E5E6E5E5E5E5E4E5E5E4E5E4E6E7E7E4E4E4E5E4E5EEECEDE2F3F42E7686036D830B75890C758B0C768A0B768A0B778C09788B0F7C900D798D0B788D0D75880560752B6373CBD5D7E9E8E7E6E6E6E6E7E6E3E3E4E2E2E1E3E3E3E3E4E3E6E6E6E4E3E4E3E4E2E3E4E2F4F7F4A9D5D70E74821385961283951483971283960F82951082951185981284963077888D7989D07082D15C6E9D414E9C747AE1DDDDEBEAE8F2DDDFDA727EEE6372EE6574EE6675ED6675ED6775EE6776EE6776EF6777BE7484427E880F828F146A78B2C9CBE4E4E3DEE0DFDEDEDFDFDFDFE6E6E5E3E3E3DFDEE0E1E1E2E0DFE0DFDFDFE1E2E1E0E0E1E4E4E4F0F1F1F5DADCDA6D77F16775F06876EC6774EC6775EC6874E8686FEB7670ED8472E7846EE7836EE7856EE0856ED6826CB36C56A27F6EDFDCD77FA3AC04516710627B0C5F790B617A0D637B1268820750667D9FA8E3E7E6D9D8D5D7E1DF5FA5A60B8D8E109DA010A0A111A0A0119EA115A0A3139CA30D909C0E8E9C0F8F9D10929F10919E0D8A98277C86BFD3D5DCDCDBDBDCDEDDDEDDD8D8D7DCDCDCDBDCDCDDDDDCDEDDDEDEDDDDDEDEDDDDDDDDDCDCDDDADADAD9D9D8DEDDDCDCDBDBE0E0DEF3E1DFD8757BEA626CEC6672E9616EE8606DE8606EE9616DE9616FE7606DE25C68E0705AEAA155BC8B42C5B59AE0E0DEDADAD9DBDADADCDCDBDBDBDADCDCDBDCDCDDDADAD9D7D6D6DEDDDDDADADAD9D9D8D9DADAD9DADAEAE8E9E8E8E8E7E6E6E8E7E7E7E8E8E4E5E5E6E6E6E3E4E4E7E7E7E5E5E5E7E7E7E6E6E7E8E6E8F7FDFE5A95A00065790B758B0B74890B758A0B75890D778B0B778C0B798E0D7C8F09778B0C74870A6A7E0C5364A1B5BBEAEAE9E5E5E4E3E2E3E4E4E3E4E5E4E6E5E5E8E7E8E4E3E6E4E4E5E6E6E5E7E8E7E9E9E7E9FAFA43929B0C7D8F1385971282951282951082961083961082950F84960F82951A75855B7181A66F80AB5363955E69E1D8D9EBECEAF2E0E0DC7680F06573EC6472EF6776EE6675EE6574EE6474ED6373D87081657C881687920D8291146A77B1C9CBE3E3E1E0E1E1E0E0E0E1E1E1E3E3E3E3E2E1E2E1E2E0E0E0DFDFDFE1E0E1E2E1E2E0E1E0E1E2E2E1E0E0F7F5F4E6B0B5E1616FF26877F06977F06A79EC6A76ED6A75E96D6FEE8073E9836FE7826CE9846EE6846FDF846ECB7A629E614BC3AEA283A4AC024B630E5E770D5E790B607A0E667F085870507C8AE0EAECDCDDDADFE0DE98C1C21787890F999B0E9A9D109FA113A0A1129DA0169EA510939F0B8A990F8B9A108E9C0F8E9C1292A00B7E8B649CA2DEE3E1D6D7D4E1E1E1DDDDDCDDDEDDDEDEDEDCDCDBDBDCDCDFDEDEDDDEDEDCDCDCD9DADADDDDDDD5D5D4D7D7D7DBDBDADBDADADEDEDFEED9DAD56C73EA616DEC6573E8616EE8616EE8606DE9616DE7606DE75F6DE65E6CDD665BE89B56BB8C46C8BCA7E0E0DFDAD9D7D9D9D8DBDBDBE1E1E0DBDBDAD9D9D8DCDCDBDDDDDDDADADADBDADBDBDADADCDBDBD8D7D7E7E8E8E6E6E6E7E7E6E7E7E8E8E9E9E7E7E7E4E4E3E5E6E5E3E3E4E5E4E4E9EAEAE3E3E4E3E3E3FCFEFC90BAC0005F720A73890B73880973880D748B0B74890B768B0B788D0B7B8E0B7A8C0A74870E7186035468668994E2E6E7E3E3E2E5E5E5E1E1E0E3E5E4E5E5E5E6E5E5E7E7E7E5E5E5E5E6E5E2E4E3E6E6E5F9FCFA9ECCD00F78881186991283961181951080931183960F82940C80910D80920E7F920E78882E72825F62738D737EE3DCDEEEEEEDF2E0E0DB767DF06472F06876EE6674EE6573EE6373EE6171E5687A8D76861F818E128D9C0B8190156B77B3CACCE5E4E2E0E0DFDFDFDFE3E3E2E2E3E1E3E3E1E1E0E0DFDEDFDFE0E0DFDFDFE0DFE0E0E1E0E0E0DFDDDDDCE9E9E6F9EDEEDD8891E96371F16B78EE6B76EB6A74EC6C77EA6B73E87170EA7F71E8826EE57F6CE98573E38471D57E69BA6E56A679657A8F91054C620B59700B5B730F637C0B5D762F6474D0DFE2E5E7E7E4E5E4C3D9D93590920D94970E9B9D0E9C9E0F9EA0109B9E119B9F1197A00B8998118C9D118C9C108D9C12909E118D9D1B7782B2CBCDDDDCDBDCDCDCDBDCDBD9D9D9DBDBDBDBDBDBDBDBDBD9DADAE0DFDFDDDCDCDDDEDDE0E1E0DCDCDDDADADADBDBDADBDBDADCDCDADFE0DEE7C6C8D3606AE9606CE8616EE96270E7606BE65E6AE9626EE7616DE55F6CE65E6EDE6261E18F54BA8E51D3CBBCDBDDDBDDDCDBDAD9D9DADADADFDFDFD9D9D9DBDBDCDFDEDEDEDEDEDBDBDCDCDCDCDADBDBD9D9D8D7D6D7E8E8E8E8E8E9E8E9E9E6E6E6E6E6E7E7E7E7E5E5E5E6E7E7E5E5E5E3E2E2E4E4E5E4E3E4E4E3E4F5F5F4C8E0E3146678076F850A72860A74880C768B0C768B0B768B0A768B0B798D0B7C8F09778B10768A0560752A6170C7D1D5E3E2E2E7E7E7E4E3E3E4E4E4E1E3E1E3E4E2E6E6E6E5E4E5E4E5E4E1E1E0E1E1E1EFF0EDEAFAF93E8E980B7F92128296128195128195107F920E7E910C7E900B7D8F0E7E910C7C900C7C8F0C677A517884DEE2E3ECEDEBF1DFDFDB747CEE636EED6573EF6372ED6271EF6273EC6172B972823779860D89980F8B9A0D839219707BB6CECFE4E3E3E1E2E2E0E0E1E1E1E0DFDFDFE3E2E2E2E1E2DEDEDEE1E0E0E3E3E2E1E0E1DFE0DFDCDCDBDEDFDEE2E1E2F1F0F0F2D5D6DB6F77F06A76EF6A77EC6972EC6B74ED6C77E96A71E97671EC8073E57D6DE5806FE78371DD7E6BCF7963BA735D6C605C104B5D0B566F0C576F0C59711D5567B8CAD1E8E9EAE0E0DFDAE5E65FA5A80D8F910F9EA10B9A9C0E9C9F0F9CA00F9B9E139AA00B8B960C88970E8A9A0F8A99108B9B128E9E0B7D8C5A929ADFE4E4DDDCDCDDDDDEDBDCDCDEDFE0E0E1E2D8D8D8DBDBD9DBDBDCDADADADCDCDBDCDCDCDCDCDCDAD9DAD8D8D9D9D9D8DBDADADDDCDBE6E4E1D9A5A7D55761EB616EE75F6DEA6271E9626EE8626BE5616CE8626EE45F6AE55E6DDF6162D98352B99261D6D2C9DEDFDFDFE0DED7D7D7DFDFDFE0DFDFDADBDAE0E0E0D9D8DAD4D3D3DDDCDCDBDBDAD9D8D8D7D6D6D4D3D3E4E4E4E6E6E5E5E6E5E7E7E7E5E5E4E5E5E4E3E3E3E4E4E5E7E7E7E7E7E7E7E7E8E6E7E6E4E5E5EAEAEAEEFBFB3F839002697F0D778B0A768A0B768B0D768B0B778C0C788D09768B0B7A8D0D7B8E0B74880C6D82084F629AB0B7E7E7E7E5E5E5E4E4E4E3E3E3E0E0DFE2E2E2E7E6E6E4E4E4E4E6E4E2E1E1E4E4E3E8E8E7FEFFFDA1CCD00F75841284970F7E920F7E92107F920D7D910D7C900D7C8F0C7C8F0F7E91118094077083437C87DDE5E7EDEFECF0DCDCDA717BF06271EE6272EF6271EE6272EE5E70DC697C6673830F818F0E8A990F8A990C82911A707CB5CDCFE3E3E2E0E1E0DFDFDFE2E2E1E1E1E0E1E1E1E0E0E0DEDFDFE0E0DFE0DFDFE1E2E0E0E1DFDFDFDFDCDCDBDEDFDEE5E4E4FAF8F7E3ACB0E0636DF06B76EB6772EE6874EC6774EC6773E86A70EB7972E97F6FE88171E78171E4806FDD7C6AD47764AE7164404E570E4E650B546B0F4759A3BAC0E9ECEBDCDDDCE1E7E782B7B8108789109EA00F9FA20F9EA00E9B9F0C9A9D0F9A9E0E909B0A84930B84950D86970F88980E89970F87981B7381B3CBCFDFE0DDDADAD9DEDDDDDCDCDCDFDFDFDCDCDCDADADAD9DAD8DEDEDDDEDEDFDDDDDEDCDBDBDAD9DAD9D9D9DDDDDDDCDCDCDDDCDCDBDCDCE6DDDBCC7D81DC5562EB606FE65D6CE65E6CE7606EE7616FE65F6DE65F6DE55E6CE75F6EDF5E61D37B51BE9E77DAD7D1DADAD9DBDBDADBDBDADEDFDEDBDCDBDEDDDFDCDCDCD7D6D7D4D4D3D8D7D7DAD9DADBDBDBDAD9D9DADAD9E4E4E4E3E3E2E3E3E3E2E2E2E3E4E3E6E6E6E3E3E2E4E5E4E6E6E6E8E7E9E9E9E9E8E8E8E7E7E7E9E9E9FBFFFE7DADB40062750D768B0C75890A74890A74880A74890A768A09768A0A768B0C7A8E0D77890C6E82005065547A86DADFE0E5E5E3E3E3E3E5E5E5E3E3E3E2E1E1E4E4E2E5E5E5E3E3E4E7E7E7E5E4E4E4E3E3EFEFEDF3FEFE4F969F08788A107F930E7D900E7E910D7C8F0C7B8F0B7B8E0D7B8F0E7E91108093076F81467D89DEE4E7EAEBE9EFD9DAD96B7AF05F70ED6171ED6071ED6071E963759D70822179860B8896108A99108A990E83931C707DB9CDD0E6E4E3E0E1E0E1E1E0E2E1E1E2E2E2DFDEDEDEDDDDDEDEDEDFE0DFDEDEDEE4E4E3DFDFDEDADADADDDDDDDCDCDBE3E3E3ECEDEBFCF1F2DB878DE8646EEB6773EE6875EC6573EA6572E86371E96D70EA7C71E97F72E77F71E67E70E77E71E0786AD57566AE74703A49571445589EB4BDE5E9E9D8D8D7DCE1E19AC3C41C8688109A9C0F9E9F0E9FA00C9B9E0E9BA00E9A9F10959E0984930C85950B84940C84940C85950E88970773836096A0DCE3E3D8D8D6DFDFDEDEDEDDD9D9D9DBDBDDE1E1E1D6D6D4CFCFCFDEDDDEDCDCDCDEDDDEDEDDDDD7D6D7D8D8D7DDDDDCD9D9D9DCDBDBE0E0DFDBBABBC45560E8596AE95D6EE45969E65E6CE75E6EE75F6DE75F6DE55D6BE65D6CE25B69DF5D60CD7753C6AF94D9D9D5D7D8D7DCDCDDDDDDDDDCDCDCDAD9DADCDBDADBDADAD7D7D6D7D6D5D9D9D7D9DAD8D9DADADEDDDEDEDEDDE6E6E6E7E7E8E4E3E4E5E4E5E5E5E6E7E6E7E6E6E6E5E6E6E7E7E8E6E5E6E6E6E7E6E5E5E5E3E5E5E4E3F6F6F1BEDADC1267780D748B0C73890C73890B75890B758A0B74890C778C0A768A0973880B74880C7287076177165163B4C3C8E6E7E6E5E4E4E2E2E1DFDEDFE2E2E2E2E1E1E4E3E3E5E6E6E4E5E4E3E2E2E5E5E5E7E7E7FAFAFABDDEE0166F7E0F7A8E0D798D0F7B8F0E7A8E0F7C900E7B8F0E7B8F0D7C8F0E7D90086D7F447B87DBE2E2EAEAE6EFD7DBDA6A7AF05B70EF6073ED6071ED6171CC6C7E4D74840C83900A87960E8897128A9A0E81921A6B78B9CDD0E6E5E2DFDFDFE0E1E0E0E0E0DEDEDEDFDEDFDEDFDEDEDEDDE0E0DFE0E0E0E2E2E2DEDEDCDCDBDBDCDCDCDFDFDEE0E0DFE5E5E4F7F7F6F1D3D5D86C74EF6775EF6776EC6474EB6473EE6775E86671EB7473EB7D73E87C70E67A6FE8796FE5776DE17269D66B679E6D6FB3B8BEE9EDECD8D8D6D8DCDB9EC2C3207F830C92960F9A9E0C999C0D9E9E0F9C9F0F9A9F1199A00A89950982910982920982930C84930B84930C7F8F21727FB5CDD1D6D7D5D8DAD8DDDDDCD9D9D8DCDBDBDDDDDCE1E0E1DCDBDAD5D4D4DAD9D9DCDCDDE1DFE1DAD8D8D7D6D7DCDDDCDDDEDDDADADAD7D9D9E0D7D6BD7278D44C5BEA5B6AE45968E75C6BEA5F6FE65E6CE65E6BE75E6BE55D6BE65D6CE65F6CDD6061C2775BD3C4B5D6D6D5DBD9DAE0DFE0DCDCDCDCDCDCD9D8D9DCDBDBDFDFDEDADBDAD7D7D7DBDBDCD8D7D5D5D5D4D9D8D8DADADAE6E5E6E8E8E8E6E5E6E6E5E5E8E7E8E6E6E7E7E6E6E6E6E6E4E4E4E7E7E7E4E4E4E5E5E5E4E4E4E4E3E2EFEFEDEEF9F940828F076D830C73890C71880C73870A72880B74890B73890A71870B73890B74890E768B0C6D83004A5E719099E3E5E4E4E4E3E2E3E3E0DFE0DEDEDFE2E2E2E7E6E4E8E7E8E2E2E2E2E2E2E7E7E7E6E6E6E9E9E8F8FFFF74ABB306697A127C8F0F798D0E788C0D788B0E788A0D798D0E7D90107D9106697C437985D8DFE0E2E2DFEED6D9DA6979F05A70EB5C6FEC5E6EE764768D71821C7D8B0C87960B84950E87971188990D7D8F186875B8CCCEE7E6E5E0E1E0E1E3E2E1E0E0E1E0E1E1E1E0E0E1DFE0E0DFDEDEDEE1E1DFDFDFDEE0E0E0DDDEDEDDDDDDE0E0DFE2E2E2E1E1E0E9E9E8FBF9F7E4A9AEE3616FEF6675EC6473EC6573EE6776EA6573E96B71ED7772E8796FEA7A71ED7C75EE7C76DB6C68CF7E7EEED1CFECEAE8D8D8D7D7DDDA9CBDBE217A7C0A898D0B979A0C9A9C0B989A0D999B0D999B129CA10E909B0680900A83920982920B81920B81920E8295086C7D77A5ACE0E4E4D7D6D5DADAD7DBDBDADADAD9DAD8D7DCDADADFDFDEDBDBDCDDDDDDDDDDDDDFDFDFDFDFDFD7D8D7D7D7D6DDDDDCDFDFDFD9DAD8DCD7D5C49496BA4650E75766E85868E75A69E75B6AE45969E75E6EE75C6CE35969E75B6BE55B6AE55C6BD85C60BD8171D9D2CAD8D7D5D8D7D7E0DFE0DBDBDCD9D8D8DCDCDCDCDCDCDBDBDCDCDCDBD9D9D9D9D9D9D6D5D4D4D4D4D7D6D6D5D5D4E7E7E7E7E7E7E8E9E8E7E7E6E5E5E5E6E6E6E6E6E7E3E4E4E6E6E7EAE9EAE9E9E9E4E4E4E4E4E5E7E9E9E7E7E7FEFFFF86B0B80663780D72890B6F850A70860B70860C72870B71870C70870D72880C72880B72880D6F8404576B285A67C8D1D4E7E5E4E5E3E3E3E2E4E1E1E2E6E6E5E5E4E4E3E2E3E0E0E0E3E2E2E5E5E5E4E4E4E0E0DEEBEBEADEF4F537818C0870810F798D0D788B0E788D0E7A8E0C798D0C7B8E0E7A8E07677A417682D8DFE1E6E6E5EFD6D9DB6879F15B70ED5E70ED5D6FC76C7C4273820C82910C85950B84940C84950F84960C7C8E186876B9CED0E4E4E3E1E1E0E0E1E0E0DFE0E1E1E0E2E2E2E0E0E0E0E0E0DFDFDFDFDFDFE2E1E2DFDFDFDDDEDFDFDEDEDEDEDEDDDEDDDCDCDCE2E1E1EDEEEDFAEBEDDA7E8BEA6171EF6775EF6676EC6775EB6874E86570E96B70EB7570EE7B74ED7A76DA7471DB9C9BF2E0E0E6E6E5DCDCDCDCE2E098BBBC1F787A0783870D92970A97980A989A0C989A0D979A0D989B11949C0783920980910980910980920D83940D8193097588377B88D1E0E2DFDEDCDBD9D8DDDCDBDCDCDBDFDEDDDDDDDCDBDAD9DBDCDADADADBDCDCDCDBDCDADCDCDCDADBDBDADAD8DCDBDBDCDCDADAD9D8DDD7D4C8A3A2AD4953DB5161E75866E95B6AEA5E6BE65A69E75B6CE65B6AE65C6BE65969E65A6BE35A69E75C6CCB595DC69D93DCDBD7D4D4D2D3D3D2DBDBDCDBD9DADCDBDADDDCDCD9D8D8D9D9D9DBDADADEDDDCDCDBDADADAD9D9D9D9D6D6D6DBDBDBE6E6E5E6E5E5E9E9E9E8E7E8E5E4E5E6E6E5E9E9EAE7E7E8E4E4E4E8E7E8EAEAEBE6E6E6E3E4E2E7E8E7E8E8E8F8F8F7CCE0E41965790A6F880B6F870A6E860B6E860B6F860B6F860D70870E70870D72890D73890E72870F6D81034B5D89A4ADE5E5E7E6E6E6E4E4E6E4E4E4E6E5E5E4E4E5E2E2E3DFDFE0E2E2E3E3E3E2E2E2E1E1E1E1E2E2E2F1F2F1BFE0E41D75850D798E0F7B8F0D7B8F0B7A8E0C798D0F7B8E107C8D066779417782DBE2E2E8E7E6F0D7DBD96878EE5C70EC5E70E865778970811579880B85950C84940A84940D86950F86970D7E90196876B6CBCEE3E3E2DCDCDBDFDFDEE0E0E0E0DFDFE0E0DFDFDFDEDEDEDEDFDFE0E1DFE0E1E0E2DEDEDEDEDEDEDCDCDCDDDDDCDCDDDDDDDEDEDFDFDFE2E2E3F4F4F4EEC8CDD96572F06876EF6876ED6876EA6874EB6974E96872ED7172E4706DD67E7CE5BBBBF4ECEBE6E5E3DFDEDDDDE2E493BABC1A767A08868A0C94970B95970A96970A96990C97990D989B13979D077F8E087B8E0B7D900B80930A80930A81930E8294136B7BA6C5CAE5E7E5DCDCDAD1C9C4C8BCB9DAD7D5DDDDDBDBDCDBDCDCDADBDBD8DBDBDAD8D8D8DADBD9DCDDDCDCDBDBDADADADCDCDBE2E2DFE1D9D5C59B9AAA5053D75662E85B6BE85A68E95C6AE85C69E75A6AE85C6CE75B6BE55969E45768E25967E25A67E25A66BE605FD1BDB4D5D6D3D5D5D3D9D9D8DDDEDDD8D7D7DAD8D8DBDBDADAD9D9D9D8D8D6D5D5D7D7D7DDDCDCDBDBDADBDADAD9D8D8D6D7D5E7E7E6E8E8E7E3E3E3E6E7E6E5E5E5E7E6E7E9E8E9E5E6E5E8E7E6E5E5E5E7E6E6E7E7E8E5E6E4E7E8E7E9E8E9F0EEEEF6FCFC51899705657D0A6D850A6C840A6D85096C840B6D850B6C840C6E850D70870D71860F7387107487066175306674C7D2D6E5E4E4E3E2E2E3E3E2E5E6E6E2E3E3E3E3E4DFDFE0DFE0E0E1E1E1DFDFDFDEDDDEE3E2E2E0E4E4A5C6CD267D8D0D7A8F0E7C900E7C8F0E7A8F0A778B0F7D8F107B8D056577447883D9E0E1E8E8E7EFD8DCD96A79ED5C70ED5E71CE6C7F4571830A7F910982920A82920B84950E85961184960E7D8E1A6877B5CACDE5E4E2DDDDDBE0E0E0DEDEDEDFDFDFDFDFDEDEDEDDE1E1E0DFDFDFDFDEDDDEDDDDE1E2E2E2E3E2DCDCDCDDDCDCDEDFDFDDDEDEDEDFDEDFDFDFE7E4E6FBF4F5E3A1AAE46270F16A78EF6B77ED6876ED6875E1636DD66E72DFA1A0F1DDDBEDEBEAE0E0DEDFE0DCCFDAD875A5A91173790A898E0D949A0A94980C97990B94980B959A0D979C12979E08808D07788B09788D0A7A8F0A7F930A7F920E839609708474A4AFE8EDEEDCDCDBE1DCD9AE7E7A985353B28685C9B4B2D4CECBDBD8D7DAD8D5D8D7D4D4D3D2D9D9D8DDDEDCDDDDDADCD9D8D8CECBCDB2AEB07775B05155D95E67E7616DE55B69E85D6CE85C6AE65869E85A6BE75A6AE95A6BE55668E55768E65969E35867D3525CC07D78DAD2CBD6D6D4D8D6D7D7D6D7DDDDDCD9D9DAD9D8D9DBDBDCDDDDDDDCDBDBD7D6D6D8D8D8DCDCDDDADADBDAD9DAD5D6D4D9D8D8E8E8E8E6E6E6E4E5E4E6E6E7E8E8E8E9E9E9E6E5E5E8E8E8E7E7E6E5E5E6E7E6E6E5E4E5DFE0E1E7E7E7E6E7E6E9E9E9FFFFFEA1C2C7075B6E0A6B830969810A6C830C6C850C6E860B6E860A6C850D6E860D70870F738811768A1072880B5B6F537D88A8B9BECED4D6DEE0E0E4E5E4E5E4E3E1E0DFE0DFDFE1E1E1DDDCDDD8DADDCCD4D8A1B5BC51808C0D5F700D7688107E920C798D0B788C0C788D0C7A8D0C798D0E788C056275437581D8DDE0E7E7E6EFD7DBDA6A79EE5A6DEB6376946F821977860882920B80920A7F910A81910E82941082940D7C8C196675B2C6C9E3E2E1DEDEDEDEDEDEDEDEE0E2E2E3E1E1E0DFDFDEDFDFDEE3E2E2DEDDDDDADBDADCDCDCE2E1E1E0DFDEDEDEDEDEDEDDDADAD9DFDEDFDDDDDCE1DFE0EEEDEEF8E5E7D87982EE6673EE6772E3636ED96E77DD999EEED4D3F2EEEDE7E6E4DFDEDBDCDFDCB3CAC951919509747A0C8D940D949A0A94970B97990C94980A94970C969A11969C077E8D05738708758B0B7A8D0A7A8E0A7B900D7F930A768A438492DEE9ECE3E3E2E2E1E0D1B2AEB85A59C75458AD484BA04E53A4696BB08686B69997C0ABAAC6B6B4C7B7B6C1AFADBFA3A2B28988A96A6AAA5052BE5156DC5F69E5606BE75E6CE55B6AE55C6AEA5E6DE55969E45868E85B6BE75969E65567E35566E55467E35365BF4E57CCA7A4DDDCDADEDEDCDAD9DAD6D5D6D9D9DAD8D7D7D8D8D8DAD9D9DCDBDBD8D7D6D9DAD9D8D8D8D5D5D6DBDBDCD9D8D8D3D3D3D4D4D3E4E3E4E1E1E0E5E5E6E6E6E6E7E7E7E6E6E6E4E3E3E7E6E6E6E6E6E6E6E7E3E3E3E3E3E3E1E1E1E4E4E3E4E4E5E8E9E9F1F0EFE3F3F32C6F7F05647D0B6C84096A810B6B830B6E860A6D850A6D860B6E860D70890D72880D748710768B0D6C810656691553643F6B78708D9693A8ACA6B4B7AEBBBFACBAC09CAEB38BA3AA6C8E993C6F7C11586B0762780F768C0C798E0D798D0D788C0C788C0D798D0D798E0D798C0F788C0562763F737ED5DCDDE3E2E1EED7DBD86A79EE5A6CD36A7C4F7081087D8E087F8F0C7F910B7E900B7E900E80931181940F7B8E156272ABBFC3E5E4E2E2E2E1E3E3E2E2E2E2E0E0DFE2E3E2E1E1E0DFE0E0DFDFDFDFDEDDDDDCDCDDDCDDE0E0E0DFDFDFDEDEDDDCDCDCDCDADADADADADBDBDBDEDEDFE2E2E1F4F3F1EEC7CACF656FDE7A83E3A8ADEDD4D6F2EEEEEAEBE9E0E0DEE2E2E1D1DBDA83AAAD26787F067B830C8F950C92980D959B0A95980B95980B93960D969912959B087C8B0370840671870873890A778C0A778C0C7D8F0C7B8E267282C4D9DCE8E7E6E0DFDDE1CFCCBD706FDC6267E3636CD75B64CA535AB8474FAC444AA144489F4C509E5153A152569F4C51A2474DAC474CC05055D85C64E3616AE7606CE75F6CE55C6AE75C6BE65C69EC5E6DE85C6BE65969E75769E85A6AE85A6AE75869E65667D64C59BA6867DCD1CCDBDDDCDADADADAD9D9D6D7D6D7D7D6D5D3D3D7D7D6DDDCDBD6D5D5D8D7D7DBDBDBD6D6D5D6D6D5DBDBDBDDDCDDD2D1D1D4D4D4E5E5E5E5E5E5E6E6E6E7E7E7E7E7E8E7E7E7E5E4E4E9E9E8E9E9E9E7E7E6E3E3E3E3E3E2E4E5E4E5E5E5E3E2E3E5E5E6E7E7E8FDFFFF7DA8B3025C740A6B840969820A6A83086A83096D83096D840A6E850D70880C71880B70860E738A0D71870C6D8308647803566A014B5E074A59114F5D1653621553630F5062074F61005265025F740C6F840F768B0C758B0B768B0C758B0C748A0E788C0E788D0D768A0F778B0F778B05627640747ED9DFE1E5E3E2EED7DBD9687BED5B71A56D801F74840780910A7F900B7D8F0D7E900F7F920F7F920F7F910D798B136070A7BCC0E4E4E3E1E2E1E2E3E2E0E0DFE4E4E3E3E4E4E1E1E1E1E1E1DFE0DFE0DFDEE0E0DFDDDDDDDEDEDDDEDEDFE0E0E0DADADADCDBDBDBDADBDCDCDBDDDCDCDEDCDDE3E3E3F3EDEEEACED2F1DEE2EEEDEDE1E2E1DBDAD9DEDEDDD1DADB97B4B846838A0B6D7509828B0D8E950A8E930A92980B959B0C95990C94980C959913929A077A89046F800872850670850772860872880874880C768B156776A9C7CAEBECEADADAD8E5DDD9C38885CF5D62EE6A75EC6571E9636DE25F68DF5B66DB5A65D4575FCC535BC95057CA5259CC525BD3555FDA5864E05B68E55E6BE85F6CE75E6AE55D6AE75E6BE85E6CE85C6CE95B6CE85C6BE85C6CE7596AE6596AE85869E85668E55364CA5354CDA497E0E0DCD9D8D8D8D8D7D7D8D7D5D5D4D5D5D3DBDBDCD9D9DADDDCDCD9D8D8DADAD9DCDCDCD9D8D8DDDDDCDBDBDAD8D8D7D8D8D8DADADAE9E8E9E5E5E6E6E6E6E6E6E6E4E4E5E9E9E9E5E4E5E9E9E9E9E8E9E5E6E5E6E7E7E4E4E6E5E5E5E5E5E5E3E2E3E4E4E4E5E5E6F3F3F4D1E5E91C64780968800A68810A6982086A82086C83096C840A6D860C6F870D6E860B6E850B6F860C71870B70850C6E840D6C800B677B096377056074055E720460720764780A697E0C6F840C71860D72870C72880B748A0C758A0D738A0E748B0C768A0A758A0D76890F778B0E778B06637840747FDAE1E1E5E4E0F0DADED9687BE16076666D7D0A79870980910A7F90097D8F0C7D8F0E7E910E7F910E7E8F0D798A125C6AA1B2B5E2E2E0E0E1E1DFDFE0E0E0E0E3E3E2E0E1DFE0E0E0E0E0DFDDDDDDE0E0DFDEDEDDDAD9D9DEDEDEE1E2E2DFE0E0DBDBDADDDDDDDBDBDADBDBDBDBDBDBDBDADBE0E0DFE2E2E1E7E7E6E2E3E2E0E0DEDCDEDCC9D2D297B3B5467E850F677003717A0C868F0A8C930A8F950A8F950A92970B93990C96990E989B11919A057788046D820970830870840770840870850A72860B71860B5D7090B4BDE8EDECDBDBD7E5E1DECDA59FC35E5EE96972EA6774EC6673ED6571EA6371E7606DE75E6CE65E6CE45D6BE35C68E05A67E15B68E55B69E45A69E55A6AE85B6CE95E6EE85D6CE65B6AE85C6BE85D6CE85C6BE65B6AE75C6BE65D6BE65B69E55969E65767E75567D95359C77B66DACBC0DBDBDBDEDCDCDBDADAD6D7D7D9D8D8D7D7D7DEDDDDDDDBDDDBDBDADCDCDBDDDCDDDBDADBDAD9D9DBDBDAD9D9D9D9D9D8D8D8D9D7D8D7E6E7E7E5E5E4E3E3E3E6E6E6E9E9E9E5E5E5E3E3E3E8E8E8E6E6E6E4E4E4E5E5E5E3E3E3E7E6E8E2E2E2E2E2E2E5E5E5E2E3E3E4E4E4FAFFFF6998A301586F0C6C840B6B83096B83096C840A6E86096C850B6B840F6E870C6D860A6E850B6E840B70850A6F840B6F830C6F840A6C810A6C810D6F860A6E820B70830C71850C70850D70870C70870E73890E74890E748B0C71880D73890D748A0E758B0C748A0E788D107A8E07677B417581DCE2E3E2E1DFF0DDE1DB6E7FC16579336D7D057A8B0A7C8F0C7E910C7D900C7B8E0E7D900C7D8F0E7D8E0F7A8B1B5A689DA2A6E2E2E0E2E2E2E2E2E3E5E6E4E4E4E3DFDEDCDDDDDBDDDCDBDBDBDBDEDFDDDEDEDDDCDCDCE2E2E3DBDCDCDBDCDCDCDCDCDEDCDDDCDCDBD9D8D8DEDDDCDCDCDBDBDBDBDEDDDBD9D9D8D1D8D8B2C3C584A4A9437D8310666E046D77077E870B88900A8C940A9097098F980C91990B92990A949910969C0F8C98057587057085097287097186087186096E840A6F840D7086095B6F7FA6B0EAEFF0D8D8D5DAD9D5D7B9B4BA605FE1646BEC6974EA6673EC6673EB6470E7606EEB6371EC5F6FEA5F6FE85F6EE75E6DE75D6CE95D6DE85B6BE75B6CE85C6DEA5C6DE7596BE7596AE85C6BEA5D6DE55A6AE85E6CE85E6CE65C6BE45B6AE05866E55C6AE75A6CE05864D5715BC8A587DCD9D6DADADCD8D8D8DAD9DADCDCDCD9D8D8DADADADAD9D9D8D8D9D7D7D7DEDDDEDEDEDFD8D8D8D8D7D8D6D6D7D3D4D3D8D8D8DDDCDDD7D8D8E3E4E4E6E6E6E7E7E7E7E7E7E6E6E6E0E0E0E6E6E6E5E5E5E7E7E8E7E7E7E4E4E4E3E3E4E2E3E3E4E4E4E4E4E5E1E1E1E2E3E2E4E4E4F7F7F5CDE2E51A61740C6B830B6C850B6C840B6D860A6E85096C840A6C840B6B830A6C830B6D840C6E840B6E830A6E830A6E830B6D820B6D820A6E830B6F840C70850A6E840E72860D71860A6E850C70870B6F850E73870C71870D71870D71880E738910748B0B748A0D768C0F788E06687C407580DDE2E3E6E6E5F3E2E3DA7785906779147181067A8D09798C0C7B8E0A7A8D0A7B8C0B7A8C0D7C8E0E7E8F0F7B8B2356669B9398E2E0DEE6E7E6CCD3D697A9AFB2C2C5C3CCCECFD4D5D6D8D8D7D9D7DDDCDCDEDCDADCDBD8E2E1DFDEDCDBDFDDDBE3E2E0E0DFDFE3E2E1DDDCDCDCDCDBD3D6D7C3CDCEABBDBE84A3A74D80871E656F08616B056D78097C860A828D0A8791078891088A940A8E97088E96088D940B929911959E0D8494037084046E83077085066F85087287087186086F840C708706596D789FAAEAF0F1DDDDDADCDBD7DDC6C2B76362D5565CED6670EA6371EB6472EB6572E9616FEA626FEA626FEA6070EB6070E85E6DE85E6EE95D6EE85D6DE65A6BE4596AE75B6BE85B6BE85A6AE55868E65B6AE75A6BE6596AE55A68E65C6BE85D6CE75D6DE25A69E55C6BDF5966E27865CD9165D1C3B3DBDBDBDDDDDCD6D5D6D8D8D8DADBDBDAD9DAD8D8D8D9DADADADCDBDBDBDBDBDAD9D9D8D9D8D7D7D7D7D7D4D3D4D7D7D7D8D8D8DADAD9D8D8D8E5E5E5E7E7E7E8E8E8E4E4E4E5E5E5E3E3E3E3E3E3E6E6E6E6E6E6E6E6E6E7E7E7E3E4E4E3E4E3E4E3E3E4E4E4E2E3E2E2E2E1E4E4E4E7E6E5FDFFFF76A1AB055D750E6E880A6A83096C84096D840A6C840A6D840A6B830A6A820A69810A6982096A810A6C830B6E840A6E83086C81086C810A6E830C70850A6D830C6F850C6F840B6E840D70860D6F850D70860A6D850C6F860C71890A73880D73880B72880E768C10778D06667A417580DCE0E1E2E2E2F5E7E8D187935E6979067687097B8D0A798C0A798D0A7A8D09798B0A798C0C7A8C0C7C8C0E7A8A2D5867968087DEDAD8E8E8E7C5D5D9194F5D1653632E626E47717C62858D819CA199ADB2A7B6B9B0BDBEB7C1C2BEC7C9C0CACBBBC6C7B3BFC1A4B6B98CA5AC6F929B52818A35727B19636E085F6A00657104737D0A7E880C838D0A8690098692088893098B940A8995098B95088D950C8E95118B960A788B036A81066D83066B82066E840671850771860A748A0C758A095E7177A1AAE9F1F1DDDEDBDBDCD8E1CDC9BB6E6ECD5055EB5F69EB616EEB6271EA6271E96170EA6270EA6271EB6270EC6270EB6370E9616EE9616EE95F6DE85F6EE85C6CE85B6BE8596AE65869E55869E65869E65769E7586AE75969E75A6AE75A6BE45B6AE55B6BE75C6DDF5B66E37763DB935EC4A482DFDBD7DBDBDADEDEDED8D8D8D6D6D6D8D8D8D4D3D4D9D9D9DADADAD8D7D7D8D8D8DBDBDBDADADADBDBDBDADBD9D8D8D8DAD8DAD9D8D9D5D4D4D6D6D5E6E7E7E5E5E5E5E5E5E5E5E5E5E5E5E5E5E5E5E5E6E5E5E5E7E7E7E5E5E6E4E4E4E3E3E3E3E3E4E4E4E3E2E2E3E4E4E4E2E2E2E0E0E0E3E4E3F3F4F3DBECEE256B7D0D6C850C6B83096B83096C830969820869800A698109678008677F0A67800A6B830A6A830B6A820A6C820B6D830B6E840D6F850A6E850B6E830C70860B6E850B6E850B6F840B6E830C6F840D71860D71860C72850B73870C72870E74890C758A10768C08657B3B6C79DDE0E2E3E4E2F8EEEFC195A1386A7B05798B0A7B8C0B798C0A798B0A798B09778A0977890C7B8B0C7A8B0E7788335866926C73DCD4D2E4E5E3DDECEE34768300586B035A6D005265004D5F054E5F0D53641659671E5E6B25616F2965732967732465721F637113606E0B5E6E065F70036574046C7D0773840B7B870A7E8A09818F0A83900B86910886940988950A88930A89930A8A940D8C94108A940C7C8A056A7D05677D066A81066A82076A82086D840770860870860B72870E617487ADB6ECF3F2DFDFDDDEDFDCE2D2CFC77D7EC84A50E95E6AEB5E6CEB5F6FE9606FE9616FE96170EA6270EA6170EC6271EC6271EB6270EA616EE8606CE95F6DEB6070EA5C6DE85A6BE65869E7596AE65769E9596BE85869E75767EA5B6DE7596AE65869E55869E45869DC5860E47E64EAA163C1915AD6CABADCDDDCD8D8D7D9DADAD3D4D4D8D7D7D7D7D6D8D7D7D6D6D6DADAD9D8D9D8D8D8D9D9DADADCDBDADBDBDBDBDADBDCDBDCD9D8D9DAD9D9DBDADAD8D8D7E3E3E3E5E5E5E3E3E3E4E4E4E6E6E6E6E6E5E8E8E7E4E4E4E7E7E8E6E6E6E3E3E3E4E4E4E4E4E4E5E5E6E2E2E2E4E4E5E3E2E3E3E3E3E7E7E6E9E9E8FEFFFF84AEB6075E720B6C840A6B8109698109688008687F08687E0967800969800A69800B6C830869810A68810C6C820A6C81096D830B6D840B6E840C6F850A6D830A6E840B6F840C6F840B6E840B6C820D6E84096D810B6F830B70840A6F840D73870D75890B72860455687598A1E6E9EBE1E3E2FAF4F3ACA2AC1B6A7B067A8C08778909748909758908768908768A0A77880A76880D798B0B74863F5C6B915861D4C5C4E2E4E0E8F0F0518C970160720D70830A6D80096B7D08697C07697C06687A05657704677704677904687A036B7C066E7F0974840A78880B7A890C7D8C0C81920A809109818F0984900986940883920B8693078693098B95098A940C8A950F88940E7C8C07697C05637907657B07657D06667E076781056980066A810C718806687F1E68789EBEC4EFF4F4DDDDDBDEDEDCE5E4E2C79599BF4551F16571ED6270EA5E6FEB6070EC6071EB6170EA6070EA6270E9616FEA6170E9606FEC6372EA5F6FEC616FEA5E6DE95C6DEC5F70EA5D6DE75A6AE95C6CE95B6EE7586AE65566E95968E85A6AE55668E85769E35665DD5C5BE98560F0A960CF954DC8AB88DFDED9DBDCDBDCDCDBDBDBDBDADADAD8D8D7DADBDBDDDDDDD8D8D8D7D8D8D8D8D8D8D8D8D6D5D5D7D6D5D4D4D5D6D6D7DAD9DADBDBDAD6D6D5D6D6D6DBDBDCE4E4E4E7E6E6E7E7E7E5E5E5E4E3E4E4E4E4E5E5E5E4E4E4E5E5E6E3E3E4E7E7E7E1E1E1E2E2E3E3E3E3E6E6E6E2E2E2E6E6E6E6E6E7E5E5E5E7E7E6F2F4F3E7F5F635728207647A0A69800968800868800A698107677D0768800768800C6A810A6A810A6A830968810A6A81086B81096B820A6E830E70860C6E850A6C83096D820A6E820C6F85096C830A6D820B6B820A6D830C70840B6E830D70860E718706667B1966778EB5BBEBF5F6DEDFDEDADCDAF8F7F893B0B806697A0A7A8E0876890A75890A778B0A778B09768A0973850B75850A77880A7484455C6B924A56CAB4B3E1E3E0EDF1F278A8B1005C6E0A72860971850A74870973860973830973850A75860A76870A7687097888097A8A0B7B8C0B7B8D097B8D0B808E09818F08818F0A84930984910985910785940985920B86920987930C8B97118B98108190086C8104607807617A08637C07647C08657D08657D07657D07677D0C6D84025E742F6F7EBCD4DAF1F4F2E0DFDEDDDEDDDDDCDAE9EAE7F4E5E7DD99A3DA626FE95E6DF06171ED6071EB5D6FEB5E6FED6071ED6070EB5F6FEB5F6FEE6272EE6172EB6170EA626FEE6271E95D6DE65C6BEA5E6FE65B6AE55A6AE75A6BE65768E65667E95769EA5769E75466E0545EE26B5BED915DEEA657DE9D4BBF9158D9D0C1DADCDBDDDDDCDADBDAD8D9D8D8D8D8D9D9D8D9D9DADADAD9DCDCDADCDBDBD5D5D5D6D6D6D8D8D8D7D5D6D7D7D7DADADAD6D6D7D3D3D3D8D8D7D8D7D7D8D7D8E3E3E3E6E5E5E3E3E2E3E2E3E4E3E4E3E3E4E5E5E5E7E7E7E7E7E8E8E8E9E4E4E5E1E1E1E4E4E3E7E7E8E3E3E2E0E0E0E4E4E4E4E4E4E1E1E1E4E4E4E6E7E5FFFFFFA4C4C908576A0A687D07657B07667E07667E07677D07697F07697F09697F0A6A810A6A830A698108697F0A6B820A6A81086B820A6B830B6C84096B84096C840B6E850C6E840B6E830A6D830B6C810C6C820C6F840D708608677E095D6F48848FC0DADEF2F6F6E1E0E0DDDEDDDEDEDEF5F6F698C0C403697B08778B0A76890A778A0B75890A75890974880973860975850A7585086E804A5E6F974453C1999DE2E2DFEBEDEBA0C4C9035C6D086F820772840774870A75880A76890974870976880977890877870978890A7A8C0A7A8B0878880A7D8D098090077F8D08818F07828F09839007828F0B87950C88940F88940E839309778B056A8003637A05617A07637D08637C07637C06637C09647C08637B0A667F09637A0452664E828FD4E6E8EBEDECDCDCDBDEDEDCDFDFDEDDDEDCE0E0E0ECEEEBFDFCFAEECAD0DA808ED9596AE55567EC5A6EEC5D6EEC5D6EEC5E6FEC5E70EE6071ED5F70EC5F70EC6170EC6270ED636EEC606DEC6271E5596AE75B6CE55B6CE75B6BE6596AE6586AE55465E2545EE3645BE9845DEC9E5AE6A14DE19D48C88D44CAB192DCDED9DEDFDEDFE0E0DBDCDBD2D3D2D8D7D7D9D8D7DBDBDBD8D6D6D9D8D7DAD9D9D6D7D6DAD9D9D8D7D8DBDADBD9D9D9D7D7D7D8D8D9D6D6D5D9D8D9D7D7D8D5D5D5E3E3E3E1E1E2E1E1E1E1E1E1E3E3E3E7E7E7E7E7E6E7E7E7E5E5E5E6E6E6E4E4E4E3E3E3E3E3E3E5E5E6E5E5E4E3E3E3E3E3E3E1E1E1E0E0E0E1E1E0E4E5E4EEEFEDF5FDFD4E8390015A6F09667E06647A07677D06667D08688009698008697F07677D0A698009698007677F0B6B820A6A810A6A830A69820A6B830C6D85086C830A6D850A6D840A6E830C71860F738A0C708806677D075D6F3676839CC1C8E6F4F5EAEDEBDCDCDCDDDEDEE1E1E2DFE0E0F1F2F1B7D4D90A697C0673880973870974870871860872860972850973860873870B7387086C7E4D5F709F4454B07A81E0DDDAE8E8E5C6DDE0166676066E810873850673860974860874870773870974890673870774870A768A087789077688087787087B8A077D8B077D8C0981910B83920E84930C82920E81920C798B076F8303657D03617B05617A08627B07637C08657F08647C08647D07647B0B667D0B657B01566D17596C88ACB6E5EFF1E3E4E0D6D7D3D9D7D3D8D8D4DDDDDBDDDEDCDCDDDBDDDDDBE7E7E3F2F1EFF9EDF0ECC1C9DD8997D96275DE5567E65568ED586BF15E70F05E6FEF5F71EE5E70EF5E70EC5E6FEC5F6FEB5D6EEB5D6FE95B6DEA5B6DE75B6DE75A6CE25865DF5D60E36E5EEA855EED9C5DE8A354DF9D4AE29F4BD79545BD9360DED7CBD7D8D6DCDCDBD8D9D8D6D6D6D3D4D2D3D3D3D8D8D8DEDDDCD6D6D5D8D7D7DAD9D8DBDBDBD9D9D9DADADADADBDAD9D9D9D8D7D8D7D5D6DADAD9D8D7D7D8D7D8D7D7D7E4E5E4E2E1E2E4E4E4E7E6E6E7E7E7E8E8E7E3E3E3E4E4E5E5E5E6E6E6E7E5E5E5E1E1E0E5E5E4E6E6E6E6E6E7E7E7E7E3E3E3E1E1E1E3E3E3E4E4E4E4E4E4E7E6E7F6F6F6C7DDE1165B6D0A657D0B677E09677F05647D07667F09678009667F0A698008687F09698008678009687E0A69810B69820A68800B69820B6B820B6D830C6E860C6F850A6E82086A8106647B12657944818F98BCC2E3F1F2F0F3F3E4E5E4DDDDDEDCDCDBDEDEDCDFDFDEDEDFDEEDEDECCEE2E5166A7D056F850971850A7186087084087083097085076F850A72860B7386076C7E4F5F70B04959A35C64D9D0CEE3E4E1E5F2F23B7A880361760B6F84097085096F840872860A74870B778A0875890B778B0A76880A77890A788A0B7B8B0B7B8A0A7B8A0C7C8C0C7B8C0B7587096E8206698004647D04607A04607905607A07627B08637D08637D09657E09647E06617A06627C09667F055F76055265497C87C2D8DBEFF3F2DDDDDADBDCD7D7CFC4A49081C8C1B9DCDDDAD9DAD8D9DBDADBDBDADEDEDBE0E0DCE2E3E0ECEDEBF7F0F0F3D7DCE7B2BBDD8A98DA6979D9586BDD5566E35265E45165E85568EC5B6EEA596BEA5C6CE45967E35D67E46067E56669E46C64E77C62EF9664EEA25FE8A456E3A251E3A04FE29E4FE09C4BC18B49D7C4AADADAD5D3D3D2D8D8D9D8D7D7D5D4D3D5D5D5D9D9D9D8D8D7D6D6D5DBDBDBD3D3D3D5D5D5D8D8D8D9D8D8DCDCDBDBDADAD9D8D8D9DADAD4D4D4D4D4D4D6D6D7D5D5D5D7D8D8E2E2E2E8E7E7E6E6E6E8E8E8E6E6E6E4E4E4E2E2E2E3E3E3E5E5E6E7E7E7E4E4E4E1E1E1E2E2E2E3E3E3E6E6E6E5E5E5E2E2E0E2E2E1E4E4E4E5E5E5E3E3E2E5E5E5E9E8E8FDFFFF82A8B106566C0E6A8209688009678009677F0A688109657E07667D08677F09678008677F08667E07657D08657D0A697F09677F0B697F015D73015971085B731664773A7C8976A4ADBAD4D7EFF9FAFAFCFCE8E9E8E1E1E1E0E0DFDDDDDEDFDEDDE0E0DCDDDDDCDCDBDCE7E7E6E4F2F333788701677D086F83086D82096E830A7082086E82076E840870830A7285066B7E515D70C05263A04751CEBABBE1E2DFF4F9F66E9BA400536A08637A06627705627A07667C096B7E07697D07697E096C80096D80086C80086D7F086B7F07687D05647A036177046077045D75045C76035B75055F7A075F7907607A06607B06617C06617B06637D07647E08647D09688005637C0458712B677895B5BCE9F3F2E8E8E5DDDED9DCDBD4CDBFB0A67D5E8B5F40CFC3B9DADBD8DAD9D7DDDCDADADAD8DFDEDDDDDEDDDADAD8D9D8D6DFDFDDEBEBE9F4F3F2F9F2F3F7E1E5EECAD3ECB6C0E9A7B2E69EA9E28386DE6563E66C66E77166E57264E57966E78069E68468E38B5FE99E5CE5A253E2A252E09F4FE5A353E3A153E29E50CB8E47C7A980E2DFD6D8D8D6D8D9D9D8D8D8D8D7D7D7D8D7D8D8D7D6D6D7D4D4D3D8D8D7DADADAD0D0D0D1D1D0D5D5D3D9D9D9DCDCDCDADADAD7D6D6D5D5D5D2D3D3D3D2D2D9D8D9D7D7D7D6D6D5E4E4E4E3E2E2E0E1E1E5E5E6E3E4E3E6E6E7E1E1E1E3E4E3E3E3E3E6E6E6E4E4E4E4E4E4E5E5E4E6E5E5E3E3E3E3E2E2E4E4E4E5E6E5E3E3E3E4E3E3E4E5E4E5E4E5E4E4E3EDEEEBEEF9FA3F7583055E740C6A810A657E09667F09688009677E07667E07657E08667E08677E09677E09677F0A677F0B677E0C677E1063784D8B9D73A2AD98BCC3C2DCE0E7F6F5FBFEFEF7F6F6E8E8E9E1E1E1E3E3E3E3E3E3E0E1E0E1E1DFE1E0DEDDDCDADEDFDFDCDEDDE0E0DFF3FBF9578E990061770A6F84096D81076A81086D81086E82086F830A71840A6E84076B7E4E5E71CC5E6EA8414CBFA0A1E4E4E1F7F7F5ACC9CE07566C0B657D065F77055E78065E77065D75055C74055C74065D75045C74035C74055D74065D76045A74065C76055C76045C76075D77085E77075D77045D7806607B06617B05607B04607B07637C07657E08688204627A01576D26697A82A8B2DCEAEBF5F8F4E5E5E1E2E2DEDAD6CEC1AD97A9794FB77441A57451D2C9C0D7D8D4DAD8D7D8D7D4D9D8D6DCDCDCDADBD9DAD9D7D9D9D9DADAD8DBDAD8DFE0DBE2E2DFE6E7E5EEEFEDF1F2F0F2F3EFEBDBD2C48670D77A5BE58464E28161E48563E38663E28563DE855AE39657E29F52E2A052E1A050DF9E50E2A052E2A154D99B4FBE935EDED3C3D6D6D4D8D8D7D7D7D7D4D4D4D7D6D6D7D7D8D6D6D5D6D6D5D8D8D8D9D9D8D2D2D2CCCCCCD7D7D6D5D5D4D7D7D6D8D7D6D5D5D5D6D5D5D4D3D4D5D5D4D7D6D6D7D6D6D2D1D2D8D8D8E4E4E4E4E3E3E2E2E2E3E4E3E3E4E3E4E4E5E4E4E5E6E5E5E3E3E3E4E4E4E4E4E4E6E6E5E5E5E5E5E5E5E2E2E2E6E5E6E4E4E4E4E4E4E4E4E3E5E4E5E6E6E6E4E4E4E3E2E3E7E7E6FAFBF9C3DBDE175C6E0E687F0C667E09667D09657D0A657D0A667E08657D06647C08657E0A677E08657F0A667F0E667D0D647A0452676B96A3EBF6F9F6F8F5F4F4F2E9E9E8E4E4E4DFE0DFE0E1E1E0E0DFDFDEDEE1E0E1E1E1E1DDDDDCDFDEDDE1E1E0E0DFE0DEDEDDDEDFDDF7FAFA7EAAB400586C0A6D800A6A80086A80086981086A81076B81086B810B6D8207697E4C6074D36977B8454FAE7A7EE3DEDCEBEAE9DBEBEC27687C06607A08607A086079096079075F78075F76065B74075C75075D75075C76075D76085E78075C76075E78065E77065D77065B75065B76065D77065D76075F7906607907627B07647E08647E015D7702576F2A6B7C80A6AFDBEAEDF6F8F5E5E5E0E2E2DFE2E1DCD0C3B6AC896BB17848CD864DC98148AB805FD6D1C9D8D8D6DCDBDAD7D7D5D8D8D6DBDAD9DAD9D8D9D8D8DADAD9DCDBDCDAD9D9D8D7D3D8D8D3DBDAD7DEDEDAE0E0DCD9CEC5B27F6BC67052DF825FE08361E28361E38260E38362DF835DE49358E79F54E19E50E3A051E3A051E09F52E1A154E0A156BF8E50D9C6ACDFDED9D7D6D4D8D8D8D7D7D7D8D8D7D7D6D7D6D5D6D5D4D4D8D8D6D8D7D9DAD9DADAD9D8D6D6D5D6D6D6D6D6D6D7D6D7D7D5D6D2D1D1D9D9D8D3D4D4D6D5D5D8D8D9D7D7D6D4D3D3D6D6D6E6E5E6E3E4E4E3E3E3E4E4E3E4E4E4E1E2E2E7E7E7E0E1E0E4E4E4E4E4E4E5E4E4E0DFE0E2E2E2E5E4E5E4E3E3E4E4E3E2E2E2E2E2E2E2E2E2E2E3E3E4E4E4E5E5E5E0E1E0E7E7E7E8E8E7FEFFFF8CB0B80754691069810A647C0A657C0B667E0B667E0A677E07657D08667D08657E08667E0B677F0E697F0D667D0A5F76004255698690D7DBDBE2E1E1E3E4E4E1E2E2DFDFE0E3E3E1E1E1DFE0E0DFDEDEDEE2E1E3DEDEDDDFDFDDE1E2E1DFDEDFDBDBDBDDDDDEF2F3F3ABC9D007576C09697F09677E09677F08677F096980096B81096B80096A80076A7F466275D16D7AC9515AA35B60D9CBCAE3E3E3F2F9F85F90A000556F09627B075E76065D76065E77075F77065B73055B74075D75085E76085F78055D76075C77065C76055C75075E77075C75065C76075D760A6079085F77055D7600566F00536B115A6F40798993B6BEDFEDEFF6F7F5EBECE9E0E1DDDFDFDBD7CEC6BBA08BAF7E58C4824ED88E55DF9359C67F4AB08B70DAD6CFD9DAD5D8D9D6D8D8D7D8D8D6DAD9D7D8D7D6D9DAD9DCDBDBDBDADADEDDDDDCDBD9D7D8D4DCDCD7DEDEDADAD0C9B08372C17358DF8567E08463DF8361E28362E38160E0805DE38D5AE79D56E29C4FE19D50E19B4EE49F51E19E51E3A256CB9150CCAE8BE3DFD7D7D7D5DBDADADBD9DBD6D7D7D7D7D8D6D5D7D6D6D6D4D4D4D8D7D7D7D6D7DBDADBD9D9D9DADADADCDCDCDCDCDBD6D6D5D7D7D7D7D6D6D7D6D6D9D9D8D7D7D7D8D8D8DAD9D9D9DAD9D7D6D6E5E5E5E5E4E4E4E4E5E1E1E1E2E2E2E4E4E4E6E6E6E4E5E5E7E7E7E9E9E9E4E4E4E3E3E3E1E1E2E3E3E3E6E6E5E4E4E3E4E4E4E5E5E5E0E0E0E4E3E3E5E5E5E3E3E3E3E3E2E4E4E4E3E4E2EDEDEBF6FEFE53849104576D0E677F09647A08637A0A647C08667C07647C08657E09667F09667F0A67800A667D0C687F0B667B095A710642566A868ED3D8D9E1E2E0E2E2E2DEDEDFDFDFDFDEDEDDDEDEDEDEDEDEDEDEDFE0DFDFE0E0DFE0E0DFDCDCDBDCDBDCD8D7D9E5E4E3D5E7E91E63750761790A667E07657E09677F09687F0969800A697F0D6C82096A803E6073CC6E7CD95B65A2474EC8A9AAE1E1E1F3F5F49EBDC60451690C637B095E78085D76085D74075C75075C75065C75095E77085F78085F77096078085F7A09607B086179076079085F79055D76005871005169004F640D566A34718076A1ACC0D7DCEBF4F4F3F5F4EAEAE9E2E2E1E3E3DFDED7CEC3AD9BAE8061B7784AD38954DD9158E0945BDF935DC17E51BC9E89E1DEDAD8D8D5DBDAD8D8D8D7D8D8D8D8D9D8D6D6D5D6D6D6D6D5D6DBDADBDAD9D9DCDBDADDDDDBD9D9D5D3C9C2B08574BD7058DB8469DF886ADF8768DF8664E28564DE7F5EE08759E79858E59B52E59B51E29B50E39A50E59B4FE29E51D4954FC1986BE3DACED7D7D5D9D8D8D5D4D6D9D8DAD7D7D9D6D6D6D2D3D3D5D5D6D6D4D5D5D4D4D9D9D9D9D9D9D8D8D8D8D8D8D8D8D8D5D5D5D8D8D8DBDADBDADADAD6D5D5D5D5D4D8D8D8DADADACFCECED4D3D3D9D8D9E2E2E2E5E5E5E3E2E2E4E4E4E3E3E3E5E6E5E5E5E5E3E3E3E5E5E5E7E7E7E5E5E5E3E3E2E3E1E2E3E3E2E5E4E6E4E3E4E3E3E3E3E3E3E3E3E3E4E4E4E5E5E5E6E6E6E1E1E2E2E2E2DFE0DFE4E4E2F5F5F3DAECEE286474095D740D647C0A637A09647B0A657C08657B09657E08647D0A67810B68800C677F0B667E0A657C0C637A09597004435564828ACFD4D7E2E1E2DFDFDFDEDEDFE1E0E0E0E0E0DDDCDDDFDFDDDEDEDDDEDDDDDDDDDBDCDDDBD9D8D9DADADAE0E0DFECF4F4487F8E0159720B688007677C08678008667E0967800967800B6A81096A82345E74C66F7EE6626EB2464FB17C7FE1DCDAE9E9E6D6E6EA1A586B004D66025770025871045A72055B74055D75086079075F78055D77055D76045C7602597400587100546E00526A03516712596C2E6B7C598B9786ACB4BDD5D9E6F3F4F2F6F6EEEEEDE3E2E0DBDCD9D9D9D4D6CFC6BDA795A87F61B0744AC77F4ED98C58DE8E59E0905ADD8D58DB8F5EB77851BFAA9AE0E1DDDCDBD9DADADADBDADADBDCDCDADBDBDADAD9D9D9D8DAD9D9D7D7D7DCDBDADBDAD7DDDBD8D4C8C0AD816FBC6E57DA8268DE8669DD8366DE8467DE8566DE8464DE865DE6995DE19753DE9550E49A52E59A50E59B50E89C50DE984DBF8D58E2D2BFD7D8D4D4D4D3D7D6D6D7D6D5D7D6D7D7D8D9D5D5D6D5D5D5D5D5D5D5D5D5D6D5D6D9D9D9D9D9D9D7D7D7D4D3D2D7D6D6D8D8D9D7D7D7D6D6D6D7D6D7D6D5D6D6D7D5D9D8D9DAD9D9D6D5D6D6D5D6D8D8D9E4E4E5E6E5E7E4E4E3E4E4E3E4E3E4E7E6E6E5E5E5E5E5E5E6E6E6E6E6E6E3E3E3E3E3E3E7E6E6E4E5E5E3E3E3E1E1E2E1E1E0E1E1E1E5E5E5E4E4E4E2E2E2E3E3E4E3E2E4E0DFE0E1E0E1E4E4E4E7E8E7F7FAF9B7D1D61155680B637A0B647C09657B0A667F0B667D0A657E09667F09667F09677E0B687F09688108667E09657D0B647B095B72034457597783CBD1D4E0E0E0E0E0DFDDDEDDDFDFDFDFDFDEDDDDDDDDDEDDDEDFDEDEDEDDDEDEDCDDDDDDDBDADCDBD9DBF5F7F77EA7B100546B0B6A8209677E086880076880086780096881096A810969822A5D75BD6C7DEC6371C9505C9B4F55D4C1BFDFDFDDECF2F198B5BC4577853670812566771D6274165D70135B70145E7314607319617523667A2A6B7D367386477F8F5E8F9B80A9B5A4C3C9C7DEE0E3EEEFF0F5F6F3F5F5ECECEBE3E4E2DBDCDBD8D7D7DDDBD8CDC4BBB49B87A3785BA97048C07D4DD48B57DC8F5ADE8D59DF8E59DE8E5ADD8C5BD78A5DB17655C9B9AFE3E4E3DDDCDBDBDBDADBDADBDDDDDDDCD9DAD8D7D6D6D7D6D4D5D4D6D5D5DAD9D7DAD9D5D0C3BBA97A67B96D51DB8267E1846AE08569E08268E18268DF8266E08761E89861E39958E19855E19954E49B53E49A52E3984EE5994FC3864ADAC1A7E0DED9D2D2CFDADADAD6D6D7D6D5D5D7D6D7D6D6D7D6D5D6D6D5D5D8D7D7D6D6D4D8D8D8D8D8D8D7D7D7D3D2D2D6D6D6DBDBDBD9D8D9D4D4D4D3D3D3D5D5D6D6D6D7D5D5D6DDDCDDD9D8D8D7D6D6D5D5D5DAD8DAE5E5E5E9E8E9E5E4E4E3E3E3E4E4E4E7E7E6E0E1E1E5E5E7E4E4E4E6E7E7E8E8E8E4E3E3E6E5E6E5E5E5E4E5E4E1E1E1E3E2E2E5E6E5E5E5E6E3E3E3E2E2E2E4E4E4E3E4E3E1E0E0E5E3E4E1E1E1E1E2E1E6E5E3FFFFFF93B5BD0550650C677E0A667D0A657D0C667E0A667E0B677E09667E09657E0A667F09688208688008687F0C687F0A637A095D740242574C6C78BEC7CADCDBDCDBDBDADDDDDDDFDFDFDDDCDEDEDEDDDDDDDEDEDEDEDDDDDCE1E0E0DCDADCDDDCDCF1F1EFB9D3D80C5A6F0A68810A677F08667E07698107677F0A698009687F086981215F76B3697EEF6072D753629F3A43B38B8CE1DEDDE1E2E0F5F9F7F5FEFEEAF6F6E2EFEFD9EAEBD1E6E9CBE0E4CCE1E5CFE3E7D5E8EADEEDEEE0EEEDE6F2F2EEF8F9F2FAFAF6FAF9F3F3F1EAEAE9E3E2E2DCDCDED9DADAD9DAD9DDDEDDD7D9D8DDDAD7B9A3959C6E52AC6F46BE794CCD8454D78A58DE8E5BDF8F5BDD8D5BDD8B5BDA895BDD8D61D1855FAD7A62D3C9C3E4E4E4DADAD8DADAD9DBDADADCDCDCD9D9DAD6D6D5D9D9D7D4D4D2D4D3D1D7D5D1CAB8AFA77360B8644BD67A5FDB7E64E08168E1846BE18269E18168E08561E89560E6995BE29857E19656E29856E69D59E29852E69A52C98549D1B090E8E4DAD4D4D1D2D2D2DADADAD5D4D5D5D3D5D7D7D8D6D6D6D6D5D5D6D4D5D5D3D4D7D7D7D5D5D6D6D5D5D8D7D7D6D6D6DCDCDDD8D7D8D6D6D6D5D4D5D7D6D7D3D3D3D4D4D4D9D8D9CAC8C9C6C6C6D7D7D6D9D9D9D5D5D5E4E4E4E9E9EAE6E6E5E2E1E1E5E5E5E4E5E4E4E5E5E3E3E3E3E3E3E5E5E4E6E6E6E4E4E4E4E4E5E6E6E6E5E5E5E5E5E5E5E5E5E4E4E4E2E2E3E1E1E1E0E0E0E3E3E2E4E3E3E3E3E3E1E0E1E1E1E1DFDFDEE6E5E5EBEBE9FCFFFF769CA805546B0F687F0A637A0B657F09647E0B667E0A667E0D677F0B667E09657E09677E08677F0C69800B687F086178095B70004052335965AAB5BCD8D9D9DBDCDBDFDFE0DFDFDFDDDDDDDDDDDEE1E1DFDBDBDADDDDDCDEDEDFDCDDDDE6E5E3E7F4F436748505617B09657F07647D07667F07677F05647C07667C07687F155C73A16278ED596EDF4F62B93F4C985256D7CAC7DBDCD9E4E3E2E9E8E8ECEBEAEDEBEAEFEEECF0F0EEF1F1EEF5F4F2F1F0EEEFEFEDEEEDEBE9E7E6E2E1DFDFDFDEE0E1E1DBDADADCDBDBD8D9D9D8D9D9DADADBDADBD9D5D7D6DBDBDBDCDDDCDACEC5A57056C17650D18557D68858DC8C5CDD8B5BDA8658DA885DD9855BD9855BD8855CDB8861C67A59AE8674D9D6D2E0E1E0DFDEDDD8D8D7DAD9D9DDDDDDDBDBDBD7D7D6D6D6D4DBDAD9D6D2CDC0A79B9E6350BE684ED8765DDC7860DF7B64E07C66E07F68E07F66DE8360E69461E4955AE49758E39757E59859E39757E29657E69959D18A50CFA685ECE3D9D7D7D5D6D6D4D8D8D8D6D7D6D8D8D7D6D5D5D7D6D6D4D4D4D6D6D4D8D8D8D8D8D9D6D6D6D4D4D5D5D5D5D8D8D6D7D6D6D7D7D7D6D6D5D6D6D5D8D8D8D5D5D5D6D6D7D3D3D2DADADAC4C3C3C7C6C6DCDCDDD6D6D6D6D5D6E5E5E6E5E5E5E9E9E9E5E6E5E3E2E2E4E4E4E6E6E6E5E4E5E0E0E0E5E5E5E5E5E5E5E5E5E3E3E3E3E3E3E4E4E4E4E4E4E3E3E3E3E3E4E4E4E4E0E0E0E3E3E3E3E2E2E1E1E1E1E1E1E1E2E0E0E0E0DFE0DFE3E3E4E4E4E4EDEDEBF7FFFF5A8895085770126B820A647D08657D0A667E0B677E0B667E0B657D0B667D0A657E07657E07657D08667D07637A076178085E720047591C49578B9DA4CED2D3DCDCDBE2E2E2E0E0E0E0E0E1E1E1E0DEDEDCDCDCDBDBDBDAD9DADAE3E1E1FBFEFC79A4AE0159720A698208667F07657F07657F08677F07657D07667C0E5A6F8A5B71ED5B6FE65264D44C5A9A3841B79596DEDCD9DFDFE0E2E1E2E2E1E2E6E6E6E3E3E4E1E0E0E5E5E3DFDFE0DCDDDDDEDEDEE0E0DFDEDEDDDEDEDDDEDFDEDBDCDDDCDCDCDCDDDCDCDDDED9DADADBDBDBDADAD8DADAD7DADBDADFDEDBCCADA1B96F50D8855CDA875BDF895DDC855BDA845ADA815CD67E5AD8805DD87F5DD77E5DD98264B76E54B8998CE0DEDBE0E0DFDCDCDCDCDCDBD4D3D2D6D6D5DCDBDADADBD9DADBD8D7D1CCB7988EA15E4BC36951D9795EDF7B63E27A65E17866DE7764E07963E07E60E58E5EE5955AE4955BE7985DE39359E49659E5985AE3965AD78E56C89A76ECE2D7DADAD6D1D1D1D6D6D6D3D3D3D4D5D5D2D3D3D8D9D9D5D5D6D4D3D3D4D4D3D5D5D5D5D4D5D5D5D5D8D8D7D8D8D8D6D7D6D6D7D6D8D8D7D6D5D4D7D7D7D8D8D8D8D7D8D6D5D7D4D3D4D4D4D3DCDCDCD7D7D6D9D8D8D8D8D8D8D7D8E8E8E8E7E7E7E1E1E0E3E3E2E5E5E4E7E7E6E7E7E7E3E3E3E2E2E2E6E6E6E4E4E4E4E4E4E2E2E2E2E2E2E2E2E3E3E3E3E5E4E5E3E3E2E4E4E3E2E2E2E2E2E1E1E1E1E0DFDFE2E2E1E2E3E1E0E1E0E3E3E2E2E1E1E3E3E3E7E7E7F5F3F2EBF6F6467B88085C720F6A8108647B0A677F0C687F0B667E0A647C07637C07627A07647B06657C08647C06637B05637B076179095D72014B5F083C4C637D86BFC6C9D6D7D7DDDDDDDFDFDFDBDCDBDEDDDDDFDEDEDFDEDFDEDEDCDEDEDDF5F4F3BFD7DA105B6F08667F07647D07657F06657E06637B07627906627707596D6E586EE55C6FEB5366DE4F60B53F4B9A595ED4C8C5DEDFDCE0E0DFE1E1E1E4E3E3E1E1E2DFDFE0DDDEDDDEDFDFE0E1E1DFE0E0DDDDDCE1E1DFE0E0E0E0E0E0DFE0DFDBDADADDDDDDDCDCDDDBDBDBD9D9DAD7D7D7D7D7D4D9D9D8E0D8D2BD8774CC7352DC815BDC815CD97E5CD87F5ED77D5ED57A5DD57A5DD2775CD2775CD3785DD0785FAA6754C7B2ABDDDDDBDDDEDBDEDEDDDADAD9D8D8D7DDDCDBD8D8D5DBDCD7D2C8C1A67F72A65E4CCB725CD87A62D97861DF7964E17966E17B66DD7761E07B5FE88B60E7925CE5935AE7945AE6955CE4935AE49559E6985BD98E58C5936DEFE1D3DDDDDAD6D6D4D6D7D6D6D6D6D6D5D5D4D3D4D7D6D7D6D6D5D8D8D7D7D7D7D5D5D6D2D2D2D8D7D7DBDADBD8D8D8D3D2D3D6D6D7D6D7D7D6D6D6D7D6D7D9D9DAD7D7D7D8D7D7D8D7D7D7D6D7D9D8D9D7D7D7D8D8D7D5D4D5D6D5D6D8D7D7E6E5E6E5E5E5E2E2E2E3E3E3E5E5E4E4E5E4E2E1E2E6E6E6E4E5E5E5E4E4E3E4E4E4E6E5E2E2E2E1E1E1E2E1E1E5E5E5E3E3E4E2E2E2E3E3E2E3E3E3DFDFE0E0E1E0E2E2E2E1E1E1E0E0E1E4E4E4E6E6E6E4E3E4E4E3E4E3E3E3E7E6E6FAFAF8DEEDEF36707F065C740C67800A647D09657D09657A0A647B08637C08647D08657B07647B08647D06637C06637908627A076175075D73085469003B4C385C67A1ACB2D4D5D6DCDBDCDCDBDBE0DFDFE0E0DFE0E0E1DEDEDEDEDEDEE7E6E6EEF8F8427D8C025F7807657E07627B06627C076179076177086478055E7254586DDE5C71ED5266E55466D04E5CA03E47B69192E0DEDCE2E2E0E2E2E1E3E4E3E2E1E1E1E1E2DCDDDBDDDEDCE0E0E0DCDDDCDBDBDADBDBDBDCDCDCDEDEDEDFDFDFDBDADADEDDDEDCDCDDDDDDDCDBDBDCDCDBDBD9DAD9DCDEDCD3BDB3B96953DA7459DA775BD7775ED5775ED5775FD5785FD3765ED0755CD0745BCF725ACF725AC46B54A46B5DD6CBC6DDDDDBDCDCDBDCDDDCDADAD9E1E1DFDEDEDCDAD7D2C6B6ADA27465AF6350D17764DB7C67DE7C68DD7966DF7867DF7765DD7862E07F61E68960E48D5DE48F5AE6925BE69159E5925AE39258E59459D88B55C5906BEADCCDE0E0DCD8D7D5D9D9D9D6D6D5D7D6D6D6D5D5D5D5D5D8D8D8D5D4D4D7D7D6D6D6D6D3D3D3D4D3D2D7D8D6D9D9D9D8D8D9D8D8D8D7D7D7D8D8D7D7D7D8D9D9D9D4D4D5D3D3D3D8D8D7DBDADBD7D7D7D5D4D5D9D9D8D9D9D9D7D7D6D7D7D7D6D6D6E5E5E4E5E5E5E1E2E1E3E3E3E0E0E0E4E4E4E5E4E3E3E3E2E2E2E2E2E2E2E2E2E2E2E2E2E2E2E2E6E5E7E6E6E6E5E5E5E2E2E3E2E2E2E4E3E4E2E2E2E5E5E5E4E4E4E5E5E5E2E2E3E1E1E1E3E4E4E2E3E3E2E2E2E0E0E1E2E2E3E4E4E4E8E7E6FAF9F8D4E7EA2E6A7B075C730C667E07617907637809637A0A647B0A637B07627A08647B05647A056478076377086379066177076175085D7208586C004456194856778D96C4C9CEDCDBDCE1E0E1DFDEDEDDDDDCDFDEDEE3E3E3E1E2E1F8FAF990B4BB03536A0A637D065E77065F780A647C0863790A667C0363783A5A6FD25F73EF5368EC586CE05868BD49559B555BD2C2C1E3E3E1E4E3E3E0DFDEE3E3E1E0DFE0DCDCDCDCDCDBDBDBDBDBDCDADBDBDADCDCDBDBDCDBDEDFDEE0E0E0DFDFDEDCDCDCDAD9D8DADAD9DADADADDDDDCDBDCDBDFDBD8BF9086C15F4FD96F5ED7705ED77161D37161D27261D2725FD2735ED1735ED0715DCC6D59CD6E5BB25A4AAF877DDBD8D4DFDFDDDBD9D8D9D9D8DFE0DDE0DFDCD4CBC3B091859F6653BB6E5AD27966DC7D6BE07B6BE17B6BDE7866E27B6AE07A65DF7D5FE88B62E58A5DE2885BE58B5AE68D5AE78F5AE58E56E69156DC8A54C68D67EAD9CAE3E3DED9D8D6D5D4D3D9D8D7D4D4D2D4D3D4D8D8D7D5D5D6D3D3D1D5D4D3D5D4D2D6D6D5D5D5D4D5D4D5D6D6D5D6D7D6D5D6D5D9D9D9DADBDAD2D2D2D4D4D4D9D9D8D3D2D3D4D4D4D3D2D3D9D8D8D6D6D6D5D4D5D9D8D8D5D5D5D6D5D5D6D6D7D5D4D5E4E4E4E3E3E3E3E4E4E2E2E2E3E4E4E5E5E5E5E4E3E5E4E4E6E5E4E2E1E1E3E3E3E4E4E5E4E4E4E5E4E5E4E4E4E5E5E5E3E2E3E2E2E2E2E3E2E3E2E2E3E2E3E3E3E3DEDEDFE3E2E3E4E3E3E1E0E0DEDEDEE2E3E2E3E3E2E2E3E2E2E2E3E3E3E3E3E3E2FBFCFBD2E6E92F69790659700D667B0B6479086178096379076079076178076278046278076378076277066076055E77066077075F75075D730A5E72065468054455416873A0ADB3D6D9D9DFE0DFE0E0DDE1E1DFDFDFDFDBDDDCE7E7E6D9E8EB246274045872075D77065E7607627A08637B09657C0462791D566CB56074F0596CED5A6DE95D6ED65663AB444BAA777ADED5D6E1E0E0E1E1E0DADAD9DADAD9DDDFDCD8D8D7DCDCDCDDDDDCDADBDADFE1E1DDDEDDDEDEDEDDDEDDDEDFDFDDDDDCDBDBDBDCDDDDD9D9D9DCDDDDDBDCDAD4BFB9B06258D06559D56A5DD46B5DD0695CD06B5DCE6C5CCC6B5CCC695BCD6B5CCC6B5CC9665AC8655AA2554CC4ADA6DFDFDCDFDEDDDBDBD8DADAD7D7D4CDBFABA1A07062A55E4CC4705CD77967DD7A6ADE786AE07A6CE0796AE07967DD7963E27F63E78A62E58B5EE58B5EE68A5EE98D5DE88C5EE38857E98D58DD8651C88C65ECDBC9E5E5E0D4D4D2D6D6D5D7D8D8DAD9D9D5D4D5D7D7D7D9D9D9D8D8D8D1D1D0D5D6D4D7D9D6D7D7D7D6D7D6D7D7D7D7D6D7D7D7D8D3D3D3D4D5D5D7D7D7D8D9D9D4D4D4D7D7D6D3D2D2D3D3D2D6D6D7D6D6D5D6D6D6D5D4D5D6D6D6D3D3D4D4D4D4D4D4D3D6D6D6E5E4E5E4E4E4E6E5E6E5E5E5E5E5E5E7E7E7E3E3E2E5E4E4E5E4E4E4E4E4E7E6E7E3E2E2E1E0E1E1E1E2E4E4E5E5E6E6E4E4E3E2E2E2E4E4E3E6E5E6E2E2E2E2E1E2E2E3E3E0E1E0E2E2E2E3E3E2E5E5E4E3E4E4E0E1E0E3E3E2E1E1E2E4E5E4E4E3E4EAE9EBFAFAFAD4E7EA306A7906586D0E647C085F770960780A627A08617906617707637908637A075F7808607807617A07617A08627A08637A066077076075095D72014B5F154A5B617F88B6C0C5DDDEDEE3E2E0DCDDDBDCDCDCDEDEDDF1F6F577A0AA004C61095E75065D73076079055F7807617907627A0F566E976479EE5F72EB596CEA596EE2596ACC515D9A414AB9979BDDDBDADFDFDDDDDDDDDDDDDCDADADADCDCDCDCDBDCDEDFDFDDDDDCDCDCDCDDDDDDDCDCDCDBDBDBDADBDCDCDDDDDDDCDDDADBDADCDCDBDADBDAE0DAD6B37E77BF5A52D5675ED3685FD0695ECE675DCB655BCB675CCA645DCA635CCA645EC8625DC9625DBA5653A76C69D8D0CBDBDBD9DDDDDADBD8D3CABAB3A57E719E5D4AB86652D07463D77867DE796ADE786ADF7769DF786AE1796ADF7864E48365E78963E68960E88C61E48A5DE48B5BE3895BE4885BE78A5BDA8152C98A66EDDBCAE3E4DDDCDDD8D8D8D6D6D6D6D3D3D4D7D7D7D6D5D5D9D9D9D6D6D7D7D6D6D7D7D6D8DADAD8D9D9D3D3D4D8D8D8D9D9D9D7D7D7D7D7D8D5D6D7D4D4D4D5D4D3D7D7D8D8D8D9D7D8D7D8D7D7D6D5D5D5D5D5D6D6D6D8D7D7D6D6D6D4D4D3D3D3D3D6D6D6D9DAD9D9DAD9E5E5E4E3E3E3E5E6E6E4E4E3E5E5E6E5E5E5E2E3E3E4E4E4E2E2E2E4E3E3E6E6E7E3E3E3E6E5E5E6E6E6E3E3E3E3E3E4E2E2E1E4E4E4E5E5E4E4E4E5E3E3E3E2E2E3E3E3E2E3E3E2E2E3E3E3E3E4E4E4E4E3E3E4E0E1E1E4E4E3DFE0E1E4E5E5E1E2E2E4E4E3E8E8E6F8FAF8D7E9EC396F7F05546A0D637A0A607A08607807617708627909637A08617906617907617A08627A09627B09647C09657F07637C06627906617709617707596E03485B235260798F96C1CACBDBDDDCDCDCDBDDDDDCEBECEAD2E6E91F5D6E03576E075D7409607A055F7708617907637C085B74706177E86577ED596BEB586DE8586BDC5765BC4753934850C4AFAFD9D8D4DFDEDBD9DAD7DADAD9DCDCDCDBDBDCDEDEDDDDDDDCD8D9D8DBDBDBDADCDBDDDDDCDBDBDBDCDCDCDBDBDAD7D8D5DCDDDAE2E0DEC7A6A3A8514DCE615ECE625FCC6360CB635FCA635DCA635DC9625FC65F5EC55B5BC75E5FC65B5EC75B5FA74D4FBF9C99DEDDD7D7D4CECBBCB5A88579995D4BAC5B47C76D58D57562DC7667DD7768DD7669DE766AE1796BE27969DF7964E48568E88A65E68A62E58962E58960E5885CE68B5EE58A5DEA8B5FDA7F56C88B6BEEDACBE2E2DCD5D7D1D5D6D2D6D7D6D6D6D5D6D6D5D5D5D5D5D4D4D3D2D2D6D6D7D8D9D9D6D6D6D7D7D8D7D8D8D5D6D5D6D6D6D8D8D8D7D7D7D7D7D8D7D7D7D8D7D7D9D9DAD7D7D7D4D4D4D3D3D3D7D6D7D7D6D7D6D6D6D4D4D5D7D7D7D9D9D9D4D4D4D5D4D5D9D8D8D7D7D7D6D5D6E5E5E5E4E4E4E3E3E3E3E3E2E6E6E6E1E2E1E2E3E2E1E0E0E1E1E1E0E0DFE2E2E2E2E2E2E7E5E6E5E4E5E4E4E4E3E3E3E3E3E3E0E0E0E3E2E3E1E2E1E3E3E1E0DFDEE3E3E4E5E6E5E0E1E0E1E1E1E2E2E1E0E0E0E3E3E3E2E2E2E0DFE1E2E3E4E3E3E4E1E1E0E2E3E1E9E9E6F9FAF9DDEDF0437582024F650C627A08607608607807627907607807627806627908637A09637C0A617D06607B06627B06647C06647B06637A066278076075085E73045165023F4F2F576284999CCBD1D2D6D6D7DEDDDDF7FAFB7EA2AD004A61095F78065E7705607606617A07637C056079445A6FD76A7DF05B6FED5A6DEB576AE75768D54F5EAA3A4995565DCABAB8D8D8D3DCDDD8D8D8D5DEDEDEDEDEDEDFDFDEDCDCDCDBDBDBD8D9D8DDDFDFDCDDDCDDDDDEDBDDDBDDDDDCDBDBDADEDEDCD5C5C1A35C5AC15555CD5D5CC75A5AC95E5FC85D5DC75E5CC45C5BC3595CC2585DC0545CC1545EC45660B94E58A66367E0CFCBCEC0B8AB8A7E996050A25642C16852D0715DD77261DC7465DD7466DE7568DF7668DE7266DE7666E27D67E68467E88966E58863E68965E58966E68965E4865FE78A61EB8D64D87F5AD0977FF0DFD3E2E2DCD7D7D2D8D8D4D2D2D0D4D4D3D4D4D4D5D5D4D7D7D7D6D6D6D1D2D2D6D7D7DAD9D8D5D5D4D6D6D6D7D7D7D5D5D5D8D8D7D6D6D6D7D8D7D6D8D6D4D5D5D4D4D4D6D6D4D9D9D9D7D7D7D4D4D4D2D2D1D5D5D5D5D6D5D5D4D4CFCFCFD7D7D7D8D9D8D6D6D6D6D6D5D8D7D7D5D5D4E6E6E6E6E5E6E2E1E2E3E3E4E2E2E2E3E4E3DEDFDFE0DFDFE1E1E1E2E1E1E4E4E4E4E4E4E4E4E4E3E3E2E0E0E0E1E1E2E2E2E2E0E0E0E2E2E1E1E1E0E2E2E0E3E3E1E2E3E2DFE0E0E2E1E2E0E0E0E3E3E4E2E2E2E0DFDFE0E0E0E0DFE1E3E3E4DEDEDEE2E2E2E2E2E2E3E3E2EAEAEAF4F4F3E9F6F7598893014C620C627A09607A09627A0A647B08637B08647C07637B07617A09627B07647C07637B09637C07627C06627B076279066277055D72085D730B5A7101475B043C4C436571AEBBC0D9DADAE8E8E7DEEDEF256274045C7409637B06617906617A06627B036179215970B5667DEF5B72EA576BEB566AEB5669E15364CB4A5B9D37459D686ECEC2C0DADAD7DDDDDBDADADADBDBDBDADBD9DEDEDEDBDBDBD7D7D7DCDCDCDADADADBDCDCDBDCDAD8D9D6DCDDDADCD5D2AD7978AF4B4FCC5C60C9585BC7575BC5575CC4595DC3565BC2565CC2545EBF535CBE535FBE515FC0515FA84751C28E8DBB958E9B6055A65A4BBD6855CD705DD87563DA7364DD7266E17569E07469DF7469DF7467DD7565E17B65E78467E78565E88666E68665E98A69E78666E68464E88866E88765D37C5DD5A38EF0E5DCE3E2DFD8D9D4D7D8D2D8D8D6D4D4D4D5D4D4D7D6D6D6D6D6D3D3D3D7D7D5D5D6D5D4D4D3D6D6D5D5D7D6D8DAD7D7D6D6D6D5D5D3D3D3D5D5D5D5D5D5D2D1D2D7D8D6D5D6D6D7D7D7D4D4D3D9D9D9D5D6D4D5D4D4CFCFD0D8D8D7D4D4D3D2D2D2D3D4D3D6D6D7D5D5D5D8D7D7D8D7D7D7D6D5E6E6E6E2E2E2E3E3E3E8E8E8E3E3E3E4E4E4E2E2E2DFDFDFE2E2E2E5E5E5E5E4E4E3E3E3E4E5E5E6E5E6E2E2E1E2E2E2E3E3E4E3E3E4E4E5E6E6E6E6E4E4E4E2E2E2E2E2E1E2E1E2E1E0E0E0E0E0E1E0E1E4E4E4DFDFDFE1E0E0E3E4E5E0E0E0E0E1E1DFDFDFDFDFDFDDDDDDE4E4E4E5E5E4F2F2F0F6FEFE789FA80850650A60790E667D0C647B09627C07637B08627B07627905607906627B07637B076178065F7909617A086178066076075F760A60790C5F760B5B710A596E003F54355C6BCCD3D6DBDCD9F8FDFA97B9C00451680C668007607907607806607905627B0C5B73876076EB5E73EA5569E95367EB5569E8576ADD5364C84A5C9837459F6E72D4C8C7DCDBD9DDDDDBDEDEDDDBDCDADBDBDBDBDBDBDBDBDADEDEDEDDDEDDDADADADADADADDDCDAE2DCD9B28887A4494DC85B5FC3575CC15359C1515AC0515BBF505BC1505DC0505DBC4D5BBC4E5CBA4E5EB84B5BB64954B05052AC5F58A4564ABD6555D17262D57465DB7568DF7669E07369E07168E07168E07067DD6F64DE7363E27C65E58165E48162E58263E48363E48262E68465E98568E78565E68567D07F65DBB3A2F2EBE3DADBD6D3D3CFD3D4D1D7D7D5D3D2D3D8D7D8D8D9D8D6D6D6D6D6D6D6D6D6D6D6D5D2D2D1D1D0CED7D6D6D5D4D5D9D9D9D8D8D8D5D5D5D6D6D6D6D5D6D1D1D1D3D1D2D8D7D8D5D6D6CCCCCCD6D5D5DCDBDCD9D8D8CDCCCCCDCBCCD6D6D6D5D5D5D2D2D1D5D4D4D8D8D8D8D7D7D5D4D3D5D5D5D6D5D5E7E6E6E4E3E3E3E3E3E3E3E3E6E5E6E5E5E5E3E3E3E5E5E5E4E4E4E4E4E4E8E8E7E3E3E2E4E4E4E5E5E5E3E2E2E2E1E2E4E4E4E5E5E5E5E5E4E3E4E4E3E2E2E2E2E3E2E3E5E2E2E3DFDEDFE2E0E0E1E1E0E4E5E5E0E0E0E0E0E0E2E2E2E2E2E2E1E1E0DFE0E0E0E0E1E1E0E1E3E3E3E2E1E3E7E6E5F0EFEEFEFFFFA1BEC51B5D72075C760D657D09627B08637B07627C07637C05617906617B066079055F77075F77085E76065E75065E76075E770B617B0A5F78075A73095D750D5D750340558399A0DFE0DFE3E3E2F1FAFB4B7E8D03597209627C06607906617807627B045D7450586EDA5F75E94F65E95367E95669E9556AEA576ADD5465C74D5A9B3B45A16E73CEC0C0D9D9D6DCDCDBDDDDDCD7D8D8DDDCDEDCDBDCDCDDDFDCDCDCDAD9D9DDDDDCDEDAD7B590909A4149C0525BC15159BF4E5ABE4D5BC04C5DBE495BBB4759BC4759BB475AB94558B64556B74856BC525AC55D5DC7635DC66459D06E62D77365DD7367DE746AE0736AE0716BE06F6ADF7069DF7268DE7164E17765E47E67E58066E27B62E68063E68163E68163E68364E38262E78468E27F63CE826AE4C2B5EFEBE5DBDCD8D9DAD6D6D5D3D5D5D4D6D6D6D5D4D6D6D5D6D4D5D4D1D3D1D4D3D3D6D7D6D7D7D7D1D1D1D7D8D8D7D7D7D2D3D3D5D6D8D5D5D6D6D5D5D5D5D5D6D6D6D2D2D2D5D4D4D9D9D8D8D8D8D4D4D4D5D5D4D3D3D2DAD9DAD0D0D0D2D2D2D3D3D3D6D6D5D7D7D7D6D5D6D9D8D9D6D5D6D3D2D2D3D2D3D7D7D7E5E5E5E5E5E6E1E1E1E3E2E3E4E4E3E1E1E0E1E1E1E4E4E4E4E3E3E4E4E4E3E3E3E4E4E4E2E2E2E3E3E3E2E2E1E4E4E4E4E4E4DFDFDFE7E7E7E3E2E2DEDFDEE0E0E0E3E2E3E1E2E1E2E3E2E1E1E1E1E2E2E1E2E2DFDFDFE2E2E2E4E3E3E0E1E1DDDDDEE0E1E0DEDEDFE3E2E4E0DFE0DFDEDFE1E1E1E5E5E4EEEEECFFFFFFCDDFE33B748402546C0C657C0A647B06627B06627B07627B06607A065F7A065F78085F78085F78065E76075F76096078085F7A095E79075C760B5F790D5E78055169225263BFC9CFE1E1E0F2F3F2C9DDE215576C055E76075F77075F78065F770460771F536AB25D74EC5269EB5469EB586BE95669E9586BE75A6BDD5A66CB505DA33D49995D63C2AEACD6D4CFDBDAD8D8D8D8D8D8D8DDDCDCDCDDDCDCDDDCDCDEDAD9D2CFAE88888D3640B34252BD485ABC4759BC475ABA445AB84156B84258B64155B33E50B44253BA4A58C4555DCD6162D36A65D66C66D86E66DB7068DC7068DF726CE0706DE1726EDF6F6CDF6D69DF6D67DC6D64E07668E37B67E27A63DF7861E27B64E57C64E77D65E57D63E67E64E88064E88265D97A61D08D79E9CDC2E8E4E0D9D8D5D9D8D7D8D8D9D7D7D7D7D7D5D6D6D7D6D6D6D5D5D5D6D6D6D6D5D5D3D2D2D5D6D5D4D4D4D3D3D3D5D6D7D8D8D8D6D6D6D3D4D4D3D2D4D5D4D4D1D0D0D7D6D7D3D3D2D7D8D7D6D6D6D9D8DADBDCDCD2D2D2D3D3D3D6D6D6D4D4D4D6D6D7D8D9DAD5D5D6D5D4D5D6D5D5D6D5D6D5D4D5D2D1D1D1D1D1D7D6D7E4E4E4E2E1E2E1E0E1E2E2E1E5E5E4E2E2E1E4E3E3E1E0E1E6E6E6E4E4E4E1E0E0E3E3E3E3E2E3E1E1E1E0E0E0E4E4E4E1E1E1E0E1E0E1E1E1E0E0E0E0E1E0E2E2E1E0DFDEE2E1E0E2E2E1E1E1E1E1E1E1E2E2E2E1E1E1E0E0E1E3E3E3E2E2E3E1E0E1E0E0E0DFDEDFE2E2E3DEDEDDDEDDDDE0DFE0E2E1E1E5E5E4EDECEBFDFDFAE9F5F567939F0A556C0A627A0A657D056179076079065E77055D77065E76065D76065D77065C76065D75065E76096079085F78075F7807617A0A627B0A607800465E5E7E8BDDE1E1E2E1E1FAFDFE8BADB7024D650B617A055C76075E76075E7708536A74566CE5596FEA5067EB576CEA576AE9586CE8586CE85B6BDE5866CF505DAC404D90474EAC8989CBC0BED6D5D2DBDCD9DCDCDBDDDDDBDEDDD9D6CDC8A57A7A882F39AD3B4DB74156B43D54B43E56B53F56B23D52B64153B84553BE4C58C7545DD15F64D66467D96768D96867D96966DF6D6BDE6D6AE06E6CDF6E6BDF6E6CDD6A6AE06E6BDC6B68DE706ADF7166E37868E47B67E27864E47B66E37963E27863E67C66E57B65E47C64E67C63E77C60D2755FD8A193EEDED8E0DEDBD6D6D4D7D7D7D9D9D8D7D6D6D7D6D6D7D6D6D6D6D7D3D4D3D5D6D5D8D9D8D8D8D6D6D6D6D5D5D5D1D2D2D0D0CFCFCFCFD5D6D6D6D6D6D6D6D6D6D6D6D1D2D2D6D5D6D8D7D8D3D3D2D3D3D4DAD9DADAD9DBCCCBCCD1D1D1DBDBDBD8D8D8D9D9D9D8D8D8D9D8D9D7D6D7D4D4D4D5D4D4D7D6D6D5D5D5D5D5D4D3D3D3D7D7D6E4E4E4E0E0E0E3E3E3E5E4E4E3E3E1E2E2E1E3E2E2E1E1E1E2E2E2E3E3E3E3E2E2E3E3E4E2E2E2E3E3E3E3E2E3E3E3E3E4E4E4E3E3E3E1E1E0E1E2E1DFDFDFDEDEDEE0DFE0E3E2E3DFDFDFDEDEDEE0E0E0E3E2E3DDDCDDDEDEDEE2E1E2E2E1E1E2E1E2E1E1E0E1E2E2E2E2E1DEDEDDE0E0DFE1E1E1E1E1E1E1E1E1E2E2E1EAEBE7F4F4F2FCFFFFA1BFC621627303556C0D637C085E79095F77076076065E76085F77065F78065E77075E78085F79085F79075F78076079045E7807617A095F780859720A46599DAFB7E3E3E4E3E3E3EFF8FA4F7D8E004C64075B76055A73055B740459722E4E65BF5C73EC546BE65269E8556BE9566AEA576BEB596BE8586BE05666D25060B94553973A45975A60B29091CBBCBBD5CFCDDAD3D2C2ABAB995F628E313DAA394DAF3A4EB03D51B54154B84456C04B5BC8545FD25F65D76568DC6A6BDD6A6BD96666DA6769DB6769DE686ADD6669DF686ADE6A6ADE6B6CDE6B6BDF6B6CDE6B6ADF6D69E17068E17369E57969E47866E37767E57866E47764E57864E57863E77B66E77B66E77C65DB735CCE7C68E4BEB0EFE6E0D8D7D4D3D3D1D7D7D6D9D9D9D7D6D7D5D5D5D7D7D7D8D7D6D9D9D9D8D7D8D9D9DAD5D6D6D4D4D4D6D7D6D4D5D5D5D5D5D4D4D2D7D7D5D9D9DAD1D1D2D2D1D2D3D1D2D3D1D2D3D2D3D3D2D4D3D3D3D4D4D4D8D8D9D8D7D8CBC9C9D1D1D0DADAD9D6D6D6D5D5D6D5D5D5D3D2D3D8D8D8D5D5D5CFCECED3D3D3D4D5D5D7D8D7D5D4D4DBDBDAE5E5E5E1E1E0E3E3E3E4E4E4E2E2E2E2E2E2E3E3E3E2E1E1E4E4E4E4E3E4E5E4E4E5E4E5E3E4E4E3E4E4E2E2E3E4E3E3E5E5E4E4E4E4E0E0E0E1E1E1E3E2E2E1E2E1E3E2E4E4E4E4E2E3E2E2E2E1E0DFDFE1E0E0E1E0E1E1E0E1E2E1E1E3E2E2E2E2E2DCDCDCDEDEDEE1E1E1E3E3E3E0E0E0DFDFDFE1E1E1E1E1E0E2E2E3E4E5E3E5E5E3ECECEAFEFFFED2E5E8528290074E640557720B5F7B065E75055D74075E76065E77055E770860790A617B086179096179086079065F7808607A095E77095F780451682B596AC3CDD3DDDDDCE4E6E6D3E6EA225F7101556E075E76065D76065E7807536D7E5A71E85D74E95469EA576CEA576AE95869EB586CE8566BE7566BE35768D75162CA4E5DB3444F9F4049994E53A46C6EA96F7296444AA9404BC04E5BC54F5ECB5462D15A66D45E68D8626ADA636ADB646ADB656AD86466D86565DB6769DB686ADC656ADE676ADD666ADB6368DD6669DE6969DF6A6BDD686ADE6A6ADF6D69E06D66E37268E47368E47468E57568E47568E57668E67667E77967E77867EA7B6BE67766D16F5ED59689EED8CFE7E5DFD8D8D5D6D5D3D6D6D5D7D7D6D5D5D5D6D6D7D5D4D5D7D7D7D5D5D5D7D7D7D5D5D4D7D7D7D4D4D4D7D7D7D3D3D1D2D2D2D6D6D6D4D4D4D0D0D1D6D6D7D4D4D5D5D5D5D5D5D6D2D2D3D6D6D6D3D3D3D4D3D5D6D6D6D9D9D9D7D6D7D4D3D3D9D8D9D6D6D6D4D4D5D5D5D6D3D3D4D4D3D3D3D3D3D4D4D4D4D4D4D4D3D4D8D8D7D5D5D5D9D9D8D6D6D6E3E3E3E1E0E1E2E2E3E4E4E4E3E2E3E1E1E2E1E2E2E1E1E1E4E3E3E2E3E2E2E2E2E4E3E3E3E3E2E2E2E3E1E1E1E5E6E5E3E3E4E3E3E3E1E1E1E0E0E1E2E2E3E2E2E2E1E1E3E4E4E4E2E2E2E3E2E2DEDEDEE2E2E2E4E4E5E1E1E1E3E2E3E2E1E2E0E0E0DFDFDFE1E1E1E1E1E1E1E1E1DEDEDEE1E0E0E1E1E1E2E2E2E3E3E3E1E2E1E0E0DFE2E2E2E8E8E6F5F6F5F3FDFC9BBCC2286475004C64075C74075F76065D75085F7807607A066079065D78085F7A085F78096176065E78075F7A086079065D76095D76004459557681D2D7D9DADBD8EDF1F2AFCCD30B4F63055973055B72065C75035A73385369CB657AEB586CE9576BEA566AEC596CE8576AE55569E6556AE7586BE35768DD5564D95663D0525DC24A53B6454DBA4851CD545CD75D66D95F69DE616BDE606ADD626BDB616ADB616BDC616ADD616BDB6069DB636BDC656BDF686EDE656BDE656BE0666CDC6368DD6668E06A6BDE6A6BDF6869E06A6AE16E6AE2706AE5726AE26F67E3726AE27168E6746AE27369E5766BE67369E8766BEB796DDB7067D07F78E4BDB5F0E6E0DDDEDAD6D6D4D8D7D7D6D7D6D5D5D5D4D3D3D4D4D4D6D5D5D6D6D6D7D8D7D6D6D6D5D4D5D6D6D6D3D2D2D6D5D6D3D3D3D2D1D0D2D2D1D6D6D6D4D4D4D0CFD0D4D5D4D9D8D9D6D6D6D3D4D3D7D7D7D8D8D8D4D3D3D8D7D7D6D6D6D8D8D8D5D4D5D6D6D6D7D7D7D3D3D3D2D2D3D4D3D4D6D7D6D5D5D5D3D3D2D5D5D5D5D5D5D7D7D7D6D6D6D5D5D5D4D4D4D4D4D4E6E6E7E3E3E3E4E4E4E5E5E5E5E5E4E6E6E4E1E2E2E1E1E1E1E0DFE4E4E4E2E1E2E4E3E4E4E4E4E5E4E4E2E2E1E0E1E1DFDFDFE1E1E1E2E2E1E4E4E5E3E3E4E3E3E3E4E4E3E0E0E0E3E2E3E4E3E3E0E0E1E2E2E3E1E1E1E1E1E1DFDEDEE1E0E1E3E3E3E0E2E1E0E0E0DCDCDCDFDEDEE1E1E1E0E0E0E1E1E1E1E1E2E2E2E2E3E3E2E0E0E0DEDDDEE2E1E1E8E8E7EBECE8FCFFFDDBEDEF6F99A411556800546A0A637B0A637C05617906617A08617A085F7908607A085F77055D76065D77086078086077075C7507587002415478909AD9DCDCDEDFDFF2F9F88FB2BB02465E075B76055C75055C770C556D845F77E96277E85468E9566AEB576CE8576BE55569E9576CEA596EE6586AE65869E65A6AE25968DB5662DA5762DE5B66DF5D68DD5E68DE5F6BDD5F69DC5E69DC5F6AD95D67DB5E69DB5E69DB5D69DF606CDC606ADD636DDD626BE0656BDE6469E0646BDE6469DF6669E16869E26C6BE36D6AE36C68E46E69E36F68E46E69E7706BE36E6AE56F69E77069E67269E7726CEA736FE06C67D0716ADBA19CF2DEDBEAE7E3D6D5D2D6D6D2D7D8D6D5D5D5D2D2D1D6D6D5D6D4D5D6D5D5D6D6D6D8D8D7D6D5D5D5D5D5D8D8D8D5D5D4D6D6D4D1D0D1D3D3D3D4D3D4D6D6D6D4D5D4D4D4D4D5D5D4D7D7D8DADADAD6D7D7D7D6D8D7D6D7D1D0D0D5D5D4D3D2D2D0D0D1D4D3D2D7D7D6D7D7D6D8D8D8D5D5D5D4D4D4D2D2D2CECECDCECECFD2D2D3D4D5D4D5D4D3D5D5D5D9D8D8D5D5D4D3D3D3D6D6D6E1E1E2DFDEDFE2E2E1E4E4E4E2E2E2E3E3E3E4E4E4E4E3E3E3E3E3E0DFE0E1E1E1E4E3E4E3E4E3E1E1E2E3E3E3E3E3E3E3E3E3E2E2E2E2E2E2E1E1E0DFDFDFE0E0E0E0E0E0E0E0E2E2E1E2E3E2E2E2E2E2DFDFDFE1E1E1E2E2E2E0E0E1E3E3E3DFDFDFE1E0E0E2E2E2E1E1E1E0E0E0E1E1E0DFDFDDE3E3E3E2E2E2DFDFDFE1E0E0E3E3E2E1E1E1DDDDDDDEDEDDE4E4E4E5E6E3F2F2F0F8FFFEC1DBDD5688940D586D025A7409657F07627B08627A07617B066079065E77065F77075E78085E77085E76075E75075B730552680B405295A7ADDDE0DEE1E2E0F2FBFC7AA0AD004B65095F7B075C780159732C546BBF667CED5B6FE9566BE8546AE8546AE6566AE65569E6556AE7596CE75769E9596AE85B6CE55B6AE35B68E35B67E15C67DF5D69DF5C6ADD5C69DB5C68DB5D68DD5F6ADC5E68DD5D68DC5C68DD5E69DE5F69DD5F69DB5F69DF636AE3666CE2666BE16669E2676AE5696CE76D6DE66D6CE26A68E56D69E86E69E26A67E76D6BE76D6BE76F6AE96F69EE736EE66E6CD56D6BD78F8DEACBC6EFE8E3E2E2DED6D7D2D7D6D5D7D7D7D4D5D4D7D7D7D3D3D3D7D7D7D8D7D7D7D8D7DBDBDBD3D2D2D2D2D2D7D6D5D4D3D4D5D5D5D3D3D3D1D1CFD2D1D1D7D7D7D6D5D6D0CFD0D5D5D5D9D9D8CFCFD0D3D2D3DADADAD7D6D7DADADBD3D3D4D4D3D4D6D7D6D4D4D5D7D7D6D9D9D8D5D5D5D5D4D5D2D3D3D2D1D1D5D5D5D3D3D3D0CFCFCECECDD2D2D2D4D3D4D1D0D1D4D4D4D7D6D7D5D5D5D4D4D5E2E2E3E2E1E2E1E0E1E3E3E3E4E4E4E1E1E1E5E5E4E6E6E5E4E4E4E0E0E0E0DFDFE2E2E2E0E1E1DFDFDFE1E1E0E5E3E5E1E0E1E1E1E1E1E2E2DFDFDFDEDEDEDFE0E0DFDFDFE0E0E0E1E1E1E3E2E3E2E2E2E0DFDFDFE0E0E0E0E1E4E4E4E3E2E2DEDDDDDFDEDEE1E1E1E0E0E0E1E2E2E0E0E0E1E1E0E2E2E2E0E1E0E0E1E0DFDFDFDFDEDEE3E3E2DCDEDDDDDDDDDFDFDFE1E1E1E4E4E2EAEAE8F9FAF9FAFFFFB6CFD4497E8E08556C00587308647E09637D076178065E77075F78085E78065D76065B73055C72085D730B5C72014A5F1C4A58AAB7BBDEDDDDE4E6E5F5FEFE739CA9004963075D77065C7704556F5D576EDF667DEC556CE9546BEA556BE7556AE6566BE7566AE9586AE8586AE5576AE65A6CE4596CE35A6BE55D6BE35B69E15B69E25C6AE15D6BDE5D69DF5D6BDE5B69DF5E69E1606CDF5E6BE05D6AE15E69DE5F67DF626AE1646CE1636AE26569E4676BE4686BE5696BE56A6CE5696BE66B6BE66B6AE76B6BE66B6CE76A6AE96D6CE86B68E06663D66867D38484E7BFBEF3E9E5E1E2DDD8D8D5D6D6D3D5D4D3D9D9DAD7D7D7D6D5D5D8D7D7D4D5D5D5D6D6D3D2D2D6D6D6D9D9D9D4D4D4D1D0D0D1D0D0D1D0D1D6D5D5D4D4D4D4D4D3D3D3D1D6D5D4D5D5D4D3D3D5D3D4D3D5D5D4D5D5D4D1D1D0D8D7D7D6D6D6D6D6D6D7D6D7D7D6D7D7D8D8D7D7D7D6D6D6D6D6D5D5D4D5D4D4D4D5D6D6D4D4D4D5D5D4D8D8D8D8D7D7D3D2D3CFCFCFD4D3D4D6D5D6D4D4D4D2D1D1D3D3D3D5D5D5E4E6E4E5E5E5E3E3E3E0DFDFE4E3E3E2E2E2E6E6E6E2E2E2E2E2E2E3E3E4E4E4E5E3E3E2E1E0E0E0E1E1E2E2E2E1E1E1DFDEDFE0DFE0E1E1E1E5E5E5E1E2E2E1E1E2E2E2E2E2E1E2E2E2E2E1E2E2E1E1E2E1E0E0E2E3E2E3E3E2E3E3E3E0DFE1DFDEDEDEDEDFE0E0E0E0E0E0E0E0E0E1E2E1E1E2E2DFDEDEE1E1E1E1E0E0DEDEDDDFDEDDE1E1E0DFDEDFE0DFE0DFDFDFDEDEDEDDDDDCE1E2E1E3E3E1EEEDECFFFFFEF7FFFEAFC8CD497E8C0B566C00577009617A096179065E76065C75065B72065D74095E75095C73095C7208596F02475B2C5362B6C2C5E3E4E3EAEBE9F3FCFC769FAA004A62065B76055B7712536D8C5F77E95E76E9526AEA556DEA566CE8576CE7596BE85969E75A6BE5586AE95A6DE75A6CE75C6DE75B6BE35867E45B6AE15868E35B6AE25A6AE15A6AE2596AE25C6BE25E6BE25D6BE35D6BE5606CE5626EE5626DE3636EE2636BE4636BE5666DE46569E7696DE6696CE5686AE5676BE7686CE9696DEB6C70E9696CE46668D76766D58482E7BBB9F1E4E2E3E2DED9DAD5DADAD7D8D8D6D4D4D4D6D6D6D6D6D6D5D5D4D8D8D8D5D5D4D4D3D3D4D3D3D3D2D2D4D3D4D9DAD9D5D5D6D5D4D6D1D1D1D2D2D1D1D1D1D5D5D4D1D2D1D2D2D2D3D3D3D3D3D3D4D4D3D2D3D2D4D5D4D4D3D4D5D5D4D4D4D2D5D5D4D7D6D6D5D5D6D3D3D3D2D1D1D4D3D2D3D3D3D5D5D5D2D2D1D7D7D5DADAD9D3D2D3D3D3D2D5D5D5D6D4D5D4D3D3D0D0D0D6D6D6D4D4D4D3D3D2D1D1D0D5D5D5D5D5D3E2E3E2E2E2E1E4E3E3E2E2E1E3E2E2E3E3E3E2E2E2E4E4E4E3E3E3E2E2E2E0E1E1E3E3E3E3E3E3E1E1E1DFDFDFE4E4E5E1E2E2DCDEDDE3E2E2E5E4E6DEDDDEE1E1E1E3E3E3E1E0E1E3E3E3E1E0E1E0E1E0DDDEDDE5E5E4E5E5E5E0E1E0DFDFDFDEDEDEE2E2E2DFDFDFDFE0DFE3E4E3DFDFDEE0E0E1E2E2E2DEDDDCDCDBDBDFDFDDE1E1DFE1E1E0E1E0E2E0E0DFDDDBDBE0E0DFDEDEDEDEDEDEDEDEDEE4E2E2E7E7E6EDEDEBFFFEFBF6FDFCB2CDD256889511576B004E65045A72095E77095E75085D74085C730A5E74085E73085D74095B7303485E37616FC0CBCDE6E6E4E7E8E7F6FEFC8BAEB8074D65015571075F79255169AD5F76EB5970EB546CE9556BE8546AE9576BE85669E7556AE8576CE75368E65468E75869E55667E55969E35969E45B6AE35A69E35A6BE35B6AE25968E55B6BE55D6CE55D6DE25A69E35C69E7606DE6606CE6636EE4626BE5626AE6636BE6646CE4606AEB696FE9686EEA696FEA686DE8676BDF6167D86B71D7888BE7BBBCF2E3E1E8E5E1DADBD6D2D3CFDADBD6D8D9D4D5D5D4D9DAD9D6D6D6D8D8D7D3D3D2D7D6D7D2D3D2D7D7D6D7D6D6D3D4D4D5D5D5D7D7D7D3D3D4D7D6D8D3D3D3D3D3D2D8D8D8D5D5D5D0D0D0D7D7D7D6D6D6D6D5D5D4D4D3D3D2D2D4D4D3D5D5D6D5D5D5D4D4D3D4D3D3D4D3D3D6D6D6D5D5D5D4D4D4D0D0D0D8D8D8D2D2D2D4D3D3D6D6D5D1D2D1D4D3D3D1CFD0D2D1D2D5D4D5D6D6D6D3D3D2D6D5D5D0D0D0D4D4D4D5D5D6D4D4D3D3D2D3E4E3E4E5E5E5E4E5E5E2E3E3DFDFDEE3E2E3E7E7E7DFDFDFDFE0E0E2E3E2E2E2E2E0E0E0E0E0E1E1E1E1E1E1E1E4E3E4E2E2E3DEDEDDE1E1E1E2E2E2E1E1E2E4E4E4E2E3E3E3E3E3E2E2E3E3E1E3E2E2E2E3E4E3E1E1E1E4E4E5DEDEDEDEDEDDE1E1E0E1E3E1DFDFDFE3E3E3E2E1E1E0E0DFE1E1E1DEDEDEE0E0DFE0E0E0DFE0DFDFDEDEDEDEDEDEDEE0DEDEDED8D8D8DEDEDEDFDEDFDFDFE0E0E0E0DFDFDFE0E0E0DFDFDFE4E4E3EDECEBF9F9F8F5FDFCC4DBDF6D98A3235F71024C63005269055D72085E74096074066076086076065E74095D74014A5F3A6472C0CACEE4E4E3E5E4E4F8FBFCAECAD1205F72004E68085D773D5269C06378EB586EE9536AE8536BEC576DEA566CEA576DE8556BE9566AE65467E55567E55869E35969E45A6AE65C6BE65E6DE25868E55C6CE45B6AE45A6AE45B6BE65D6DE35A6AE45C6BE55E6AE7606CE7616CE8636CE9646DE9646EEA6670EA666DEE6970ED686FE7646ADC6467D47477DB999CECCACBF0E6E5E6E4E1D9D9D5D8D8D4D4D5D1D9DAD4D9D9D5D3D3D2D7D6D5D4D4D4D5D4D5D4D4D4D6D7D6D3D3D3D6D6D7D7D8D6D3D2D1D3D3D3D6D5D5D6D5D5D8D8D6D6D6D6D4D4D4D3D3D3D7D7D8D3D3D4D5D6D5D7D7D8D3D1D2D2D2D2D7D7D8D4D4D3D9D9D7D8D8D7D4D4D2D1D2D1D2D2D2D4D3D3D3D2D3D4D4D4D4D3D3D3D3D2D3D4D4CFCFCFD4D4D4D6D6D5D5D5D6D1D1D1D3D4D3D2D2D2D6D6D7D5D5D4D4D4D4D4D4D4D7D7D7D9D9DAD7D7D7D5D5D5D7D6D4E4E3E4E2E2E2E4E5E5E1E1E1DFDEDDE2E2E2E4E5E5E1E1E2DEDEDEE0E0E0E4E5E5E4E4E5E0DFDFE1E1E2E2E2E4E0E0E0DFDFDFE0E0E0E2E2E3E0E0E0E0E0E0E2E2E2DEDEDEDEDEDDDFDEDEE1E1E1E3E2E2E5E5E6E0E2E2E1E2E2E2E2E2DEDEDCE0E0E0E0E0E1E1E1E0DFDFDFE0DFE0E2E3E2E2E3E2DEDEDFE2E2E2E2E1E2E0E0E0DFDFE0DDDEDEDEDFDFDEDEDEDEDDDCE2E1E1E0E0E0DCDCDBDEDDDDDCDCDDDFDFDFDEDEDEDEDEDFDFDEDEE6E6E3E7E7E6F4F4F3F9FFFEDCECED99B9C04A7E8C14586B004F6702597205637A07667B0763780760750A5E74024B61376270B7C3C6E2E4E2DFDFDEF4F7F6D4E7E950818E024C6307516C4B546BC7657BEB5871E7536BE7556AE9576CEA566AE75468E8576BE6586BE35467E65869E5586AE35969E35869E55B6BE45B6BE35A69E65D6CE55D6BE65E6CE75F6EE65F6EE5606EE55F6DE65F6CE6606CE9636FE9626FEB636EEC636EE9616ADE6068D56970D9878CE3B2B5F3DFDFF1ECEAE3E3E1D8D9D7D4D4D1D3D5D1D8D8D7D4D4D4D3D3D0D6D5D4D5D4D4D9D7D7D8D8D8D6D6D7D4D4D4D2D2D2D5D5D5D4D5D5D7D7D7D6D6D5D5D5D4D8D7D7D7D5D5D7D6D4D5D5D4D5D4D5D5D5D5D5D5D5D2D2D2D2D2D3D2D2D4D3D2D3D2D2D2D3D3D4D5D6D4D5D5D4D5D5D5D4D4D2D4D4D3D2D2D2D3D4D3D4D4D3D0D0D1D2D3D3D4D5D4D3D4D3D6D6D5D7D7D7D7D8D7D2D3D2D3D3D2D2D2D2D2D2D2D6D7D6D6D6D6D4D5D5D7D5D6D5D5D5D6D6D7D7D6D7D5D6D6D4D3D3E4E4E3E2E2E1E3E3E4E0E0E0E0E0DFE3E2E2E4E4E4E5E4E5E4E4E4E1E1E1DFDFE0E1E1E1E0E1E0E1E2E1E1E0E1E0E0E0E0E0E0E2E2E2E0E0E0E0DFDFE1E1E1E1E1E2DEDFDEDFE0E0E0E1E0DFE1DFE2E2E2E2E2E3DFE0E1E0E1E1E0DFE0DFDFDFE4E4E3E1E1E2DFE0DFE1E1E2DEDFDFE1E1E2E2E2E2E0E1E1E1E2E1E0E0E0DEDFDFE0E0E0E1E1E1E0E0E1E0DFE0E0E0E0E0E0E0E1E0DFDDDCDBDEDFDEDFDEDFDDDCDDDEDEDFDEDEDFDBDBDBDCDDDCDEDFDEE1E1E0E4E4E2EFEEECFAFEFAF1FDFBC7DDDF86ACB6437B8C145E7300556C00576F045E760860790E627B054E662E5D6BA8B9BCDCDEDDDFDEDCECEDEBF0F9FA9BBAC329637503455B454C62C1627AE95870E85069E8546BE7536AE7556AE65569E7596CE7596DE8596CE85B6CE55A6BE45A6AE55A6AE55B6BE55C6BE65B6BE45B6AE55F6CE65E6DE75F6DE7606DE86070EB6270EB616EE85E6BE15A67DA5967D5666FD88087E4ABB0EDD2D5F3EBE9EEEDEBE3E4E2D7D7D6D5D5D4D5D5D3D6D6D5D7D7D7D9D8D8D6D5D6D4D4D4D5D4D3D5D4D3D8D7D7D9D8D8D7D6D6D1D0D1D2D2D0D5D5D4D6D6D5D4D5D5D5D6D6D4D4D3D4D5D6D6D6D6D7D6D5D7D6D6D5D5D5D5D5D5D5D5D4D2D2D2D5D4D4D5D5D4CFCED0D1D1D1D6D5D6D6D7D6D2D2D2D0D1D1D2D2D1D2D1D0D6D6D5D6D6D6D1D1D0D4D4D4D4D5D5D5D6D5D5D7D6D5D6D6D3D3D3D1D3D2D1D1D0D5D5D5D5D3D4D4D4D3D6D7D6D8D8D9D6D6D6D7D7D7D8D7D8D8D7D9D4D3D4D9D9D9D5D4D5E4E4E4E3E3E3E5E5E6E1E2E2E1E1E1E3E3E3E6E6E6E4E3E3E4E3E5E0E0E0E2E2E2E0E0E0DFDFDFE2E2E2E4E4E5E5E5E4DFDFDFE0DFDFDEDEDFE0E0E0E4E4E4E3E4E4DFDFDFE3E3E4E4E5E4E0E1E1E2E2E3E0DFE0E1E2E2DFE1DFDFE0DFE0E0E0E1E1E2E1E2E1E0E1E0E4E4E4DBDCDCDEDFDEE2E3E2E3E3E4DFDEDFE2E1E3E0DFE0DFDFDFE1E1DFDDDEDFDFDFDFDEDDDEDEDEDEDCDDDBDDDDDCDFDFDEDEDEDEDEDEDDE0E0E0DEDEDEDDDDDCDADADADADBDBDEDEDEDFE1DEDDDEDBE2E2E0E6E7E4F3F4F0FCFFFDF3FCFBCCE0E392B5BD588A9925677B09556B004F6903546F024D641C4F5F8CA1A9D9DDDDE3E3E1E4E4E1F4F7F6DFEFF182A9B32B5C6F373F549E536AE05973EA546BE75166E85469E9576CE6576BE85A6DE85B6DE75C6DE55D6EE55D6CE65D6DE85C6CE95D6DE9596BE95A6BE7596AEC5E6EEA596BE95B6AE35B6ADC5967D65E6AD56D78D88890E2ADB4EED3D4F3E8E7F1EFEDE6E7E4DFE0DED9DAD7D7D6D4D6D5D4D9D9D9D5D5D5DAD9D7D8D6D7D7D7D7D4D3D4D5D6D4D5D5D4D6D6D5D6D6D5D4D4D3D7D6D5CFCFCFD7D7D6D6D6D4D6D6D5D5D6D6D2D2D3D6D6D5D8D8D7D1D1D2D4D4D4D8D8D7D8D8D8D6D6D6D2D1D1D4D3D3D6D6D5D7D7D7CFD0D0D3D3D3D7D6D7D5D5D5D2D2D2D2D2D1D2D3D2D4D4D2D3D4D2D3D4D4D1D1D1D2D2D0D2D2D2D4D4D4D4D5D4CECED0D4D4D4D7D8D7D7D8D7D6D5D5D4D3D4D8D8D7D5D4D4D8D7D7D3D3D2D1D1D1D5D5D5D6D6D6D1D1D2D8D8D9D3D2D3E3E3E3E3E2E3E7E6E7E4E4E4E0E0E0E0DFE0E4E4E4E4E3E3E5E4E5E3E3E3E3E2E3E0E0E0DFDFDEE1E0E1E2E2E2E4E4E5DFDFDFE1E0E2E3E4E3E1E2E0DFDFDFDFDEDEE2E2E0E2E2E2E2E4E4E0E0E0DFE0E1E0E0E1E0E0E0DFDFE0DFE0DEDFE0DFE0E0E0E0E1E0DEDEDFE1E1E1DFE0E0E1E1E1E0E1E1DEDFDFE2E0E2E0DFE0DFDEDEDFDFE0E1E1E1E0E0DFDCDCDCDADAD9DADADBDCDCDCDBDBDBDFDFDFE0DFDFDBDADADEDDDEDBDCDCDADAD9E0DFDFDEDEDEDBDDDBD9DAD9DBDCDCDCDCDCDFDEDEE2E1DFE5E6E4E9E9E7F4F4F1FEFFFDFAFEFCE3F1F2B6D0D580A7B14C7D8C2863750C465A0233464B6872ACB6BAD6D7D7DFDFDEE7E7E5F7FBF9DDECEE96B5BB60717E765266AE4E65D55267E55569EC596DEB5B6EEB5D6EEB5E6EE85C6EEB5F70EC5E6FEC5C6CE85869E7576AE55266DF5063DD5265D75467D75F70D5717ED88893E2A7B0EBC7CCF1DEE0F2ECEAEBEBE9E5E6E4DBDBD8D9D9D7D9D9D8D5D5D5D6D6D5D8D8D7D7D7D7D9DAD9D7D7D6D4D4D3D9D9D9D6D7D6D1D1D1D2D2D2D6D5D5D5D5D5D7D7D7D5D6D5D5D5D5D1D1D1D6D5D4D6D6D6D3D4D3D5D5D5D3D3D2D7D6D6D6D5D5D3D3D3D4D4D5D6D6D7D3D2D3D6D6D6D4D4D3D3D3D2D4D4D3CECECFD3D3D4D2D3D2D2D2D1D2D2D2CFD1D0D0D1D1D0D1D1D1D1D1CECECED0D0D1D3D3D4D3D3D3D6D6D7D5D5D4CECECED4D4D4D5D5D5D3D2D3D4D3D3D3D3D4D6D6D5D5D5D4D5D5D5D3D2D3D2D1D1CECECED2D2D2D4D3D4D5D6D6D7D8D8D4D4D3E3E3E3E4E3E3E2E2E2E5E3E3E2E1E2E2E2E2E3E3E3E4E4E4E3E3E3E1E1E1E0E0E0E2E2E1DFDFDFE0DFE0E3E4E4E4E3E4E2E1E2E2E3E1E0E1E0E3E3E3E1E1E1DFDFDEE3E2E2DFDFDEDDDEDDE2E2E2E0E0E1E1E2E2E1E1E1DFDEDFE1E1E0E0E1E0E0E1E0E2E1E1E3E3E2E2E2E2E0E0E0DDDCDDE3E2E3E1E0E1E0DFDFDCDBDCDFDFE0E1E1E1DCDCDDE0DFE0E0DFDFDBDAD9DDDCDCE0E0E0E0E0E0DCDCDDE0E0DFDCDCDCDBDADADEDEDEDCDDDCDEDFDEDFDFDFDCDDDCDBDBDAE0E0E0DDDDDDDCDCDDDDDDDCDFDFDDDFDEDEDFDFDDE2E2E0E6E6E3EFEEEBFAFAF8FDFFFCF4FBF9DCEAEDBBD0D696B1BB66858E6379819DA6AAD3D5D3DCDCDBDCDCDAE7E8E5F4F7F3EBF7F6C6D5D9A8A2ADAA7F8CC56E7CD56372D85B6BDB5B6BDD5D6BDC5D6DDA5D70D76170D86674DA6E7CD97686DD8392DD95A1E1AAB2EAC0C8F2D7DDF5E6E7F5EFEDEFEFEEE7E9E7DDDDDBD8D9D6D8D7D5D3D3D0D9DAD7DADADAD9D9D8D5D6D5D5D4D5D7D7D7DADADBD6D6D6DADAD9D6D7D7DBDBDBD4D4D3D1D1D1D4D4D4D6D6D6D7D6D7D4D3D4D4D3D3D6D5D5D2D2D2D3D2D2D2D3D2D2D4D2D6D6D5D2D2D1D4D3D4D4D3D3D4D4D4D7D7D7D2D2D1D4D3D4D5D5D6D3D2D3D6D7D7D5D6D5CECFCFD1D1D1D3D2D2D4D4D3D4D4D4D0D0D0D1D1D1D3D2D1D4D4D4D3D4D3D1D2D2D4D4D3D4D4D3D2D1D1D2D3D2D1D2D1D6D6D6D2D1D1D3D2D2D6D5D5D7D6D7D4D3D3D5D5D5D4D4D3D5D5D4D6D6D6D6D6D6D3D3D4D7D7D7D5D5D5D2D2D1D5D5D4E3E3E4E4E5E5E2E3E3E1E0E0E2E1E0E1E1E1E4E4E4E6E6E6E3E3E2E2E2E2E2E2E2E2E2E1E1E1E2DEDEDEE3E3E2E4E4E4E2E3E3E3E3E2E2E2E1E2E1E2E2E1E2E1E1E0E0E0E0DFDEDFDEDFDEE1E2E1E1E1E0E1E1E0E1E1E2E0E0E0E4E4E5E1E1E1E0E0E0E1E1E0E0E0E1DEDDDDE1E1E1DCDCDCE2E1E2E2E2E2DFDFDFDEDEDEDCDDDCDDDDDBDDDCDBDEDDDDDDDCDDDDDDDDDEDEDFDDDDDDDEDEDFDCDCDDDDDEDDDDDEDEDCDCDCDCDDDDDDDEDDDDDCDCDFDFDFDDDDDEDCDDDEDBDBDBDEDEDDDBDCDBDEDFDDDADADADEDEDEDEDEDFDCDCDBDCDDDADBDCDADEDEDEE0DFDDE6E5E2E8E7E4EDEDEBF1F3F3F4F9F7ECF2F2DAE1DEDADBD9DBDBDBDBDBDBDBDBDBDBDAD9E2E2DEF1F2EFF8FDFCF5F6F6F2E7E9EED7DBEECAD1E8B9C0E9BAC1EFC3C8EDC6CEEED1D5F0D9DCF5E3E6F7ECEEF6F0F2F3F0EEF2F1EEEEF0EDE6E9E6E2E2E1DCDCD9D9D8D7D4D4D2D4D4D3D5D5D5D6D6D5D7D8D6D9D9D9D8D7D7D6D6D5D8D7D7D6D6D6D6D6D5DADADAD7D7D7D8D9D8D6D7D5D7D7D7D4D4D4D6D7D6D7D8D7D1D1D0D8D8D8DAD9DAD3D2D3D5D5D5D4D4D4D5D5D6D7D6D5D5D5D5D2D3D2D3D4D4D1D0D0D3D3D2D5D6D5D4D4D4D2D1D0D3D3D4D3D4D4D5D4D4D5D4D4D0D0D0D0D1D1D4D5D4D1D0D1D3D2D2D4D3D3D4D3D3D2D1D0D3D2D1D2D2D1D2D2D0D3D3D3D2D2D1D3D3D2D3D4D2D2D2D1D4D5D4D5D5D6D5D4D4D2D1D0D4D4D3D2D1D2D2D2D2D6D6D5D6D6D5D7D7D7D8D8D8D6D7D7D5D5D6D5D4D5D3D3D3D4D2D3D0D2D1E5E5E5E3E3E3E4E4E3E1E1E0E1E1E1E2E1E1E1E0E1E4E4E4E2E2E2E3E3E3E5E5E5E2E1E2E3E2E3E1E1E1E2E1E1E2E2E2DFDFDEE1E1E0E1E0E1E1E1E0E1E1E1E1E0DEE0E0DFE1E1E1E0E2E2E1E1E1DFDFE0E1E1E1E2E2E3E0E0E0E2E2E2DFDFE0E1E1E1E0E1E1DFDFDFDFDFDFE1E0E0DDDDDEE1E2E2E0E0E1E1E0E1DFDFE0E0DFDFDFDEE0DFDFDFDFE0E0DEDEDFDEDEDEDCDDDDDBDADBDEDDDEDDDDDEDEDEDFDCDCDCDCDCDCDDDDDDDDDCDDDCDCDCDBDCDADBDBDBDEDEDEDCDCDCDADBDADDDDDDDBDADBD8D9D8DFDEDFDDDCDDDDDCDCDCDCDBD8D8D7DBDADCDDDDDDDFDFDFE0E0DEDDDDDBDADAD8DBDAD9E1E0DFE2E2E0DFDFDEDCDADBD9D9D8DDDCDCDCDCDCD8D8D7DCDDDBDDDDDBE3E3E1EBEAE9EDEEEDEFF2F1F1F4F3F1F4F3EEF2F0EBEDEBEAECEAE6E6E5E2E2E0E4E4E3DFDEDDD9D9D6D8D8D4DADAD7D8D7D6D8D7D7D7D6D6D9D9D8D8D8D7D5D6D4D6D6D6D5D4D4D9D9D8D5D5D4D6D5D5D6D6D6D8D8D8D7D7D8D6D6D5D8D7D6D7D7D7D6D7D6D6D7D6D6D7D5D3D4D3D5D5D6D4D4D3D2D2D0D6D6D6D9D8D9D6D5D5D5D5D5D3D3D3D6D6D6D5D5D5D2D2D2D3D3D4D6D6D6D1D1D0D2D2D1D4D4D2D4D4D3D3D2D1D5D4D5D4D5D3D5D5D4D1D1D0D2D3D2D5D6D5D1D1CFD2D2D1D3D4D4D3D3D2D5D4D3D2D2D1D2D2D2D2D2D2D2D2D2D3D3D3D2D2D2D0D1D1D4D4D4D2D2D2D3D2D3CFCFCED4D3D2D0D0CFD3D3D2D2D2D2D3D3D2D5D5D5D7D7D7D5D5D5D7D7D7D6D6D6D5D4D4D1D1D2D4D4D4D5D5D5D2D3D3E3E3E3E2E2E1E2E2E2E1E1E2E2E2E3E1E0E1E4E4E4E1E0E0E1E1E1DFDFDFE2E2E2DFDFDEE2E1E2E2E1E1DFDFDFE1E1E1E0DFDFE0DFE0E3E3E2E0DFE0DFDFDEE3E3E2E4E3E3DFDFDEE2E2E2E2E2E2E0E0E0DEDFDEDEDEDEDEDEDEE0E0E0E1E0E2E0DFE1E3E2E4E2E2E2DEDDDDDCDCDDDFE0E0E0E0E0E0DFE0E1E0E0DEDDDEDFDEE0E0E0E1DCDCDCDFDFDFE0E0E0DEDEDEE0E0E0DEDEDDDDDDDDDEDEDEDCDCDCDCDCDCDBDBDBDDDDDEDCDCDCDCDCDCDDDDDDDBDCDCDCDBDCDADBDBDDDEDFDADBDBDDDDDEDFDFDFD9D9D9DDDCDCDCDBDCDBDADBDDDCDCDBDADCDBDBDADEDFDEDDDDDEDBDBDBDCDCDCDCDCDBDAD9DADBDBDADBDBDADCDCDCDADADADBDBDADBDCDBDCDCDCDADBDBD7D7D7DBDCDBDADADADCDCDBDADAD9DCDCDBDADAD8D9D9D8DCDBDBDBDBDADAD9D9D7D7D6D8D7D6DCDBDBD9D8D7D8D6D6D8D8D7D6D5D6DAD9D9D5D6D5D9D9D9DADAD9D5D5D5D6D6D7DADAD9D6D6D4D7D6D6D7D7D6DAD9D8D6D7D5D4D4D4D4D4D4D7D7D6D9D8D7D5D5D5D9D9D9D7D8D8D6D6D6D5D5D5D5D5D4D9D8D8D4D4D3D4D4D4D5D5D6D4D4D4D2D2D2D5D4D5D4D3D4D5D5D5D5D4D5D6D5D5D3D4D2D5D5D5D7D7D6D3D2D2D4D4D4D4D4D3D5D4D4D6D4D4D6D7D6D7D8D7D6D6D6D6D6D5D6D4D4D1D1D1D0D1CFD2D1D1D3D3D3D5D6D5D1D2D1D2D2D2D6D5D5D4D3D4D0D1D0D1D1D0D2D2D2D4D3D3CBCDCCD4D4D3D6D6D6D5D4D4D4D5D5D3D3D3D4D4D3D2D2D2D8D7D7D4D4D4D4D4D4D3D3D2D1D2D2D4D4D4CECECED6D6D6E1E0E0DEDEDEE0E0E0E0DFE0E5E3E4E3E3E2E2E2E2E1E1E0E1E1E1E2E2E2DFDFDFDEDEDEE1E1E1E4E3E4E2E1E2E1E2E2E2E1E1E2E1E1E1E0E0DEDEDEE1E0E1E3E3E3E0DFDFDEDEDEE0E0E0E1E1E1E0E0E1E1E1E1E1E0E1DEDEDEE0DFDFDDDCDDE2E1E2E2E2E2DFDFDFDCDBDDE2E2E3DFDFDFDBDBDAE1E1E2DFDFE0DEDEDEDFDFDFE0E0E0DFDFDFDEDEDEDEDEDFDFDEDFDDDDDDDCDDDDDFDFE0DFDFDFDEDEDEDFDEDFE0E0E0DEDEDEDEDEDEDBDADADDDDDDDBDBDCDDDCDDDCDCDCDADADBDADADADBDADBD8D8D9D9D9D9DCDBDCDCDCDCDCDCDEDBDBDBDEDEDDDEDEDEDDDCDDDBDBDCDADADAD9D9D9DBDBDBD8D8D8D8D8D7DCDCDCDADADBDADADAD7D7D7D9D9D8DDDCDCDADAD9D9D9D9D9D9D9D8D8D8D9DAD9D8D8D8D8D8D9D8D8D8DBDBDADCDBDBD7D6D6D9D8D8D8D9D9D6D5D6D9D7D7D8D6D7D8D8D6D9D7D7D8D8D7D8D8D8DBDBDADBDBDBD7D6D6D7D7D7D5D5D5D7D6D7D7D7D7D4D2D4D3D2D3D7D7D8D6D5D5D5D5D4D5D4D5D8D8D8D6D6D5D8D6D7D6D5D5D7D5D6D6D6D7D3D3D4D4D4D4D5D5D5D4D4D5D6D5D5D5D4D4D5D5D5D5D5D5D6D6D7D3D3D3D6D5D6D8D8D8D5D4D5D4D3D3D5D4D4D4D3D3D5D5D3D1D1D0D1D0D2D4D3D4D4D4D4D1D0D1D4D4D4D2D2D1D6D6D6D3D2D3D3D3D3D3D2D3D4D4D3D3D2D3D4D4D4D6D6D6D5D5D5D4D4D4D3D2D3D1D1D2D2D2D3D1D0D0D4D3D2D3D4D3D4D4D4D3D4D2D6D6D5D9D9D8D7D7D7D1D1D1D5D5D5D3D2D2D0CFD0D5D5D5D0D0D0D3D3D3CCCDCCD0D0D0D2D2D2E0E0E1DFDFDEE3E3E2E2E2E2DFDFE0E2E2E1E1E1E2E3E3E3E1E1E0DFDFDFDDDDDDE1E0E0E1E0E0E4E3E4E0E0E0E0E1E0E2E1E2E4E3E4DFDFE0DEDEDEE1E1E2DFDFDFDFDFDFDEDEDFDFDEDEE2E1E2E1E1E2DFDEDEE2E1E1E2E0E1DFDEDDDDDCDDDFDEE0E1E1E1E0E0E0E0DFE0DFDFDFDFDFDFDFDFDFE0E0E1DBDCDDDCDDDDDEDFDEE1E1E1DFDFDFDFDFDFDEDEDEDEDDDEDFDFDEDCDCDCDEDEDEDFDEDEDDDCDCDFDEDFDFDFDFDFDFDFDCDCDCDCDCDCDCDCDCDDDCDBE2E0E1DFDEDFDBD9DADCDBDCDADADAD8D8D9D9D8D8DBDBDCDDDDDDDBDCDCDEDEDEDDDBDCDBDBDBDBDADBDAD9DADBDBDADCDCDCDEDEDEDCDCDBD9DBDADADADBDADADADDDDDDDCDCDBDBDBDCD9D8D9D8D8D8D9D8D8D9D9D9D6D6D7D7D6D7D9D9D9DADADADBDADAD8D8D8D8D8D8DADADBD8D7D8DAD9D9DCDBDCD8D8D7D6D5D6D6D5D3DADADAD8D7D8D7D7D7D9D8D8D8D8D8D3D4D4D4D4D4D5D4D4D7D6D7D7D7D7D4D4D5D6D6D5D8D7D7D5D5D4D7D7D7D8D7D8D7D6D7D3D3D4D6D6D6D3D3D2D7D7D7DBDBDCD3D3D4D3D2D2D5D4D4D4D3D3D6D5D7D5D5D5D5D4D3D6D5D5D2D2D2D3D2D2D3D1D2D4D4D4D6D4D6D5D3D5D4D4D4D2D3D2D3D3D2D3D3D3D3D3D3D3D3D3D1D1D1D3D3D3CFCECED1D0D0D6D6D6D3D2D2D1D1D2D2D2D2D6D6D5D5D5D5D5D4D5D4D4D5D1D1D2D0D0D0D4D4D4D4D2D3D4D2D3D0CFD0D1D0D0D4D4D4D2D1D2D3D3D3D7D6D6D6D6D6D5D5D4D2D1D1D2D1D2D2D2D1D5D4D5D4D4D4D1D1D1D0D0D0CFCFCED4D4D4D9D8D9E3E3E3E2E2E1E2E2E1E0E0DEE1E1E1E0DFE1E4E4E3E3E3E3E2E2E2E1E1E1E2E3E3DFDFDFE0E0E0E3E4E3E2E3E3E2E1E2E4E3E3DFE0DFDCDCDCE0E0E0DEDEDEDFDFDEE1E1E2DFDFDFDDDCDDE0DFE0DFDFDFDDDCDDE3E2E3DFDEDFDFDEDEDEDEDFDCDBDCDFDFDFE0E0E1E1E1E1E1E1E1DFDFE0DFDFDFDFE0DFDCDCDCE0E1E1E2E3E2DDDDDFDBDBDBDFDFDEE0E0E0DEDEDEDCDDDCE1E1E0DDDDDDDEDFDFDBDCDCDEDDDDDDDDDDDDDFDEDDDDDED8D8D8DDDCDCDBDCDCDFDEDEDDDCDBDDDDDDDCDCDBDEDEDED9D9D9DBDADADADADADADAD9DBDBDBDDDDDEDAD9D9D9D8D8DADADAD7D7D7D9D8D9DEDDDED9D9DADCDCDCDEDFDFD6D7D7D9D9D9DADADBDDDCDCDADADADAD9DAD8D8D8D9D9DAD9D8D8DADAD9D9D9D9D9DADAD9D8D9D7D7D7D9D9D9D7D7D6D7D6D6DADADAD8D8D8D9D9D9DAD9D8D7D7D6D7D6D6D8D7D8D8D8D8D8D8D9D6D6D5D4D4D3D6D5D5D9D8D7D6D8D7D9D8D8D6D5D5D4D4D4D6D6D6D4D3D2D3D2D1D8D8D9D6D5D7D6D5D5D6D6D6D1D0D0D4D2D3D4D3D3D6D4D5D7D6D6D5D4D4D7D6D7D3D2D2D4D3D2D4D3D3D5D4D3D4D4D4D7D7D7D1D0CFD3D2D1D2D2D2D8D6D8D5D3D4D8D8D7D3D2D2D5D5D5D5D5D4D8D8D8D1D1D0D2D1D1D6D7D6D3D3D2D1D1D1D1D1D0D3D3D3D2D2D1D2D2D3D0D0D0D4D4D3D3D3D3D2D1D2D4D2D4D2D0D1D2D1D1D1D0D0CECECDCCCDCDD1D1D0D5D4D4D4D3D3D3D2D1D8D8D7D2D1D1D5D4D5D2D1D1D1D1D1D6D7D5D7D7D7D7D7D8D4D4D4D3D2D2D6D6D6D6D6D5D2D2D2E3E3E3E2E2E3E0E0E0E2E2E2E3E3E3DFDEDFE0E0E0E5E5E5E2E2E3E0E0E0E1E1E1DEDEDEE1E0E0E6E4E5E3E3E4E1E0E0E2E1E1E1E1E0DEDEDEDDDCDDDEDEDEE0E1E1E2E3E2DDDDDDDEDEDEDFDFDEE0DFDFDFDEDEDCDBDCE0DFE0DEDEDFDFDFDFDEDDDEDEDDDEE0E0E1DEDFDFE3E4E3DFDEDEE1E0E1DEDEDDDCDBDBE0E0E0E2E2E2DEDEDDDDDDDDDCDCDDDFE0E0DFDEDEE0E0DEE0E0DFDDDDDDDFDFDFDEDEDEDDDDDEDCDCDBDBDBDBDEDEDED8D8D8DADADADBDADBDCDBDBDEDDDDDCDCDBDEDEDEDCDCDCDBDCDBDDDDDCDCDCDCDBDADBDBDBDADDDDDCDADAD9D8D7D7D9D8D9DBDADBDBDADBDADADAD9D9DADCDBDCDDDDDDDEDEDDDCDCDCDADADBD8D7D7D9D8D8D8D8D8D8D8D8D9D8DADBDADBDBDBDADBDADADBDCDCDBDADBDADAD9DCDBDBD9D8D6D8D7D6D7D7D7D7D7D6D8D7D7D9D8D8D7D6D6D5D5D5D4D3D4D8D7D8D7D6D5D7D6D6D9D8D8DAD8D9D7D7D7D9D9D7D6D6D6D7D7D7DCDBDAD3D3D2D4D3D3D4D4D3D7D8D7D6D6D6D5D5D5D8D7D7D6D6D6D5D5D6D2D1D1D0CFCFD8D8D8D9D9D9D5D5D5D5D5D5D3D3D2D2D2D1D4D5D5D6D5D6D2D1D2D5D4D5D3D2D1D3D3D2D3D2D2D6D4D6D7D6D5D1D0CFD4D3D3D3D3D1D3D2D1D0D0D0CECECDD6D5D4D5D4D4D1D1D2D0CFD0CFD0CFD4D4D4CFD0D0D2D1D1D5D4D3D1D0D1D1D0D1D3D3D3D3D3D3D0D0D0D1D1D1D2D0D1D2D1D1D5D5D5D3D3D2D9D7D7D5D4D5D6D5D6D4D4D2D3D3D4D2D2D2D2D2D2D0D1D0D4D4D4D4D4D4D1D0D1D3D3D2DBDADBD6D6D6D7D7D6E2E1E1E5E4E6E0E0E0DEDEDEE3E2E3E0DFDFE0E0E0DEDFDEE0E0E0E0DFDFE0E0E0E0E0E1E0E0E0DCDBDCE2E2E2E4E3E4E0DFDFE0E0E0E0E0E1E0E0E1DFDFDFE1E1E1E2E1E1DDDDDDDCDBDCE2E2E1E1E1E1DFDFE0DFDEDFDFDEDFDDDDDEDEDDDEDCDBDBE1E1E1E1E1E1E0E0E0DEDEDEDDDCDCDFDEDEE1E1E0DEDEDEDDDEDEE1E1DFDFDFDFDFDFDFDBDBDCDBDBDADCDCDBE0E0DEDCDCDCDBDBDCDCDCDBDEDEDDDCDCDCD9D9D9DDDDDCDDDCDDDADADADCDBDBDCDADBDCDCDCDDDCDDDFDFDFDCDCDCDADADADCDCDBDEDEDDDBDBDAD9D9D9D8D8D8DCDCDCDBDAD9DCDBDBD8D7D8D8D8D8D8D9D8DBDBDBDBDADBDBDBDCDBDADADDDDDDDDDDDDD6D7D6DAD9D9DAD9DAD8D8D7DCDCDBD8D7D7D8D8D8DBDADBDAD9DADBDBDBDCDCDCD9D8D8D8D7D7D9D9D8D8D6D7D8D8D8D9D8D7D7D6D6D7D6D6D9D9D7D8D9D8D9D8D9D6D6D5DAD9D8D8D8D7D7D6D7DADBDBD7D7D7D7D6D7D5D6D6D4D4D5DADBDAD6D7D6D5D5D5D7D7D7D6D6D6D6D5D5D5D4D5D8D7D9D5D4D5D7D6D7D8D8D8D7D8D8D6D6D6D3D1D2D7D6D6D4D4D4D2D2D2D5D5D6D6D6D5D6D4D4D5D4D5D2D1D2D3D3D3D3D3D2D6D5D5D7D7D6D2D2D1D3D2D2D2D2D2D3D4D4D2D2D2D3D3D3D0D0CFD1D1D0D1D0CFD3D2D4D4D3D4D1CFCFD1CFD0D0D1D1D3D2D3D3D2D2D4D4D4CFCFCECFCECDD2D2D3D4D3D4D5D4D4D1D0D1D6D6D5D4D4D4D4D4D3D4D3D4D3D2D4D5D6D5D4D3D2D5D5D5D6D7D7CFCFCFD1CFD0D6D5D5D4D4D4D3D2D3D7D7D6D8D8D7D4D4D5D4D3D4E2E1E2E2E2E2E0E0E0D8D8D8E2E2E2E3E3E4DEDEDEDDDEDDE0E1E0E0E0E0E1E0E1E1E1E1DFDFDFE0E0E0DFDFDFE2E2E2DEDDDEDFE0E0E0E0E0E3E2E3DFDFE0E1E0E0E1E1E1E0E0E0DCDCDCDEDEDEDEDEE0E3E2E5DCDCDDD7D7D7DBDBDCDEDEDFDFDEDFDFDFDFDFDFE0DFDFDFDEDDDDDEDDDCE1E1E0E0E1E0E1E1E1E0E0E0E0E0DFDFDFDFDFDEDFDDDDDEDCDCDCDDDEDDDCDCDCDDDCDEDEDDDFDBDBDBDEDEDEDBDBDBDFDFDEDDDDDDDDDCDCDCDBDCDDDDDDDFDEDFDFDEDEDDDCDCDFDFE0DEDEDEDBDBDBDCDCDBDCDCDCDEDEDDD9D9D9DCDCDCDDDCDDD9DAD9DBDADAD8D8D7D8D8D8DADADADEDEDEDBDBDCDBDAD9DBDBDBD9DADADEDEDEDDDDDCDBDBDBD9D9D9D9D8D8DADAD9D7D7D8D9D9DADADADAD9D9D9DCDCDCDCDBDCDADADBD8D7D7D9D9D9D8D8D7D6D5D6D7D6D7D9D9D9D9D9D9D8D8D8D7D8D8D7D7D6D6D5D5D7D6D8D7D7D6D5D5D5D4D4D3D5D5D5D8D7D8D8D8D8D5D4D4D5D5D4D6D6D6D6D6D6D7D7D7D7D7D6D7D7D6D5D5D5D4D3D4D5D3D4D6D5D5D7D6D6D7D7D7D2D3D2D2D1D1D6D5D5D3D2D3D5D4D6D6D6D5D4D4D3D3D2D3D6D5D5D5D4D4D4D4D4D6D5D6D9D8D9D1D0D1D4D4D3D4D4D3D8D8D7D7D7D6D5D4D5D1D2D1CFD0CFCECECDD1D1D0D5D5D5D7D7D7D0D0CFD3D2D3D6D5D6D2D1D2D3D2D3D3D2D3D1D1D0CECDCDD2D0D1D5D4D5D6D4D4D5D4D4D4D4D3D5D5D5D5D5D5D5D5D6D6D7D7D1D1D1D0CFCFD6D4D5D3D3D3CECFCED0CFD0D0CFD0CECECDD6D5D5CFCECFD4D4D4D6D6D7D2D1D3E3E4E3E1E1E1E3E3E3DFDFDFE1E1E1E4E4E4E0E0E0E0DFDFDEDEDEDEDEDEDFDFDFE1E1E1E1E1E1E1E1E1DFDFDEE3E3E3E0DFE0DDDDDDE3E3E2E3E2E2E1E1E1DFDEDFE2E2E2DEDDDEDEDDDDDEDEDDDEDDDFE1E1E1DEDFDEDBDBDBDDDCDDDFDFDFDFE0E0DFDFDEDFDEDDDDDDDDDDDEDDD9D8D8DEDCDDDEDFDFE0DFDFDCDCDCDDDDDEDFE0DEDFDFDFDCDCDBDEDFDEDEDEDDDCDCDCDEDEDEDDDEDEDAD9DADAD9DBDBDBDBDADAD9DDDDDDDFDDDEDFDFE0DDDDDDDEDEDFDDDDDDD7D7D7D6D5D6DBDBDBDCDCDCDADADADBDBDBDFDFDFDBDBDBDDDDDEDCDCDCD8D8D7DBDCDBDBDCDBD7D8D8DADBDBD9D9D9DAD9DADBD9DAD8D8D7DCDCDCDCDCDCDBDBDBDBDBDBDADADAD7D7D8D7D7D7D9DAD9D8D9D9DCDCDBDCDCDCD8D9D8D9D7D9D7D7D7D5D5D5D9D9D9D8D7D6D8D7D6D9D9D8D6D5D5D4D3D3D2D3D1D4D4D3D7D7D7D9D9D9D7D6D8D6D7D6D5D5D4D5D4D3D6D6D6DADAD9D8D8D7D5D5D5D5D5D5D6D6D5D5D4D4D7D6D7D6D6D5D6D6D6D5D5D5D4D4D3D1D1CFD6D5D5D7D6D6D6D6D6D6D5D5D4D4D3D9D7D7D2D2D1D5D3D4D7D7D7D3D4D3D2D1D1D2D2D2D5D5D5D6D7D6D6D6D6D6D5D5D3D3D3D2D2D2D3D3D2D5D5D5D6D5D5D5D5D5D4D4D5D3D5D4D2D2D2CFCFCED2D2D1D4D4D3D1D1D2D4D4D5D3D2D2D1D0D1D3D3D2D0CFCFD3D2D2D3D3D3D5D4D4D6D4D5D6D6D6D5D5D5D2D1D1D2D1D1D2D2D1D6D6D5D5D5D5D1D1D0D5D4D4D5D4D3D4D4D3CECFCED1D2D1D3D3D3D3D4D3D4D4D5CDCCCCCDCDCDD5D6D6D5D5D5E1E1E1E2E2E2E2E3E2E2E3E1E0E1E0DEDEDEE1E2E1DFDFDFE1E1E2DEDEDFDFDFDFE2E2E3E0E0DFDFDFDFE0E0DFE5E4E4E2E1E2E1E0E1DEDEDEE1E1E1DFDFE0E1E1E1E2E2E3DEDEDFDFDFDFDFDFDFE4E3E5E1E2E0E0E0E0E1E0E2E0E0E0DEDFDEDEDEDEE0E1E0E0E0DEE2E1E0DFDFDFDDDDDBDDDCDDDFDFDFDEDDDDDEDDDDDFDFE0DDDEDDDDDCDCDDDDDDDCDCDCDDDCDDE1E0E1DCDCDCDADADBDBDADADCDCDBDDDEDCDCDCDCDEDDDED9D9D9DFDFE0DEDEDCDEDEDEDEDEDEDCDBDAD9D9DADBDBDBDCDCDCDDDDDDDEDEDEDADADBDEDEDEDBDBDBDBDCDCDADADBDCDCDBDADAD8DADAD9DBDBDAD8D8D8DADADBD6D6D6D6D6D6D9D8D9DAD9D9D9D9D8D9D9DADBDADADBDBDBDBDCDCD7D7D7DAD9DADBDBDAD7D6D7D9D9D8D7D6D7D8D6D7D4D4D4D7D8D7D8D7D8D9D7D8DBDBDBD6D5D6D6D6D6D8D8D8DAD9D9D7D7D7DADADAD9D9D9D7D8D7D6D5D5D7D7D7D9D8D8DADADAD8D8D8DADBDAD5D5D6D7D7D8D8D8D7D2D1D1D6D6D4D3D3D3D2D2D2D8D8D7D4D5D4D4D4D2D7D7D6D9DADAD7D7D7D1D1D1D0CFCFD4D3D3D2D1D1D3D2D2D4D4D3D2D3D1D4D4D4D5D6D5D7D9D7D5D5D4D4D3D4D4D4D5D4D3D3D1D1D0D5D6D5D5D5D5D2D2D2D4D4D4D6D7D7D2D2D2D2D1D1D0D0CFD3D2D3D5D3D4D6D5D6D4D3D3D0D0D0CFCFCFD4D4D3D2D1D0D1D0D0D4D4D4D7D8D7D6D6D5D4D3D3D3D4D3D4D4D4D1D1D0D2D2D1D3D3D3D5D5D5D1D1D1D0D0D0D0D0D0CFD1D0D0D0D1D5D4D5D2D2D3D5D4D6D3D3D3D4D5D5D4D5D6D0D2D1E0E0E0E2E3E3DDDEDDDEDFDEE2E1E1DEE0DEDEDDDEDFDFDFE2E2E2E2E3E3E0E0E0E0E0E0DFDFDFDEDEDEE2E2E2E1E1E1DFDFDFDEDFDEE1E1E0DCDCDCDFDEDEE0E1E0DFDFDFE0E0DFE1E1E1E2E1E1E4E4E4E0E1E0E0E0DFE1E0E0DDDDDDDEDEDEDBDBDADDDFDDDCDCDDDFDEDFE2E1E2E1E0E0DFDEDEDDDCDCDBDBDBDDDDDDE0E1E1DCDCDCDEDDDDDEDDDDDFDFDFE0E0E0DBDBDBDDDDDFDFDFDFDCDCDCD9D9D9E0E0DFDEDEDEDADADAD7D8D8DCDCDCDDDCDBDDDEDEDDDDDDDDDDDDDFDFE0DDDDDDD7D7D7DCDCDCDEDEDED8D8D9DBDBDADADAD9DADADADADADAD5D5D4DAD9DADBDADBDCDDDCD9DADADBDBDCDADADADBDBDBD9D9D9D8D8D9D6D6D6D8D8D9D9D8D9D8D8D8D9D9DAD9D8D9D8D7D7DCDCDCDBDBDCD5D5D5D6D5D5D8D7D7D6D7D6D7D7D6D7D7D7DADAD9DADADAD8D8D8D8D9D8D5D5D4D7D6D6D9D8D8D8D7D8DAD9DAD8D7D7DBDBDAD6D5D6D8D7D6DADAD9D7D7D7DADADAD5D5D4D6D5D6D9D8D8D3D3D2D7D6D6D5D5D4D4D4D3D5D5D4D7D7D7D4D4D3D2D1D1D7D7D7D9D9D9D3D2D2D4D3D3DBDBDAD5D4D5D5D5D4D6D6D5D4D5D4D8D9D8D8D9D8D4D4D3D1D1D0D0D0D0D5D5D5D2D2D2D3D2D3D7D7D7D6D6D7D5D5D6D6D7D7D2D3D3D3D3D3D6D5D5D5D4D5D3D3D4D1D1D1D0D0D0D4D4D5D1D2D1D0CFCFD1D1D2D1D1D2D3D3D2D4D4D3D4D4D4D1D1D1D3D2D1D1D1D0D6D6D6D2D3D2D2D1D1D5D5D4D4D4D4D4D4D4D3D3D4D1D1D1D6D6D7D3D2D3D0D0D0D2D2D3D7D6D7D2D1D2D4D4D5D2D2D3D1D1D1";
  let ops = [], y = 0;

  const ascii = value => {
    let s = String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.replace(/[^\x20-\x7E]/g, " ").replace(/\s+/g, " ").trim();
  };
  const pdfText = value => ascii(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const num = n => Number(n).toFixed(2).replace(/\.?0+$/, "");
  const color = (c, stroke=false) => `${c.map(num).join(" ")} ${stroke ? "RG" : "rg"}`;
  const text = (value, x, top, size=9, bold=false, c=ink, align="left") => {
    const s = pdfText(value);
    const approx = s.length * size * (bold ? 0.54 : 0.50);
    let xx = align === "right" ? x - approx : align === "center" ? x - approx/2 : x;
    const bottom = H - top - size;
    ops.push(`BT /${bold ? "F2" : "F1"} ${num(size)} Tf ${color(c)} 1 0 0 1 ${num(xx)} ${num(bottom)} Tm (${s}) Tj ET`);
  };
  const line = (x1, top1, x2, top2, c=[0.88,0.91,0.95], width=0.7) => {
    ops.push(`${color(c,true)} ${num(width)} w ${num(x1)} ${num(H-top1)} m ${num(x2)} ${num(H-top2)} l S`);
  };
  const rect = (x, top, w, h, fill, stroke=null, radius=false) => {
    const yb=H-top-h;
    if (fill) ops.push(color(fill));
    if (stroke) ops.push(color(stroke,true)+ " 0.7 w");
    const cmd=radius ? `${num(x)} ${num(yb)} ${num(w)} ${num(h)} re` : `${num(x)} ${num(yb)} ${num(w)} ${num(h)} re`;
    ops.push(cmd + (fill && stroke ? " B" : fill ? " f" : " S"));
  };
  const wrap = (value, maxChars) => {
    const words=ascii(value).split(" ");
    const lines=[]; let cur="";
    for (const word of words) {
      if (!word) continue;
      if ((cur+" "+word).trim().length > maxChars && cur) { lines.push(cur); cur=word; }
      else cur=(cur+" "+word).trim();
    }
    if(cur) lines.push(cur);
    return lines.length ? lines : [""];
  };
  const addPage = () => {
    if (ops.length) pages.push(ops.join("\n"));
    ops=[]; y=42;
    text("CRHS TECHNOLOGY", M, y, 10, true, blue);
    text("COMPROBANTE DE COMPRA", W-M, y+1, 8, true, muted, "right");
    y+=15;
    line(M,y,W-M,y);
    y+=20;
  };
  const ensure = h => { if (y+h > H-58) addPage(); };
  const section = title => {
    ensure(25);
    text(title.toUpperCase(), M, y, 10, true, ink);
    y+=15;
  };
  const moneyRows = [...factura.querySelectorAll(".invoice-totals > div")].map(row=>({
    label: row.querySelector("span")?.textContent || "",
    value: row.querySelector("strong")?.textContent || "",
    grand: row.classList.contains("invoice-grand-total"),
    discount: row.querySelector("strong")?.classList.contains("invoice-discount")
  }));
  const meta = [...factura.querySelectorAll(".invoice-meta > div")].map(el=>({
    label: el.querySelector("small")?.textContent || "",
    value: el.querySelector("strong")?.textContent || ""
  }));
  const products = [...factura.querySelectorAll(".invoice-product")].map(row=>({
    name: row.querySelector(".invoice-product-info strong")?.textContent || "Producto",
    qty: (row.querySelector(".invoice-product-info small")?.textContent || "").replace(/^Cantidad:\s*/i,""),
    price: row.querySelector(".invoice-product-price")?.textContent || ""
  }));
  const customer = [...factura.querySelectorAll(".invoice-customer-grid > div")].map(el=>({
    label: el.querySelector("small")?.textContent || "",
    value: el.querySelector("strong")?.innerText || el.querySelector("strong")?.textContent || ""
  }));

  // Main title band with the official CRHS logo embedded in the PDF.
  rect(M, 34, W-2*M, 64, [0.09,0.23,0.44]);
  // White logo badge with a direct image draw (no clipping mask).
  // The simple image transform is broadly supported by PDF viewers.
  const lx=M+11, lt=42, ls=46;
  ops.push(`q 1 1 1 rg ${num(lx-2)} ${num(H-lt-ls-2)} ${num(ls+4)} ${num(ls+4)} re f Q`);
  ops.push(`q ${num(ls)} 0 0 ${num(ls)} ${num(lx)} ${num(H-lt-ls)} cm /CRHSLogo Do Q`);
  text("CRHS TECHNOLOGY", M+72, 51, 17, true, [1,1,1]);
  text("FACTURA / COMPROBANTE DE PEDIDO", M+72, 74, 8, false, [0.88,0.92,0.98]);
  text("PEDIDO CONFIRMADO", W-M-18, 60, 9, true, [0.72,0.96,0.82], "right");
  y=116;

  // Order metadata.
  const half=(W-2*M-22)/2;
  meta.forEach((item,i)=>{
    const x=M+(i%2)*(half+22);
    const row=Math.floor(i/2);
    const yy=y+row*31;
    text(ascii(item.label).toUpperCase(),x,yy,6.5,true,muted);
    text(item.value,x,yy+10,8.5,true,ink);
  });
  y += Math.max(1,Math.ceil(meta.length/2))*31+12;

  // Products table.
  section("Detalle del pedido");
  rect(M,y,W-2*M,22,blue);
  text("PRODUCTO",M+9,y+7,7.5,true,[1,1,1]);
  text("CANT.",W-M-106,y+7,7.5,true,[1,1,1],"right");
  text("IMPORTE",W-M-9,y+7,7.5,true,[1,1,1],"right");
  y+=22;
  products.forEach((p,i)=>{
    const nameLines=wrap(p.name,52);
    const rh=Math.max(25,nameLines.length*11+12);
    ensure(rh+3);
    if (y===42) {
      rect(M,y,W-2*M,22,blue);
      text("PRODUCTO",M+9,y+7,7.5,true,[1,1,1]);
      text("CANT.",W-M-106,y+7,7.5,true,[1,1,1],"right");
      text("IMPORTE",W-M-9,y+7,7.5,true,[1,1,1],"right");
      y+=22;
    }
    if(i%2===0) rect(M,y,W-2*M,rh,pale);
    nameLines.forEach((ln,j)=>text(ln,M+9,y+8+j*10,8,false,ink));
    text(p.qty,W-M-106,y+8,8,false,muted,"right");
    text(p.price,W-M-9,y+8,8,true,ink,"right");
    line(M,y+rh,W-M,y+rh,[0.89,0.92,0.96],0.45);
    y+=rh;
  });
  y+=17;

  // Totals.
  section("Resumen de pago");
  const totalH=moneyRows.length*21+16;
  ensure(totalH);
  rect(M,y,W-2*M,totalH,[0.97,0.98,0.995],[0.87,0.90,0.94]);
  let ty=y+15;
  moneyRows.forEach(item=>{
    if(item.grand) line(M+10,ty-5,W-M-10,ty-5,[0.78,0.83,0.90],0.8);
    text(item.label,M+12,ty,item.grand?10:8.5,item.grand, item.grand?ink:muted);
    text(item.value,W-M-12,ty,item.grand?12:8.5,true,item.discount?[0.08,0.58,0.34]:item.grand?blue:ink,"right");
    ty+=item.grand?25:20;
  });
  y+=totalH+17;

  // Customer information cards.
  section("Información del cliente");
  const gap=10, cw=(W-2*M-gap)/2;
  for(let i=0;i<customer.length;i+=2){
    const pair=customer.slice(i,i+2);
    const heights=pair.map(v=>Math.max(39, 25+wrap(v.value,36).length*10));
    const rh=Math.max(...heights);
    ensure(rh+8);
    pair.forEach((v,j)=>{
      const x=M+j*(cw+gap);
      rect(x,y,cw,rh,[1,1,1],[0.87,0.90,0.94]);
      text(ascii(v.label).toUpperCase(),x+9,y+11,6.5,true,muted);
      wrap(v.value,36).forEach((ln,k)=>text(ln,x+9,y+23+k*10,8,true,ink));
    });
    y+=rh+8;
  }

  y+=12;
  ensure(30);
  line(M,y,W-M,y);
  text("Gracias por comprar en CRHS Technology.",W/2,y+12,8,true,muted,"center");
  text("Este documento confirma tu pedido.",W/2,y+24,7,false,muted,"center");

  pages.push(ops.join("\n"));

  // Assemble a standards-compliant PDF with Helvetica fonts and page objects.
  const objects=[];
  const addObj=s=>{objects.push(s);return objects.length;};
  const catalogId=addObj("");
  const pagesId=addObj("");
  const font1Id=addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const font2Id=addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const logoId=addObj(`<< /Type /XObject /Subtype /Image /Width 180 /Height 180 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /ASCIIHexDecode /Length ${logoPixelHex.length+1} >>\nstream\n${logoPixelHex}>\nendstream`);
  const pageIds=[];
  pages.forEach(content=>{
    const stream=content+"\n";
    const streamId=addObj(`<< /Length ${encoder.encode(stream).length} >>\nstream\n${stream}endstream`);
    const pageId=addObj(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R >> /XObject << /CRHSLogo ${logoId} 0 R >> >> /Contents ${streamId} 0 R >>`);
    pageIds.push(pageId);
  });
  objects[catalogId-1]=`<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId-1]=`<< /Type /Pages /Kids [${pageIds.map(id=>`${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
  let pdf="%PDF-1.4\n%CRHS\n";
  const offsets=[0];
  objects.forEach((obj,i)=>{
    offsets.push(encoder.encode(pdf).length);
    pdf+=`${i+1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref=encoder.encode(pdf).length;
  pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
  for(let i=1;i<offsets.length;i++) pdf+=`${String(offsets[i]).padStart(10,"0")} 00000 n \n`;
  pdf+=`trailer\n<< /Size ${objects.length+1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const blob=new Blob([encoder.encode(pdf)],{type:"application/pdf"});
  const order=(meta.find(x=>/pedido/i.test(ascii(x.label)) )?.value||"CRHS").replace(/[^a-zA-Z0-9_-]/g,"-");
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  link.href=url;
  link.download=`Factura-${order}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
}

/* =========================================
   FAVORITOS Y DETALLES DE PRODUCTO
   Adaptado al catálogo original de CRHS.
========================================= */
const FAVORITES_KEY = "crhs_favoritos_v1";

function obtenerFavoritos() {
  try {
    const ids = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(ids) ? ids.map(Number) : [];
  } catch { return []; }
}

function guardarFavoritos(ids) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

function esFavorito(id) { return obtenerFavoritos().includes(Number(id)); }

function actualizarContadorFavoritos() {
  const total = obtenerFavoritos().length;
  document.querySelectorAll(".favorites-count").forEach(el => el.textContent = total);
}

function actualizarIconosFavoritos() {
  document.querySelectorAll(".favorite-button[data-id]").forEach(btn => {
    const activo = esFavorito(btn.dataset.id);
    btn.classList.toggle("is-favorite", activo);
    btn.textContent = activo ? "♥" : "♡";
    btn.title = activo ? "Quitar de favoritos" : "Agregar a favoritos";
    btn.setAttribute("aria-label", btn.title);
  });
}

function toggleFavorito(id) {
  id = Number(id);
  const ids = obtenerFavoritos();
  const producto = productos.find(p => p.id === id);
  if (!producto) return;
  const estaba = ids.includes(id);
  guardarFavoritos(estaba ? ids.filter(x => x !== id) : [...ids, id]);
  actualizarContadorFavoritos();
  actualizarIconosFavoritos();
  const toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = estaba ? "Producto eliminado de favoritos" : "Producto agregado a favoritos";
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  }
  if (document.getElementById("favoritosContenido")) mostrarFavoritos();
}

function vaciarFavoritos() {
  if (!obtenerFavoritos().length) return;
  if (confirm("¿Deseas quitar todos los productos de favoritos?")) {
    guardarFavoritos([]);
    actualizarContadorFavoritos();
    mostrarFavoritos();
  }
}

function mostrarFavoritos() {
  const contenedor = document.getElementById("favoritosContenido");
  if (!contenedor) return;
  const ids = obtenerFavoritos();
  const favoritos = productos.filter(p => ids.includes(p.id));
  if (!favoritos.length) {
    contenedor.innerHTML = `<div class="empty-state"><span>♡</span><h2>Aún no tienes favoritos</h2><p>Guarda los productos que te interesan para encontrarlos fácilmente.</p><a class="btn btn-primary" href="productos.html">Explorar catálogo</a></div>`;
  } else {
    contenedor.innerHTML = favoritos.map(tarjetaProducto).join("");
  }
  const acciones = document.getElementById("favoritosAcciones");
  if (acciones) acciones.hidden = !favoritos.length;
}

function abrirModalProducto(id) {
  const p = productos.find(item => item.id === Number(id));
  if (!p) return;
  let modal = document.getElementById("productModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "productModal";
    modal.className = "product-modal";
    modal.innerHTML = `<div class="product-modal-backdrop" onclick="cerrarModalProducto()"></div><section class="product-modal-panel" role="dialog" aria-modal="true" aria-labelledby="modalProductName"><button class="modal-close" type="button" onclick="cerrarModalProducto()" aria-label="Cerrar">×</button><div id="modalProductContent"></div></section>`;
    document.body.appendChild(modal);
  }
  const media = p.imagen ? `<img src="${rutaImagen(p.imagen)}" alt="${escaparHTML(p.nombre)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="product-emoji" style="display:none">${p.icono}</span>` : `<span class="product-emoji">${p.icono}</span>`;
  document.getElementById("modalProductContent").innerHTML = `<div class="modal-product-layout"><div class="modal-product-image">${media}</div><div><span class="product-category">${escaparHTML(p.nombreCategoria)}</span><h2 id="modalProductName">${escaparHTML(p.nombre)}</h2><p>${escaparHTML(p.descripcion)}</p><strong class="modal-price">B/. ${money(p.precio)}</strong><div class="modal-actions"><button class="btn btn-primary" type="button" onclick="agregarCarrito(${p.id});cerrarModalProducto()">Agregar al carrito</button><button class="details-button" type="button" onclick="toggleFavorito(${p.id})">${esFavorito(p.id) ? '♥ En favoritos' : '♡ Agregar a favoritos'}</button></div></div></div>`;
  modal.classList.add("open");
  document.body.classList.add("modal-open");
}

function cerrarModalProducto() {
  document.getElementById("productModal")?.classList.remove("open");
  document.body.classList.remove("modal-open");
}

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape") cerrarModalProducto();
});

/* =========================================
   MENÚ RESPONSIVE
========================================= */

function configurarMenu() {
  const boton = document.getElementById("menuToggle");
  const navegacion = document.getElementById("mainNav");

  if (boton && navegacion) {
    boton.addEventListener("click", () => {
      const abierto = navegacion.classList.toggle("open");
      boton.setAttribute("aria-expanded", String(abierto));
    });
  }
}

/* =========================================
   INICIALIZACIÓN DE LA TIENDA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  actualizarContador();
  actualizarContadorFavoritos();
  configurarMenu();
  mostrarFavoritos();

  /* Mensaje emergente */
  if (!document.getElementById("toast")) {
    const aviso = document.createElement("div");
    aviso.id = "toast";
    aviso.setAttribute("role", "status");
    document.body.appendChild(aviso);
  }

  /* Catálogo */
  if (document.getElementById("listaProductos")) {
    const parametros = new URLSearchParams(window.location.search);
    const categoriaURL = parametros.get("categoria");
    const busquedaURL = parametros.get("q");

    const filtro = document.getElementById("filtroCategoria");
    const buscador = document.getElementById("buscador");

    if (
      filtro &&
      categoriaURL &&
      [...filtro.options].some(opcion => opcion.value === categoriaURL)
    ) {
      filtro.value = categoriaURL;
    }

    if (buscador && busquedaURL) {
      buscador.value = busquedaURL;
    }

    buscador?.addEventListener("input", filtrarCatalogo);
    filtro?.addEventListener("change", filtrarCatalogo);

    document.getElementById("limpiarFiltros")?.addEventListener("click", () => {
      buscador.value = "";
      filtro.value = "todos";
      filtrarCatalogo();
    });

    filtrarCatalogo();
  }

  /* Productos destacados */
  const destacados = document.getElementById("productosDestacados");

  if (destacados) {
    const idsDestacados = [1, 11, 21, 31, 41]; // Un producto destacado por cada categoría.

    const seleccion = productos.filter(producto =>
      idsDestacados.includes(producto.id)
    );

    mostrarProductos(seleccion, "productosDestacados");
  }

  /* Carrito y formulario */
  renderCarrito();
  renderResumenCheckout();
  configurarFormulario();
  configurarDescuento();

  document.getElementById("vaciarCarrito")
    ?.addEventListener("click", vaciarCarrito);

  /* Buscador del encabezado */
  const busquedaHeader = document.getElementById("busquedaHeader");

  if (busquedaHeader) {
    busquedaHeader.addEventListener("submit", evento => {
      evento.preventDefault();

      const texto = (document.getElementById("buscadorHeader")?.value || "").trim();

      window.location.href = "productos.html" +
        (texto ? "?q=" + encodeURIComponent(texto) : "");
    });
  }

  /* Buscador de la página de inicio */
  const busquedaInicio = document.getElementById("busquedaInicio");

  if (busquedaInicio) {
    busquedaInicio.addEventListener("submit", evento => {
      evento.preventDefault();

      const texto = document.getElementById("buscadorInicio").value.trim();

      window.location.href = "productos.html" +
        (texto ? "?q=" + encodeURIComponent(texto) : "");
    });
  }

});


/* =========================================
   VITRINA INTERACTIVA FLEXCAROUSEL CRHS
========================================= */
(function initCRHSFlexCarousel() {
  const container = document.getElementById("crhsFlexCarousel");
  const stage = document.getElementById("crhsFlexStage");
  const titleEl = document.getElementById("crhsFlexTitle");
  const subtitleEl = document.getElementById("crhsFlexSubtitle");
  const currentEl = document.getElementById("crhsFlexCurrent");
  const totalEl = document.getElementById("crhsFlexTotal");

  if (!container || !stage || typeof productos === "undefined") return;

  const idsVitrina = [6, 18, 8, 28, 34, 32, 41, 10, 12, 29];
  const seleccion = idsVitrina
    .map(id => productos.find(p => p.id === id))
    .filter(Boolean);

  const ITEMS = seleccion.map(prod => ({
    src: rutaImagen(imagenesProductos[prod.nombre]),
    title: prod.nombre,
    subtitle: `${prod.descripcion} · $${prod.precio}`
  }));

  if (!ITEMS.length) return;

  const gap = 18;
  const bendStrength = 0.28;
  let cardW = 230;
  let pos = 0;
  let goal = 0;
  let vel = 0;
  let activeIndex = 0;
  let focusedIndex = -1;
  let isDragging = false;
  let startX = 0;
  let startPos = 0;
  let movedDist = 0;
  let lastTime = performance.now();

  const cardEls = ITEMS.map((item, idx) => {
    const card = document.createElement("div");
    card.className = "flex-carousel__card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "-1");
    card.setAttribute("aria-label", item.title);

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.title;
    img.loading = "lazy";

    card.appendChild(img);
    card.addEventListener("click", () => {
      if (movedDist > 6) return;
      if (activeIndex === idx) {
        focusedIndex = focusedIndex === idx ? -1 : idx;
      } else {
        focusedIndex = -1;
        goal = idx * (cardW + gap);
      }
      updateOverlay();
    });

    stage.appendChild(card);
    return card;
  });

  function formatTwo(n) {
    return String(n).padStart(2, "0");
  }

  function updateOverlay() {
    const item = ITEMS[activeIndex] || ITEMS[0];
    if (titleEl) titleEl.textContent = item.title;
    if (subtitleEl) subtitleEl.textContent = item.subtitle || "";
    if (currentEl) currentEl.textContent = formatTwo(activeIndex + 1);
    if (totalEl) totalEl.textContent = formatTwo(ITEMS.length);
    container.style.setProperty("--flex-lift", focusedIndex >= 0 ? "1.08" : "1");
  }

  function measure() {
    cardW = window.innerWidth <= 640 ? 180 : 230;
  }

  function wrapDelta(diff, totalSpan) {
    return ((((diff + totalSpan / 2) % totalSpan) + totalSpan) % totalSpan) - totalSpan / 2;
  }

  function render(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    const stepSize = cardW + gap;
    const totalSpan = ITEMS.length * stepSize;
    const stageW = container.clientWidth || 900;

    if (!isDragging) {
      const springK = 52;
      const damping = 2 * Math.sqrt(springK) * 0.92;
      const acc = springK * (goal - pos) - damping * vel;
      vel += acc * dt;
      pos += vel * dt;
    }

    const rawIdx = Math.round(pos / stepSize);
    const normalizedIdx = ((rawIdx % ITEMS.length) + ITEMS.length) % ITEMS.length;
    if (normalizedIdx !== activeIndex) {
      activeIndex = normalizedIdx;
      updateOverlay();
    }

    ITEMS.forEach((_, idx) => {
      const baseCenter = idx * stepSize;
      const rel = wrapDelta(baseCenter - pos, totalSpan);
      const normX = rel / Math.max(stageW * 0.45, 1);
      const clampedNorm = Math.max(-1.6, Math.min(1.6, normX));

      const curlY = Math.pow(Math.abs(clampedNorm), 1.65) * 44 * bendStrength * 3.2;
      const tiltDeg = clampedNorm * 9 * bendStrength * 3.2;
      const distFactor = Math.min(1, Math.abs(rel) / Math.max(stageW * 0.55, 1));
      const scale = focusedIndex === idx ? 1.24 : 1 - distFactor * 0.14;
      const opacity = Math.abs(rel) > stageW * 0.85 ? 0 : 1 - distFactor * 0.22;

      const el = cardEls[idx];
      el.classList.toggle("flex-carousel__card--active", idx === activeIndex);
      el.style.zIndex = focusedIndex === idx ? "3" : idx === activeIndex ? "2" : "1";
      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translate3d(calc(-50% + ${rel.toFixed(1)}px), calc(-50% + ${curlY.toFixed(1)}px), 0) scale(${scale.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`;
    });

    requestAnimationFrame(render);
  }

  container.addEventListener("pointerdown", e => {
    isDragging = true;
    movedDist = 0;
    startX = e.clientX;
    startPos = pos;
    vel = 0;
    container.classList.add("flex-carousel--dragging");
    container.setPointerCapture?.(e.pointerId);
  });

  container.addEventListener("pointermove", e => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    movedDist = Math.abs(dx);
    pos = startPos - dx;
    goal = pos;
  });

  function finishDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    container.classList.remove("flex-carousel--dragging");
    container.releasePointerCapture?.(e.pointerId);

    const stepSize = cardW + gap;
    const snappedIndex = Math.round(pos / stepSize);
    goal = snappedIndex * stepSize;
    focusedIndex = -1;
    updateOverlay();
  }

  container.addEventListener("pointerup", finishDrag);
  container.addEventListener("pointercancel", finishDrag);

  container.addEventListener(
    "wheel",
    e => {
      e.preventDefault();
      focusedIndex = -1;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      goal += delta * 0.9;
    },
    { passive: false }
  );

  container.addEventListener("keydown", e => {
    const stepSize = cardW + gap;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      focusedIndex = -1;
      goal = (Math.round(goal / stepSize) + 1) * stepSize;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusedIndex = -1;
      goal = (Math.round(goal / stepSize) - 1) * stepSize;
    } else if (e.key === "Escape") {
      focusedIndex = -1;
      updateOverlay();
    }
  });

  window.addEventListener("resize", measure);
  measure();
  updateOverlay();
  requestAnimationFrame(render);
})();
