// -------------------------
// Referências aos elementos
// -------------------------
const input = document.getElementById("tarefa");
const lista = document.getElementById("lista");
const btnAdicionar = document.getElementById("btnAdicionar");

// -------------------------
// Função para adicionar tarefa
// -------------------------
function adicionar(texto) {
  const tarefa = texto || input.value; // pega texto do parâmetro ou do input

  // Validação: campo vazio ou só espaços
  if (tarefa.trim() === "") {
    alert("Digite uma tarefa válida!");
    return;
  }

  // Cria nova linha da tabela
  const linha = document.createElement("tr");

  // Coluna da tarefa
  const tdTarefa = document.createElement("td");
  tdTarefa.textContent = tarefa;

  // Coluna do botão remover
  const tdAcao = document.createElement("td");
  const botao = document.createElement("button");
  botao.textContent = "X";
  botao.className = "remover";

  // Evento para remover a linha
  botao.onclick = function() {
    this.parentNode.parentNode.remove();
  };

  tdAcao.appendChild(botao);
  linha.appendChild(tdTarefa);
  linha.appendChild(tdAcao);
  lista.appendChild(linha);

  // Limpa o campo de input
  input.value = "";
  input.focus();
}

// -------------------------
// Evento do botão "Adicionar"
// -------------------------
btnAdicionar.addEventListener("click", function() {
  adicionar();
});

// -------------------------
// Tarefas iniciais ao carregar a página
// -------------------------
const nomeIntegrante = "Luís Gustavo";
const horaCarregamento = new Date().toLocaleTimeString();
const semestreAtual = "2º Semestre";

adicionar(nomeIntegrante);
adicionar(horaCarregamento);
adicionar(semestreAtual);
