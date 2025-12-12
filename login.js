class bdUsuario {
    constructor() {
        this.chave = 'usuarios'
    }

    save(usuario) {
        let lista = JSON.parse(localStorage.getItem(this.chave)) || []
        lista.push(usuario)

        localStorage.setItem(this.chave, JSON.stringify(lista))
    }
}

let bd = new bdUsuario()

let btncadastrar = document.querySelector('button#teste')
btncadastrar.addEventListener('click', () => {
    cadastrar()
})

const cadastrar = () => {
    let email = document.querySelector('#email').value;
    let password = document.querySelector('#password').value;

    let usuario = {
        email: email,
        password: password
    }

    bd.save(usuario)
    
}

const validarLogin = () => {
  let email = document.querySelector('#email').value;
  let password = document.querySelector('#password').value;

  // Verificação: campos vazios
  if (email === "" || password === "") {
    let titulo = document.querySelector("#modalTitulo");
    let button = document.querySelector("#buttonModal");
    let descricaoModal = document.querySelector(".modal-body");

    titulo.innerHTML = "Erro no Login!";
    titulo.classList.remove("text-primary");
    titulo.classList.add("text-danger");

    descricaoModal.innerHTML = "Preencha o e-mail e a senha para continuar.";
    descricaoModal.style.margin = "10px";

    button.innerHTML = "Voltar";
    button.className = "btn btn-danger";

    $("#modalLoginDespesa").modal("show");
    return;
  }

  // Se passou na validação, redireciona
  window.location.href = "cadastro.html";
};
