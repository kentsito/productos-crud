# Tarea 1: Implementar Crear y Listar Productos (CRUD)

**Repositorio:** https://github.com/kentsito/productos-crud

## Objetivo
Convertir la demo actual en una funcionalidad real: permitir **crear** un producto mediante un formulario y **visualizarlo** en la tabla, usando **LocalStorage** como almacenamiento (los datos deben persistir al recargar la página).

## Contexto
- La tabla actual muestra datos de ejemplo (mock) definidos en el código. Debes reemplazar esa lista fija por datos reales gestionados desde LocalStorage.
- Hoy solo cubrimos la **C** (Create) y la **R** (Read) del CRUD. Editar y eliminar quedan para después.

## Requisito técnico obligatorio
- **Toda la lógica y las acciones (crear, guardar en LocalStorage, leer y pintar la tabla, validar) deben implementarse en JavaScript (`app.js`).**
- No uses librerías ni frameworks externos. Solo HTML, CSS y JavaScript puro (vanilla JS).
- El HTML se limita a la estructura; el CSS al estilo; **el comportamiento va en el JS**.

## Uso de Inteligencia Artificial
- **Puedes apoyarte en herramientas de IA** (ChatGPT, Claude, Copilot, etc.) para desarrollar la tarea.
- **Pero debes entender y ser capaz de explicar cada parte del código que entregues.** Si no puedes explicar por qué una línea está ahí o qué hace, no la incluyas hasta comprenderla.
- En la revisión te pediré que expliques tu código; el objetivo es que aprendas, no solo que funcione.

## Alcance del trabajo

### 1. Crear producto
- Un formulario (o modal) con los campos: **nombre, categoría, precio y stock**.
- Al guardar, el producto se almacena en LocalStorage **desde JavaScript**.
- Validar (en JS) que los campos no estén vacíos y que precio/stock sean números válidos.

### 2. Listar productos
- La tabla debe leer los productos desde LocalStorage **mediante JavaScript**, no del arreglo de demo.
- Al crear un producto, la tabla se actualiza y lo muestra de inmediato (sin recargar).
- Si no hay productos, mostrar un estado vacío (ej. "No hay productos aún").
- Los datos deben seguir visibles después de recargar la página.

## Criterios de aceptación
- [ ] Puedo crear un producto desde el formulario y aparece en la tabla sin recargar.
- [ ] Al recargar la página (F5), los productos siguen ahí (persistencia en LocalStorage).
- [ ] Se eliminó por completo la lista demo/mock.
- [ ] El formulario valida datos inválidos o vacíos.
- [ ] Todas las acciones están resueltas en JavaScript.

## Control de versiones (Git)
- Actualmente solo existe la rama `main`. Debes crear la rama `development`.
- La feature de trabajo se llamará `feature/create-read` y debe nacer a partir de `development`.
- Haz commits pequeños y con mensajes descriptivos.
- Al finalizar, abre un **Pull Request** desde `feature/create-read` hacia **`development`** (no hacia `main`) y avísame para revisarlo antes del merge.

> **Como parte de la entrega, debes documentar la secuencia completa de comandos Git que utilizaste** (crear la rama `development`, crear la feature, commits, push y apertura del PR). Escríbela en la sección de abajo.

---

## Entrega del desarrollador

### Secuencia de comandos Git utilizada
_(Completa aquí, en orden, todos los comandos Git que ejecutaste)_

```bash
# 1. Clone el repositorio y entrar a la carpeta
git clone https://github.com/kentsito/productos-crud
cd productos-crud

# 2. Partir de main actualizado
git switch main
git pull origin main

# 3. Crear la rama development y subirla
git switch -c development
git push -u origin development

# 4. Crear la feature a partir de development
git switch development
git switch -c feature/create-read

# 5. (Se reemplazan index.html, styles.css y app.js con la lógica real)
#    Preparar y confirmar los cambios
git add index.html styles.css app.js TAREA-1.md
git commit -m "Implementa Create y Read de productos con LocalStorage"

# 6. Subir la rama de la feature
git push -u origin feature/create-read

# 7. Abrir el Pull Request feature/create-read -> development en GitHub (base: development)
```

### Notas / observaciones
_(Opcional: dificultades encontradas, decisiones tomadas, pendientes, etc.)_
