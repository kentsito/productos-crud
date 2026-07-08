/* ==========================================================================
   ProductosCRUD — Demo (sin lógica de negocio real)
   Este archivo solo renderiza datos de ejemplo y pequeñas interacciones
   visuales. Reemplázalo con tu capa de datos/API cuando implementes el CRUD.
   ========================================================================== */

// --- Datos de ejemplo (mock) ---------------------------------------------
const PRODUCTOS = [
  { emoji: "🎧", nombre: "Audífonos Pro X", sku: "SKU-1001", categoria: "Audio",       precio: 129.99, stock: 42 },
  { emoji: "⌨️", nombre: "Teclado Mecánico", sku: "SKU-1002", categoria: "Periféricos", precio: 89.5,   stock: 8  },
  { emoji: "🖱️", nombre: "Mouse Inalámbrico", sku: "SKU-1003", categoria: "Periféricos", precio: 34.0,   stock: 0  },
  { emoji: "🖥️", nombre: "Monitor 27\" 2K",  sku: "SKU-1004", categoria: "Pantallas",   precio: 279.0,  stock: 15 },
  { emoji: "📷", nombre: "Webcam Full HD",    sku: "SKU-1005", categoria: "Video",       precio: 59.99,  stock: 3  },
];

// --- Utilidades ----------------------------------------------------------
const fmtMoneda = (n) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "USD" }).format(n);

function estadoStock(stock) {
  if (stock === 0) return { clase: "pill--out", texto: "Sin stock" };
  if (stock <= 10) return { clase: "pill--low", texto: "Bajo" };
  return { clase: "pill--in", texto: "Disponible" };
}

// --- Render de la tabla --------------------------------------------------
function renderProductos() {
  const tbody = document.getElementById("productBody");
  if (!tbody) return;

  tbody.innerHTML = PRODUCTOS.map((p) => {
    const estado = estadoStock(p.stock);
    return `
      <tr>
        <td>
          <div class="product-cell">
            <div class="product-cell__avatar">${p.emoji}</div>
            <div>
              <div class="product-cell__name">${p.nombre}</div>
              <div class="product-cell__sku">${p.sku}</div>
            </div>
          </div>
        </td>
        <td><span class="chip">${p.categoria}</span></td>
        <td class="ta-right">${fmtMoneda(p.precio)}</td>
        <td class="ta-right">${p.stock}</td>
        <td><span class="pill ${estado.clase}">${estado.texto}</span></td>
        <td class="ta-right">
          <div class="row-actions">
            <button class="icon-btn icon-btn--edit" title="Editar"
                    data-demo-action="editar" data-nombre="${p.nombre}">✎</button>
            <button class="icon-btn icon-btn--delete" title="Eliminar"
                    data-demo-action="eliminar" data-nombre="${p.nombre}">🗑</button>
          </div>
        </td>
      </tr>`;
  }).join("");
}

// --- Toast (notificación no intrusiva) -----------------------------------
let toastTimer;
function mostrarToast(mensaje) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = mensaje;
  // Reinicia la animación
  requestAnimationFrame(() => toast.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// --- Acciones demo (aún sin implementar) ---------------------------------
function manejarAccionDemo(action, nombre) {
  const mensajes = {
    crear: "🚧 Demo: aquí abrirías el formulario para crear un producto.",
    editar: `🚧 Demo: editarías «${nombre}» (sin implementar).`,
    eliminar: `🚧 Demo: eliminarías «${nombre}» (sin implementar).`,
  };
  mostrarToast(mensajes[action] || "🚧 Acción de demostración.");
}

// --- Inicialización ------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderProductos();

  // Delegación de eventos para todos los botones "demo"
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-demo-action]");
    if (!btn) return;
    manejarAccionDemo(btn.dataset.demoAction, btn.dataset.nombre);
  });
});
