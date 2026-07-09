/* ==========================================================================
   ProductosCRUD — Alta, edición y borrado sobre localStorage.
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

// Los productos vienen de entrada del usuario y se insertan con innerHTML.
const escaparHtml = (valor) =>
  String(valor).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );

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

  tbody.innerHTML = PRODUCTOS.map((p, i) => {
    const estado = estadoStock(p.stock);
    return `
      <tr>
        <td>
          <div class="product-cell">
            <div class="product-cell__avatar">${escaparHtml(p.emoji)}</div>
            <div>
              <div class="product-cell__name">${escaparHtml(p.nombre)}</div>
              <div class="product-cell__sku">${escaparHtml(p.sku)}</div>
            </div>
          </div>
        </td>
        <td><span class="chip">${escaparHtml(p.categoria)}</span></td>
        <td class="ta-right">${fmtMoneda(p.precio)}</td>
        <td class="ta-right">${p.stock}</td>
        <td><span class="pill ${estado.clase}">${estado.texto}</span></td>
        <td class="ta-right">
          <div class="row-actions">
            <button class="icon-btn icon-btn--edit" title="Editar"
                    data-action="editar" data-index="${i}">✎</button>
            <button class="icon-btn icon-btn--delete" title="Eliminar"
                    data-action="eliminar" data-index="${i}">🗑</button>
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

// --- Modal: alta y edición -----------------------------------------------
// null = alta; un número = índice del producto que se está editando.
let indiceEnEdicion = null;

function abrirModal(indice = null) {
  const modal = document.getElementById("productModal");
  const form = document.getElementById("productForm");
  if (!modal || !form) return;

  indiceEnEdicion = indice;
  const producto = indice !== null ? PRODUCTOS[indice] : null;

  document.getElementById("modalTitle").textContent =
    producto ? "Editar producto" : "Nuevo producto";
  document.getElementById("modalSubtitle").textContent =
    producto ? "Modifica la información del producto." : "Completa la información para agregarlo al catálogo.";
  document.getElementById("submitBtn").textContent =
    producto ? "Guardar cambios" : "Guardar producto";

  form.reset();
  if (producto) {
    form.nombre.value = producto.nombre;
    form.emoji.value = producto.emoji;
    form.sku.value = producto.sku;
    form.categoria.value = producto.categoria;
    form.precio.value = producto.precio;
    form.stock.value = producto.stock;
  }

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
  indiceEnEdicion = null;
}

// --- Alta y actualización (Create / Update) ------------------------------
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
  const producto = {
    emoji: datos.emoji?.trim() || "📦",
    nombre: datos.nombre.trim(),
    sku: datos.sku.trim(),
    categoria: datos.categoria.trim(),
    precio: parseFloat(datos.precio) || 0,
    stock: parseInt(datos.stock, 10) || 0,
  };

  const editando = indiceEnEdicion !== null;
  if (editando) {
    PRODUCTOS[indiceEnEdicion] = producto;
  } else {
    PRODUCTOS.push(producto);
  }

  guardarEnStorage();
  renderProductos();
  cerrarModal();
  mostrarToast(
    editando
      ? `✅ Producto «${producto.nombre}» actualizado.`
      : `✅ Producto «${producto.nombre}» agregado.`
  );
}

// --- Borrado (Delete) ----------------------------------------------------
function eliminarProducto(indice) {
  const producto = PRODUCTOS[indice];
  if (!producto) return;

  if (!confirm(`¿Eliminar «${producto.nombre}»? Esta acción no se puede deshacer.`)) return;

  PRODUCTOS.splice(indice, 1);
  guardarEnStorage();
  renderProductos();
  mostrarToast(`🗑 Producto «${producto.nombre}» eliminado.`);
}

// --- Despacho de acciones ------------------------------------------------
function manejarAccion(accion, indice) {
  if (accion === "crear") return abrirModal();
  if (accion === "editar") return abrirModal(Number(indice));
  if (accion === "eliminar") return eliminarProducto(Number(indice));
}

// --- Inicialización ------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderProductos();

  // Delegación de eventos: las filas se recrean en cada render
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (btn) {
      manejarAccion(btn.dataset.action, btn.dataset.index);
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
