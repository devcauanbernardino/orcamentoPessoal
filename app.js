// Define a classe Despesa, que servirá como um modelo para cada despesa registrada.
class Despesa {
  // O construtor é chamado quando uma nova instância de Despesa é criada (ex: new Despesa(...)).
  constructor(ano, mes, dia, tipo, descricao, valor) {
    // Atribui os valores passados como argumentos para as propriedades do objeto.
    this.ano = ano;
    this.mes = mes;
    this.dia = dia;
    this.tipo = tipo;
    this.descricao = descricao;
    this.valor = valor;
  }

  // Método para verificar se todos os campos do objeto Despesa estão preenchidos.
  validarDados() {
    // O laço 'for...in' percorre todas as propriedades (chaves) do objeto 'this' (a instância atual da Despesa).
    for (let i in this) {
      // Verifica se o valor da propriedade atual é indefinido, uma string vazia ou nulo.
      if (this[i] == undefined || this[i] == "" || this[i] == null) {
        // Se qualquer um dos campos estiver vazio, retorna 'false', indicando que os dados são inválidos.
        return false;
      }
    }
    // Se o laço terminar sem encontrar campos vazios, retorna 'true', indicando que os dados são válidos.
    return true;
  }
}

// Define a classe Bd (Banco de Dados), que gerencia o armazenamento das despesas no localStorage.
class Bd {
  // O construtor é executado quando uma nova instância de Bd é criada (ex: new Bd()).
  constructor() {
    // Pega o item 'id' do localStorage. Este item é usado como um contador para o próximo ID de despesa.
    let id = localStorage.getItem("id");
    // Se o item 'id' não existir no localStorage (ou seja, for a primeira vez que a app é usada),
    if (id === null) {
      // define o valor inicial do 'id' como 0.
      localStorage.setItem("id", 0);
    }
  }

  // Método para obter o próximo ID disponível para uma nova despesa.
  getProximoId() {
    // Pega o valor atual do contador 'id' do localStorage.
    let proximoId = localStorage.getItem("id");
    // Converte o valor para um número inteiro e adiciona 1 para obter o próximo ID.
    return parseInt(proximoId) + 1;
  }

  // Método para salvar uma despesa no localStorage. Usa uma arrow function.
  gravar = (d) => {
    // Obtém o próximo ID que será usado para esta nova despesa.
    let id = this.getProximoId();
    // Salva o objeto de despesa (d) no localStorage. A chave é o ID e o valor é o objeto convertido para uma string JSON.
    localStorage.setItem(id, JSON.stringify(d));
    // Atualiza o contador 'id' no localStorage com o novo ID que acabamos de usar.
    localStorage.setItem("id", id);
  };

  // Método para buscar todos os registros de despesas salvos no localStorage.
  recuperarTodosRegistros() {
    // Inicializa um array vazio para armazenar as despesas recuperadas.
    let despesas = [];
    // Pega o último ID utilizado, que nos diz até onde devemos procurar.
    let id = localStorage.getItem("id");
    // Itera de 1 até o último ID registrado.
    for (let i = 1; i <= id; i++) {
      // Para cada ID (i), tenta recuperar o item correspondente do localStorage e o converte de volta de JSON para um objeto.
      let despesa = JSON.parse(localStorage.getItem(i));

      // Verifica se a despesa é nula. Isso pode acontecer se um item foi removido, deixando um "buraco" nos IDs.
      if (despesa === null) {
        // Se for nulo, pula para a próxima iteração do laço.
        continue;
      }
      // Adiciona a propriedade 'id' ao objeto despesa recuperado, para que saibamos qual é o seu ID.
      despesa.id = i;
      // Adiciona o objeto despesa (com seu ID) ao array de despesas.
      despesas.push(despesa);
    }
    // Retorna o array com todas as despesas encontradas.
    return despesas;
  }

  // Método para pesquisar despesas com base em critérios específicos.
  pesquisar(despesa) {
    // Inicializa um array vazio, que será preenchido com todos os registros.
    let despesasFiltradas = [];
    despesasFiltradas = this.recuperarTodosRegistros();

    // Filtra por ano: se um ano foi fornecido no objeto 'despesa' de pesquisa...
    if (despesa.ano != "") {
      // ...mantém no array apenas as despesas cujo ano corresponde ao critério.
      despesasFiltradas = despesasFiltradas.filter((d) => d.ano == despesa.ano);
    }

    // Filtra por mês: se um mês foi fornecido...
    if (despesa.mes != "") {
      // ...mantém no array apenas as despesas cujo mês corresponde.
      despesasFiltradas = despesasFiltradas.filter((d) => d.mes == despesa.mes);
    }

    // Filtra por dia: se um dia foi fornecido...
    if (despesa.dia != "") {
      // ...mantém no array apenas as despesas cujo dia corresponde.
      despesasFiltradas = despesasFiltradas.filter((d) => d.dia == despesa.dia);
    }

    // Filtra por tipo: se um tipo foi fornecido...
    if (despesa.tipo != "") {
      // ...mantém no array apenas as despesas cujo tipo corresponde.
      despesasFiltradas = despesasFiltradas.filter(
        (d) => d.tipo == despesa.tipo
      );
    }

    // Filtra por descrição: se uma descrição foi fornecida...
    if (despesa.descricao != "") {
      // ...mantém no array apenas as despesas cuja descrição corresponde.
      despesasFiltradas = despesasFiltradas.filter(
        (d) => d.descricao == despesa.descricao
      );
    }

    // Filtra por valor: se um valor foi fornecido...
    if (despesa.valor != "") {
      // ...mantém no array apenas as despesas cujo valor corresponde.
      despesasFiltradas = despesasFiltradas.filter(
        (d) => d.valor == despesa.valor
      );
    }
    // Retorna o array com as despesas que passaram por todos os filtros.
    return despesasFiltradas;
  }

  // Método para remover uma despesa do localStorage com base no seu ID.
  remover(id) {
    localStorage.removeItem(id);
  }
}

// Cria uma instância global da classe Bd, que será usada por outras funções.
let bd = new Bd();

// Função para cadastrar uma nova despesa, geralmente chamada por um botão no HTML.
const cadastrarDespesa = () => {
  // Seleciona os elementos do formulário no HTML pelos seus IDs.
  let ano = document.querySelector("select#ano");
  let mes = document.querySelector("select#mes");
  let dia = document.querySelector("input#dia");
  let tipo = document.querySelector("select#tipo");
  let descricao = document.querySelector("input#descricao");
  let valor = document.querySelector("input#valor");
  let diaNum = Number(dia.value);

  if (dia.value.includes(".")) {
    let titulo = document.querySelector("h1#modalTitulo");
    let button = document.querySelector("button#buttonModal");
    let descricaoModal = document.querySelector("div.modal-body");

    titulo.innerHTML = "Erro no dia";
    descricaoModal.innerHTML = "O dia não pode conter número decimal.";
    button.innerHTML = "Corrigir";
    titulo.classList.add("text-danger");
    button.classList.add("btn-danger");

    $("#modalResgistraDespesa").modal("show");

    dia.value = dia.value.replace(/\./g, "");
    return;
  }

  if (diaNum < 0 || diaNum > 31) {
    let titulo = document.querySelector("h1#modalTitulo");
    let button = document.querySelector("button#buttonModal");
    let descricaoModal = document.querySelector("div.modal-body");

    titulo.innerHTML = "Erro no dia";
    descricaoModal.innerHTML = "O dia deve estar entre 1 e 31.";
    button.innerHTML = "Corrigir";
    titulo.classList.add("text-danger");
    button.classList.add("btn-danger");

    $("#modalResgistraDespesa").modal("show");
    return;
  }

  // Verificação especial para Fevereiro
  if (mes.value == "2") {
    if (diaNum < 1 || diaNum > 28) {
      let titulo = document.querySelector("h1#modalTitulo");
      let button = document.querySelector("button#buttonModal");
      let descricaoModal = document.querySelector("div.modal-body");

      titulo.innerHTML = "Erro no dia";
      descricaoModal.innerHTML = "Fevereiro só pode ter dias entre 1 e 28.";
      button.innerHTML = "Corrigir";
      titulo.classList.add("text-danger");
      button.classList.add("btn-danger");

      $("#modalResgistraDespesa").modal("show");
      return;
    }
  }

  // Cria uma nova instância da classe Despesa com os valores obtidos dos campos do formulário.
  let despesa = new Despesa(
    ano.value,
    mes.value,
    dia.value,
    tipo.value,
    descricao.value,
    valor.value
  );

  // Valida os dados da despesa recém-criada.
  if (despesa.validarDados()) {
    // Se os dados forem válidos, chama o método 'gravar' da instância 'bd' para salvar a despesa.
    bd.gravar(despesa);

    // Seleciona os elementos do modal de feedback.
    let titulo = document.querySelector("h1#modalTitulo");
    let button = document.querySelector("button#buttonModal");
    let descricaoModal = document.querySelector("div.modal-body");

    // Limpa os campos do formulário para a próxima entrada.
    ano.value = "";
    mes.value = "";
    dia.value = "";
    tipo.value = "";
    descricao.value = "";
    valor.value = "";

    // Configura o modal para exibir uma mensagem de sucesso.
    descricaoModal.innerHTML = "Despesa foi cadastrada com sucesso";
    titulo.innerHTML = "Registro inserido com sucesso!";
    titulo.classList.add("text-success");
    button.classList.add("btn-success");
    button.innerHTML = "Voltar";

    // Garante que as classes de erro sejam removidas, caso tenham sido adicionadas anteriormente.
    titulo.classList.remove("text-danger");
    button.classList.remove("btn-danger");
    // Usa jQuery para exibir o modal.
    $("#modalResgistraDespesa").modal("show");
  } else {
    // Se os dados forem inválidos...
    // Seleciona os elementos do modal de feedback.
    let titulo = document.querySelector("h1#modalTitulo");
    let button = document.querySelector("button#buttonModal");
    let descricaoModal = document.querySelector("div.modal-body");

    // Configura o modal para exibir uma mensagem de erro.
    descricaoModal.innerHTML =
      "Erro na gravação, verifique se todos os campos foram preenchidos corretamente";
    button.innerHTML = "Voltar e corrigir";
    button.classList.add("btn-danger");
    titulo.innerHTML = "Erro na Gravação!";
    titulo.classList.add("text-danger");
    // Usa jQuery para exibir o modal.
    $("#modalResgistraDespesa").modal("show");
  }
};

// Função para carregar e exibir a lista de despesas em uma tabela no HTML.
// 'despesas' é o array de despesas a ser exibido, e 'filtro' indica se a lista é resultado de uma pesquisa.
const carregaListaDespesas = (despesas = [], filtro = false) => {
  // Se o array de despesas estiver vazio e não for resultado de um filtro, busca todos os registros.
  if (despesas.length == 0 && filtro == false) {
    despesas = bd.recuperarTodosRegistros();
  }

  // Seleciona o corpo (tbody) da tabela no HTML.
  let tBody = document.querySelector("tbody#listaDespesas");
  // Limpa o conteúdo atual da tabela para evitar duplicatas ao recarregar.
  tBody.innerHTML = "";

  // Itera sobre cada objeto 'd' (despesa) no array 'despesas'.
  despesas.forEach((d) => {
    // Insere uma nova linha (<tr>) no final do tbody.
    let linha = tBody.insertRow();

    // Insere as células (<td>) na linha e preenche com os dados da despesa.
    // Célula 0: Data formatada.
    linha.insertCell(0).innerHTML = `${d.dia} / ${d.mes} / ${d.ano}`;

    // Converte o valor numérico do tipo para uma string descritiva.
    switch (d.tipo) {
      case "1":
        d.tipo = "Alimentação";
        break;
      case "2":
        d.tipo = "Educação";
        break;
      case "3":
        d.tipo = "Lazer";
        break;
      case "4":
        d.tipo = "Saúde";
        break;
      case "5":
        d.tipo = "Transporte";
        break;
    }
    // Célula 1: Tipo da despesa (já convertido para texto).
    linha.insertCell(1).innerHTML = `${d.tipo}`;
    // Célula 2: Descrição da despesa.
    linha.insertCell(2).innerHTML = `${d.descricao}`;
    // Célula 3: Valor da despesa.
    linha.insertCell(3).innerHTML = `${d.valor}`;

    // Cria um elemento <button> para a exclusão da despesa.
    let btn = document.createElement("button");
    // Adiciona classes CSS (Bootstrap) para estilizar o botão.
    btn.classList.add("btn", "btn-danger");
    // Define o ícone do botão (usando Font Awesome).
    btn.innerHTML = '<i class="fas fa-times"></i>';
    // Define um ID único para o botão, baseado no ID da despesa, para facilitar a identificação.
    btn.id = `id_despesa_${d.id}`;
    // Define a função que será executada quando o botão for clicado.
    btn.onclick = function () {
      // Extrai o número do ID a partir do ID do botão (ex: 'id_despesa_7' -> '7').
      let id = this.id.replace("id_despesa_", "");
      let titulo = document.querySelector("h1#modalTitulo2");
      let button = document.querySelector("button#buttonModal2");
      let descricaoModal = document.querySelector("div.modal-body2");
      let buttonV = document.querySelector("button#buttonModal3");

      titulo.innerHTML = "Confirmar Remoção";
      titulo.classList.add("text-primary");
      descricaoModal.innerHTML = "Tem certeza que deseja remover esta despesa?";
      descricaoModal.style.margin = "10px";
      button.innerHTML = "Confirmar";
      button.classList.add("btn", "btn-primary");

      buttonV.innerHTML = "Voltar";
      buttonV.classList.add("btn", "btn-primary");

      button.onclick = function () {
        bd.remover(id);
        window.location.reload();
      };

      $("#modalRemoveDespesa").modal("show");
    };
    // Adiciona o botão de exclusão à última célula (célula 4) da linha.
    linha.insertCell(4).append(btn);
  });
};

// Função para pesquisar despesas, geralmente chamada por um botão na página de consulta.
const pesquisarDespesa = () => {
  // Pega os valores dos campos de filtro do formulário.
  let ano = document.querySelector("select#ano").value;
  let mes = document.querySelector("select#mes").value;
  let dia = document.querySelector("input#dia").value;
  let tipo = document.querySelector("select#tipo").value;
  let descricao = document.querySelector("input#descricao").value;
  let valor = document.querySelector("input#valor").value;

  // Cria um objeto Despesa com os critérios de pesquisa.
  let despesa = new Despesa(ano, mes, dia, tipo, descricao, valor);

  // Chama o método 'pesquisar' da instância 'bd' para obter as despesas filtradas.
  let despesas = bd.pesquisar(despesa);

  // Seleciona o corpo da tabela.
  let tBody = document.querySelector("tbody#listaDespesas");
  // Limpa o conteúdo atual da tabela.
  tBody.innerHTML = "";

  // Chama a função 'carregaListaDespesas', passando o array de despesas filtradas e o indicador 'true'.
  carregaListaDespesas(despesas, true);
};

//Codigo para formatação para real
let input$ = document.querySelector("input#valor");

input$.addEventListener("input", () => {
  let v = input$.value.replace(/\D/g, "");

  v = (v / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  input$.value = v;
});

function link() {
  window.location.href = "cadastro.html";
}
