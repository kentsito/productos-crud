/* ==========================================================================
   ProductosCRUD — Demo (sin lógica de negocio real)
   Este archivo solo renderiza datos de ejemplo y pequeñas interacciones
   visuales. Reemplázalo con tu capa de datos/API cuando implementes el CRUD.
   ========================================================================== */

// --- Persistencia (localStorage) -----------------------------------------
const STORAGE_KEY = "productos-crud";

function cargarProductos() {
  try {
    const datos = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

function guardarEnStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(PRODUCTOS));
}

// Fuente de datos: lo almacenado en el navegador
const PRODUCTOS = cargarProductos();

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

  if (PRODUCTOS.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="table-empty">
          Aún no hay productos. Haz clic en «＋ Nuevo producto» para agregar el primero.
        </td>
      </tr>`;
    return;
  }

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

// --- Modal: Nuevo producto -----------------------------------------------
function abrirModal() {
  const modal = document.getElementById("productModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  // Enfoca el primer campo para agilizar el ingreso
  modal.querySelector(".field__input")?.focus();
}

function cerrarModal() {
  const modal = document.getElementById("productModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.getElementById("productForm")?.reset();
}

// --- Alta de producto (Create) -------------------------------------------
function guardarProducto(e) {
  e.preventDefault();
  const form = e.target;

  // Validación nativa del navegador
  if (!form.checkValidity()) {
    form.querySelectorAll(".field__input").forEach((i) => i.classList.add("touched"));
    form.reportValidity();
    return;
  }

  const datos = Object.fromEntries(new FormData(form).entries());
  PRODUCTOS.push({
    emoji: datos.emoji?.trim() || "📦",
    nombre: datos.nombre.trim(),
    sku: datos.sku.trim(),
    categoria: datos.categoria.trim(),
    precio: parseFloat(datos.precio) || 0,
    stock: parseInt(datos.stock, 10) || 0,
  });

  guardarEnStorage();
  renderProductos();
  cerrarModal();
  mostrarToast(`✅ Producto «${datos.nombre.trim()}» agregado.`);
}

// --- Acciones demo (editar/eliminar aún sin implementar) -----------------
function manejarAccionDemo(action, nombre) {
  if (action === "crear") return abrirModal();

  const mensajes = {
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
    if (btn) {
      manejarAccionDemo(btn.dataset.demoAction, btn.dataset.nombre);
      return;
    }
    // Cierre del modal (overlay, botón ✕ o "Cancelar")
    if (e.target.closest("[data-modal-close]")) cerrarModal();
  });

  // Envío del formulario
  document.getElementById("productForm")?.addEventListener("submit", guardarProducto);

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModal();
  });
});
