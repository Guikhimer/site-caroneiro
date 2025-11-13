// index.js - JS básico para a página inicial

// lista simples de destinos (pode expandir)
const destinos = [
  { id: 1, nome: 'Rio de Janeiro', desc: 'Praias e vida noturna', img: 'imagens/rio.jpg' },
  { id: 2, nome: 'São Paulo', desc: 'Cultura e gastronomia', img: 'imagens/sao-paulo.jpg' },
  { id: 3, nome: 'Foz do Iguaçu', desc: 'Cachoeiras e natureza', img: 'imagens/foz-do-iguacu.jpg' },
  { id: 4, nome: 'Salvador', desc: 'História e festas', img: 'imagens/salvador.jpg' },
  { id: 5, nome: 'Gramado', desc: 'Romance e frio', img: 'imagens/gramado.jpg' }
];

// renderiza cards na página
function renderDestinos(lista) {
  const container = document.getElementById('cardsDestinos');
  if (!container) return;
  container.innerHTML = ''; // limpa
  lista.forEach(d => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${d.img}" alt="${d.nome}">
      <h3>${d.nome}</h3>
      <p style="padding:0 12px 18px;color:#666">${d.desc}</p>
    `;
    container.appendChild(card);
  });
}

// busca simples por nome ou descrição
function buscar() {
  const q = (document.getElementById('search').value || '').toLowerCase().trim();
  if (!q) {
    renderDestinos(destinos);
    return;
  }
  const resultados = destinos.filter(d =>
    d.nome.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)
  );
  renderDestinos(resultados);
}

// liga o botão de busca e carrega os destinos iniciais
document.addEventListener('DOMContentLoaded', () => {
  renderDestinos(destinos);
  const btn = document.getElementById('searchBtn');
  if (btn) btn.addEventListener('click', buscar);

  // Enter na caixa de busca
  const input = document.getElementById('search');
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        buscar();
      }
    });
  }

  // Ajusta texto do link de login se já estiver logado
  const loginLink = document.getElementById('loginLink');
  try {
    const session = JSON.parse(localStorage.getItem('caroneiro_session') || 'null');
    const users = JSON.parse(localStorage.getItem('caroneiro_users') || '[]');
    const me = session ? users.find(u => u.id === session.id) : null;
    if (loginLink) loginLink.textContent = me ? me.name : 'Entrar / Cadastrar';
    if (me && loginLink) loginLink.href = 'perfil.html';
  } catch (e) {
    // silencioso
  }
});
