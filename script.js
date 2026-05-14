let total = 0;
let bannerHideTimeout = null;

function agregar(n, p) {
  const lista = document.getElementById("lista");
  const item = document.createElement("div");
  item.className = "cart-item";
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Quitar";
  removeBtn.onclick = function () { quitar(item, p); };
  const text = document.createElement("span");
  text.textContent = n + " RD$" + p;
  item.appendChild(removeBtn);
  item.appendChild(text);
  lista.appendChild(item);
  total += p;
  document.getElementById("total").textContent = total;
}

function quitar(item, p) {
  item.remove();
  total -= p;
  document.getElementById("total").textContent = total;
}

let carouselIndex = 0;
setInterval(() => {
  const carrusel = document.getElementById("carrusel");
  if (!carrusel) return;
  carouselIndex = (carouselIndex + 1) % 5;
  carrusel.style.transform = `translateX(-${carouselIndex * 100}%)`;
}, 6000);

function abrirCarrito() { document.getElementById("carrito").style.display = "block"; }
function cerrarCarrito() { document.getElementById("carrito").style.display = "none"; }

function comprarWhatsApp() {
  const mensaje = "Hola quiero comprar";
  window.open(`https://wa.me/18493607908?text=${mensaje}`);
}

function getAddedBanner() {
  let banner = document.getElementById("addedBanner");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "addedBanner";
    banner.className = "added-banner";
    document.body.insertBefore(banner, document.body.firstChild);
  }
  return banner;
}

function mostrarNotificacionCarrito(productNombre) {
  const banner = getAddedBanner();
  banner.textContent = `${productNombre} se añadió al carrito.`;
  banner.style.display = "block";
  banner.style.opacity = "1";
  if (bannerHideTimeout) {
    clearTimeout(bannerHideTimeout);
  }
  bannerHideTimeout = setTimeout(() => {
    banner.style.opacity = "0";
    bannerHideTimeout = setTimeout(() => {
      banner.style.display = "none";
      banner.style.opacity = "1";
      bannerHideTimeout = null;
    }, 600);
  }, 2800);
}

function agregarAlCarrito(productNombre, productPrecio) {
  const items = JSON.parse(localStorage.getItem("carritoItems") || "[]");
  items.push({ nombre: productNombre, precio: productPrecio });
  localStorage.setItem("carritoItems", JSON.stringify(items));
  localStorage.setItem("ultimoAgregado", JSON.stringify({ nombre: productNombre, fecha: Date.now() }));
  mostrarNotificacionCarrito(productNombre);
}

window.addEventListener("storage", (event) => {
  if (event.key !== "ultimoAgregado" || !event.newValue) return;
  try {
    const data = JSON.parse(event.newValue);
    if (data && data.nombre) {
      mostrarNotificacionCarrito(data.nombre);
    }
  } catch (error) {
    console.warn("No se pudo procesar la notificación de carrito:", error);
  }
});