// perfil.js - mostra informações do usuário atual
document.addEventListener('DOMContentLoaded', () => {
  const me = currentUser(); // função definida em auth.js
  const nameEl = document.getElementById('profileName');
  const bioEl = document.getElementById('profileBio');
  const avatar = document.getElementById('avatar');
  const tripsList = document.getElementById('tripsList');

  if (!me) {
    if (nameEl) nameEl.textContent = 'Convidado';
    if (bioEl) bioEl.textContent = 'Faça login para ver seu perfil.';
    if (avatar) avatar.textContent = '👤';
    if (tripsList) tripsList.innerHTML = '<li>Faça login para ver suas viagens.</li>';
    // esconde botão sair se existir
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.style.display = 'none';
    return;
  }

  if (nameEl) nameEl.textContent = me.name;
  if (bioEl) bioEl.textContent = me.bio || '—';
  if (avatar) avatar.textContent = (me.name || 'U')[0].toUpperCase();

  // mostra viagens (se tiver)
  const trips = me.trips && me.trips.length ? me.trips : [
    { when: '2024-12', where: 'Rio de Janeiro' },
    { when: '2025-02', where: 'Gramado' }
  ];
  if (tripsList) {
    tripsList.innerHTML = trips.map(t => `<li>${t.when} — ${t.where}</li>`).join('');
  }
});
