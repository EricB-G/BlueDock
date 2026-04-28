let operacoes = [];

let formulario = document.getElementById("form-operacao");
formulario.addEventListener("submit", function(event) {
  event.preventDefault();
  
  let tipo = document.getElementById("tipo").value;
  let status = document.getElementById("status").value;
  let prioridade = document.getElementById("prioridade").value;
  let data = document.getElementById("data").value;
  let observacao = document.getElementById("observacao").value.trim();
  
  if (
    tipo === "" ||
    status === "" ||
    prioridade === "" ||
    data === ""
) {
    alert("Preencha todos os campos corretamente");
    return;
  }
  
  let operacao = {
    tipo: tipo,
    status: status,
    prioridade: prioridade,
    data: data,
    observacao: observacao
  };

  operacoes.push(operacao);
  console.log(operacoes);

  document.getElementById("total").textContent =
    Number(document.getElementById("total").textContent) + 1;

  if (status === "Em andamento") {
    document.getElementById("em-andamento").textContent =
      Number(document.getElementById("em-andamento").textContent) + 1;
  } else if (status === "Concluída") {
    document.getElementById("concluidas").textContent =
      Number(document.getElementById("concluidas").textContent) + 1;
  }

  let cadastradas = document.getElementById("operacoes-cadastradas");
  cadastradas.innerHTML = "";

  for (let operacao of operacoes) {
    cadastradas.innerHTML += `
    <div class="item-operacao">
      <p><strong>Tipo de operação:</strong> ${operacao.tipo}</p>
      <p><strong>Status:</strong> ${operacao.status}</p>
      <p><strong>Prioridade:</strong> ${operacao.prioridade}</p>
      <p><strong>Data:</strong> ${operacao.data}</p>
      <p><strong>Observação:</strong> ${operacao.observacao || "Sem observação"}</p>
    </div>
    `;
  }
    formulario.reset();
});