// auth.js - manipulação simples de cadastro e login usando localStorage
// chaves: caroneiro_users (array), caroneiro_session (obj com id)

// lê usuários do localStorage
function readUsers() {
  try {
    return JSON.parse(localStorage.getItem('caroneiro_users') || '[]');
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem('caroneiro_users', JSON.stringify(users));
}

// cria conta
function signup({ name, email, password, bio }) {
  const users = readUsers();
  if (users.find(u => u.email === email)) {
    throw new Error('Email já cadastrado');
  }
  const user = {
    id: Date.now(),
    name,
    email,
    password,
    bio,
    trips: [],
    reviews: []
  };
  users.push(user);
  saveUsers(users);
  // cria sessão simples
  localStorage.setItem('caroneiro_session', JSON.stringify({ id: user.id }));
  return user;
}

// faz login
function login(email, password) {
  const users = readUsers();
  const u = users.find(x => x.email === email && x.password === password);
  if (!u) throw new Error('Credenciais inválidas');
  localStorage.setItem('caroneiro_session', JSON.stringify({ id: u.id }));
  return u;
}

// retorna usuário logado ou null
function currentUser() {
  try {
    const s = JSON.parse(localStorage.getItem('caroneiro_session') || 'null');
    if (!s) return null;
    const users = readUsers();
    return users.find(u => u.id === s.id) || null;
  } catch (e) {
    return null;
  }
}

// logout
function logout() {
  localStorage.removeItem('caroneiro_session');
}

// liga formulários nas páginas de login e cadastro
document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const pass = document.getElementById('signupPass').value;
      const bio = document.getElementById('signupBio').value.trim();
      try {
        signup({ name, email, password: pass, bio });
        // redireciona para perfil
        location.href = 'perfil.html';
      } catch (err) {
        alert(err.message);
      }
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const pass = document.getElementById('loginPass').value;
      try {
        login(email, pass);
        location.href = 'perfil.html';
      } catch (err) {
        alert(err.message);
      }
    });
  }

  // se houver botão de logout em alguma página, liga ele
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logout();
      location.href = 'index.html';
    });
  }
});
