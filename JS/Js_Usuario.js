function buscarCEP() {
    // Pega o valor do input CEP e remove qualquer coisa que não seja número
    let cep = document.getElementById("cep").value.replace(/\D/g, '');

    // Verifica se o CEP tem o tamanho correto
    if (cep.length !== 8) {
        if (cep.length > 0) {
            alert("CEP deve conter 8 números");
            limparCamposEndereco();
        }
        return;
    }

    // Feedback visual nos campos
    document.getElementById("rua").value = "Carregando...";
    document.getElementById("bairro").value = "Carregando...";

    // Faz a requisição à API ViaCEP
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => {
            if (!response.ok) throw new Error();
            return response.json();
        })
        .then(dados => {
            if (dados.erro) {
                alert("CEP não encontrado!");
                limparCamposEndereco();
                return;
            }

            // Preenche os campos com os dados da API
            document.getElementById("rua").value = dados.logradouro;
            document.getElementById("bairro").value = dados.bairro;
            document.getElementById("cidade").value = dados.localidade;
            document.getElementById("estado").value = dados.uf;

            // Foca automaticamente no campo Número para o usuário continuar
            document.getElementById("numero").focus();
        })
        .catch(error => {
            alert("Erro ao buscar o CEP. Verifique sua conexão.");
            limparCamposEndereco();
        });
}

function limparCamposEndereco() {
    document.getElementById("cep").value = "";
    document.getElementById("rua").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
}
