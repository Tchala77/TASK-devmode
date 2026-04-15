let tarefas = [];

const form = document.getElementById("form");
const input = document.getElementById("input");
const lista = document.getElementById("lista");
const busca = document.getElementById("busca");
const limpar = document.getElementById("limpar");
const toggleDark = document.getElementById("toggleDark");

const total = document.getElementById("total");
const pendentes = document.getElementById("pendentes");
const concluidas = document.getElementById("concluidas");

// INIT
document.addEventListener("DOMContentLoaded", () => {
  carregar();
  carregarTema();
  renderizar();
});

// ADD
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (input.value.trim() === "") return;

  adicionarTarefa(input.value);
  input.value = "";
});

function adicionarTarefa(texto) {
  const nova = {
    id: Date.now(),
    texto,
    concluida: false,
  };

  tarefas.unshift(nova);
  salvar();
  renderizar();
}

// RENDER
function renderizar() {
  lista.innerHTML = "";

  const termo = busca.value.toLowerCase();

  tarefas
    .filter((t) => t.texto.toLowerCase().includes(termo))
    .forEach((tarefa) => {
      const li = document.createElement("li");

      if (tarefa.concluida) li.classList.add("done");

      li.innerHTML = `
        <span>${tarefa.texto}</span>
        <div class="task-actions">
          <button onclick="toggle(${tarefa.id})">✔</button>
          <button onclick="editar(${tarefa.id})">✏️</button>
          <button onclick="deletar(${tarefa.id})">🗑</button>
        </div>
      `;

      lista.appendChild(li);
    });

  atualizarStats();
}

// TOGGLE
function toggle(id) {
  const t = tarefas.find((t) => t.id === id);
  t.concluida = !t.concluida;
  salvar();
  renderizar();
}

// DELETE
function deletar(id) {
  if (!confirm("Tem certeza?")) return;

  tarefas = tarefas.filter((t) => t.id !== id);
  salvar();
  renderizar();
}

// EDIT
function editar(id) {
  const t = tarefas.find((t) => t.id === id);

  const novoTexto = prompt("Editar tarefa:", t.texto);

  if (!novoTexto || novoTexto.trim() === "") return;

  t.texto = novoTexto;
  salvar();
  renderizar();
}

// BUSCA
busca.addEventListener("input", renderizar);

// STATS
function atualizarStats() {
  total.textContent = tarefas.length;

  pendentes.textContent = tarefas.filter(t => !t.concluida).length;
  concluidas.textContent = tarefas.filter(t => t.concluida).length;
}

// CLEAR
limpar.addEventListener("click", () => {
  if (!confirm("Limpar concluídas?")) return;

  tarefas = tarefas.filter(t => !t.concluida);
  salvar();
  renderizar();
});

// DARK MODE
toggleDark.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const ativo = document.body.classList.contains("dark");
  localStorage.setItem("darkMode", ativo);
});

function carregarTema() {
  const dark = localStorage.getItem("darkMode");

  if (dark === "true") {
    document.body.classList.add("dark");
  }
}

// STORAGE
function salvar() {
  try {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  } catch (e) {
    console.error("Erro ao salvar", e);
  }
}

function carregar() {
  const dados = localStorage.getItem("tarefas");
  tarefas = dados ? JSON.parse(dados) : [];
}