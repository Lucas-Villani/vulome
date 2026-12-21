// Cuenta los clics en WhatsApp en las estadísticas de Cloudflare (Web Analytics).
// Cada clic se registra como una visita a una página "virtual" /whatsapp/<origen>/
// (por ejemplo /whatsapp/producto/tamper-cafe-autonivelante-calibrado/), así en el panel
// se ve cuántas consultas salen de cada producto, guía o sección.
// Cloudflare mide los cambios de dirección hechos con history.pushState: se cambia la dirección
// un instante y se vuelve enseguida, sin recargar ni tocar el enlace, que abre WhatsApp como siempre.
document.addEventListener(
  "click",
  (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null;
    if (!a) return;
    // El botón flotante, en una ficha (con o sin stock), cuenta para ese producto.
    const ficha = location.pathname.match(/^\/producto\/([^/]+)\/?$/);
    const enFicha = a.id === "wafab" && ficha ? `producto/${ficha[1]}` : undefined;
    const origen = (enFicha || a.dataset.wa || "otro").replace(/[^a-z0-9/-]/gi, "").replace(/^\/+|\/+$/g, "");
    try {
      history.pushState(history.state, "", `/whatsapp/${origen}/`);
      setTimeout(() => history.back(), 60);
    } catch {
      /* si el navegador no deja cambiar la dirección, el enlace funciona igual */
    }
  },
  true
);
