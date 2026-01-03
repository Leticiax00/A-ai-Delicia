const STORAGE = {
  ITEM: 'itemSelecionado',
  ACOMP: 'acompanhamentos',
  COBS: 'coberturas'
};

const CONFIG = {
  acompanhamentos: {
    storage: STORAGE.ACOMP,
    limite: 6,
    container: 'acompanhamentoADD',
    mensagem: 'Máximo de 6 acompanhamentos.'
  },
  coberturas: {
    storage: STORAGE.COBS,
    limite: 1,
    container: 'coberturaADD',
    mensagem: 'No máximo uma cobertura.'
  }
};

function SelectItem(nomeItem) {
  document.querySelectorAll('.menu-item')
    .forEach(item => item.classList.remove('selected'));

  const botao = event.target.closest('.menu-item');
  botao.classList.add('selected');

  sessionStorage.setItem(STORAGE.ITEM, nomeItem);
  alert(`Item escolhido: ${nomeItem}`);

  window.location.href = "catalogo.html";
}

function addAcompanhamento(nome) {
  adicionarItem('acompanhamentos', nome);
}

function addCobertura(nome) {
  adicionarItem('coberturas', nome);
}

function adicionarItem(tipo, nome) {
  if (!nome || !CONFIG[tipo]) return;

  const { storage, limite, mensagem } = CONFIG[tipo];
  const lista = JSON.parse(sessionStorage.getItem(storage)) || [];

  if (lista.length >= limite) {
    alert(mensagem);
    return;
  }

  lista.push(nome);
  sessionStorage.setItem(storage, JSON.stringify(lista));


  renderizarLista(tipo);
}

function renderizarLista(tipo) {
  const { storage, container } = CONFIG[tipo];
  const lista = JSON.parse(sessionStorage.getItem(storage)) || [];

  const ul = document.getElementById(container);
  if (!ul) return;

  ul.innerHTML = "";

  lista.forEach((nome, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${nome}
      <button onclick="removerItem('${tipo}', ${index})">❌</button>
    `;
    ul.appendChild(li);
  });
}

function removerItem(tipo, index) {
  const { storage } = CONFIG[tipo];
  const lista = JSON.parse(sessionStorage.getItem(storage)) || [];

  lista.splice(index, 1);
  sessionStorage.setItem(storage, JSON.stringify(lista));

  renderizarLista(tipo);
}


function removerItemSelecionado() {
  sessionStorage.clear();
  renderizarItem();
  Object.keys(CONFIG).forEach(renderizarLista);
}

/* Renderiza item principal */
function renderizarItem() {
  const el = document.getElementById('itemSelecionado');
  if (!el) return;

  el.textContent =
    sessionStorage.getItem(STORAGE.ITEM) || "Nenhum item selecionado";
}

/* WhatsApp */
function EnviarMensagem() {
  const telefone = "5584994259165";

  const item = sessionStorage.getItem(STORAGE.ITEM);
  const acompanhamentos = JSON.parse(sessionStorage.getItem(STORAGE.ACOMP)) || [];
  const coberturas = JSON.parse(sessionStorage.getItem(STORAGE.COBS)) || [];

  if (!item) {
    alert("Selecione um item primeiro.");
    return;
  }

  let msg = `Olá! Gostaria de comprar:\n\n🍧 *${item}*\n`;

  if (acompanhamentos.length) {
    msg += `\n*Acompanhamentos:*\n- ${acompanhamentos.join('\n- ')}`;
  }

  if (coberturas.length) {
    msg += `\n\n*Cobertura:*\n- ${coberturas.join('\n- ')}`;
  }

  window.open(
    `https://wa.me/${telefone}?text=${encodeURIComponent(msg)}`,
    '_blank'
  );
}

/**************************
 * INIT
 **************************/
document.addEventListener("DOMContentLoaded", () => {
  renderizarItem();
  Object.keys(CONFIG).forEach(renderizarLista);
});

function mostrarToast(msg) {
  const toastEl = document.getElementById('liveToast');
  toastEl.querySelector('.toast-body').innerText = msg;
  new bootstrap.Toast(toastEl).show();
}

