// ============================================================
// app.js  —  Toda la lógica del CRUD (Create y Read)
// Almacenamiento: LocalStorage (persiste al recargar la página)
// ============================================================

// Clave con la que guardamos el arreglo de productos en LocalStorage.
const CLAVE_STORAGE = "productos";

// Referencias a los elementos del HTML.
const form = document.getElementById("form-producto");
const inputNombre = document.getElementById("nombre");
const inputCategoria = document.getElementById("categoria");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const mensajeError = document.getElementById("mensaje-error");
const tablaBody = document.getElementById("tabla-body");
const estadoVacio = document.getElementById("estado-vacio");

// LEER: obtiene el arreglo de productos desde LocalStorage.
function obtenerProductos() {
  const datos = localStorage.getItem(CLAVE_STORAGE);
  return datos ? JSON.parse(datos) : [];
}

// GUARDAR: escribe el arreglo en LocalStorage como texto.
function guardarProductos(productos) {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(productos));
}

// PINTAR TABLA: genera una fila por producto o muestra estado vacío.
function renderTabla() {
  const productos = obtenerProductos();
  tablaBody.innerHTML = "";

  if (productos.length === 0) {
    estadoVacio.style.display = "block";
    return;
  }
  estadoVacio.style.display = "none";

  productos.forEach(function (producto) {
    const fila = document.createElement("tr");
    fila.innerHTML =
      "<td>" + producto.nombre + "</td>" +
      "<td>" + producto.categoria + "</td>" +
      "<td>" + producto.precio + "</td>" +
      "<td>" + producto.stock + "</td>";
    tablaBody.appendChild(fila);
  });
}

// VALIDAR: devuelve un mensaje de error o "" si todo es válido.
function validar(nombre, categoria, precio, stock) {
  if (nombre.trim() === "" || categoria.trim() === "") {
    return "Nombre y categoría son obligatorios.";
  }
  if (precio === "" || isNaN(Number(precio)) || Number(precio) < 0) {
    return "El precio debe ser un número válido (0 o mayor).";
  }
  if (stock === "" || isNaN(Number(stock)) || Number(stock) < 0) {
    return "El stock debe ser un número válido (0 o mayor).";
  }
  return "";
}

// CREAR: se ejecuta al enviar el formulario.
form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  const nombre = inputNombre.value;
  const categoria = inputCategoria.value;
  const precio = inputPrecio.value;
  const stock = inputStock.value;

  const error = validar(nombre, categoria, precio, stock);
  if (error !== "") {
    mensajeError.textContent = error;
    return;
  }
  mensajeError.textContent = "";

  const nuevoProducto = {
    nombre: nombre.trim(),
    categoria: categoria.trim(),
    precio: Number(precio),
    stock: Number(stock),
  };

  const productos = obtenerProductos();
  productos.push(nuevoProducto);
  guardarProductos(productos);

  renderTabla();  // se ve al instante, sin recargar
  form.reset();   // limpia el formulario
});

// AL CARGAR LA PÁGINA: pinta lo que ya estaba guardado (persiste tras F5).
renderTabla();
