'use strict';
// Entra con el código de la casa. La cookie que da solo vale dentro de /lepola8/.
const f = document.getElementById('f'), c = document.getElementById('c'), e = document.getElementById('e');
c.addEventListener('input', () => { c.value = c.value.replace(/\D/g, ''); e.textContent = ''; });
f.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  if (f.dataset.ocupado) return;
  f.dataset.ocupado = '1';
  try {
    const r = await fetch('api/entrar', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Lepola': '1' }, body: JSON.stringify({ clave: c.value }) });
    if (r.ok) return location.reload();
    e.textContent = (await r.json().catch(() => ({}))).error || 'No se ha podido entrar.';
  } catch { e.textContent = 'Sin conexión.'; }
  delete f.dataset.ocupado; c.value = ''; c.focus();
});
