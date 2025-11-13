// chat.js - chat básico usando localStorage
const CHAT_KEY = 'caroneiro_chats';

// lê chats
function readChats() {
  try { return JSON.parse(localStorage.getItem(CHAT_KEY) || '[]'); } catch (e) { return []; }
}
function saveChats(c) { localStorage.setItem(CHAT_KEY, JSON.stringify(c)); }

let activeIdx = null;

function renderConvos() {
  const list = document.getElementById('convoList');
  if (!list) return;
  const chats = readChats();
  if (chats.length === 0) {
    list.innerHTML = '<li>Nenhuma conversa</li>';
  } else {
    list.innerHTML = chats.map((c, i) => `<li><button class="convoBtn" data-idx="${i}">${c.title}</button></li>`).join('');
    Array.from(document.getElementsByClassName('convoBtn')).forEach(b => {
      b.addEventListener('click', () => openConvo(Number(b.dataset.idx)));
    });
  }
}

function openConvo(idx) {
  activeIdx = idx;
  const chats = readChats();
  const chat = chats[idx];
  if (!chat) return;
  document.getElementById('chatHeader').textContent = chat.title;
  const messages = document.getElementById('messages');
  messages.innerHTML = chat.messages.map(m => `<div class="card"><small>${m.sender}</small><div style="padding-top:6px">${m.text}</div></div>`).join('');
  messages.scrollTop = messages.scrollHeight;
}

document.addEventListener('DOMContentLoaded', () => {
  const me = currentUser();
  const sendBtn = document.getElementById('sendBtn');
  const msgInput = document.getElementById('msgInput');
  const newConvo = document.getElementById('newConvo');

  renderConvos();

  if (newConvo) {
    newConvo.addEventListener('click', () => {
      const title = prompt('Nome da conversa (ex: Viagem para RJ)');
      if (!title) return;
      const chats = readChats();
      chats.push({ title, messages: [{ sender: me ? me.name : 'Convidado', text: 'Olá!' }] });
      saveChats(chats);
      renderConvos();
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const text = (msgInput.value || '').trim();
      if (!text) return alert('Digite uma mensagem');
      const chats = readChats();
      if (activeIdx === null) return alert('Selecione ou crie uma conversa');
      chats[activeIdx].messages.push({ sender: me ? me.name : 'Convidado', text });
      saveChats(chats);
      openConvo(activeIdx);
      msgInput.value = '';
    });
  }
});
