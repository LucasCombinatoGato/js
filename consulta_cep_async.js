const prompt = require("prompt-sync")();

async function consultaCEP() {
    try{
        // 1. Solicita o CEP
        // 2. Monta URL
        // 3. Faz a requisição HTTP(GET)
        // 4. Retorna a resposta

        // Recebe o CEP do usuário
        let cep = prompt("Digite o CEP (somente números): ");
        cep = cep.trim();

        const url = `http://viacep.com.br/ws/${cep}/json`;

        const resposta = await fetch(url);
        const dados = await resposta.json();

        if(dados.erro) {
            console.log("CEP não encontrado");
            return;
        }

        // Exibe os daodos do CEP
        console.log("---DADOS DO CEP---");
        console.log("CEP: ", dados.cep);
        console.log("Logradouro: ", dados.logradouro);
        console.log("Bairro: ", dados.bairro);
        console.log("Cidade", dados.localidade);
        console.log("UF: ", dados.uf);
    } catch (erro) {
        console.log("Erro ao acessar a API");
        console.log(erro.message);
    };
}
consultaCEP();