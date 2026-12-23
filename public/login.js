'use strict';
// Entra con el mismo código que la web de Robbie: la cookie vale para las dos.
const f = document.getElementById('f'), c = document.getElementById('c'), e = document.getElementById('e');
c.addEventListener('input', () => { c.value = c.value.replace(/\D/g, ''); e.textContent = ''; if (c.value.length === 8) f.requestSubmit(); });
f.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  if (f.dataset.ocupado) return;
  f.dataset.ocupado = '1';
  try {
    const r = await fetch('/login', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Robbie': '1' }, body: JSON.stringify({ clave: c.value }) });
    if (r.ok) return location.reload();
    e.textContent = (await r.json().catch(() => ({}))).error || 'No se ha podido entrar.';
  } catch { e.textContent = 'Sin conexión.'; }
  delete f.dataset.ocupado; c.value = ''; c.focus();
});
