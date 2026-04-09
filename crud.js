// Importa modulos necessários
const fs = require ("fs");  // Para leitura e gravação
const prompt = require("prompt-sync")();
function menu() {
    console.log("\nMenu de contatos");
    console.log("1. Adicionar Contato");
    console.log("2. Listar Contatos");
    console.log("3. Atualizar Contato");
    console.log("4. Excluit Contato");
    console.log("5. Sair");
}

function main(){
    do{
        menu();
        opcao = prompt("Escolha uma opção: ");
        switch(opcao){
            case"1":
                adicionar(); // Adicionar um novo contato
                break;
            case"2":
                listar(); // Chama a função listar
                break;
            case"3":
                atualizar(); // Chama a função atualizar
                break;
            case"4":
                excluir(); // Chama a função excluir
                break;
            case"5":
                console.log("Saindo do programa...")
                break;
            default:
                console.log("Opção inválida!\n      Tente novamente.");
        }
    } while (opcao !== "5");
}

// Função para ler os dados do arquivo JSON
function lerDados(){
    const dados = fs.readFileSync("contatos.json", "utf8");
    return JSON.parse(dados || "[]"); // Transforma o JSON em um array, caso o JSON esteja vazio retorna um array vazio
}

// Função para adicionar um novo contato (nome e telefone)
function adicionar(){
    const nome = prompt("Digite o nome do contato: ");
    const telefone = prompt("Digite o telefone: ");

    const contatos = lerDados();
    contatos.push({nome, telefone});
    salvarDados(contatos);
    console.log("Contato adicionado com sucesso!");
}

// Função para listar um contato (READ)
function listar(){
    const contatos = lerDados();
    console.log("Contatos: ");
    contatos.forEach((contatos, index) => {console.log(` ${index + 1}. ${contatos.nome} - ${contatos.telefone}`);
    });
}

// Função para alterar/atualizar um contato (UPDATE)
function atualizar(){
    const indexAtualizar = parseInt(prompt("Digite o número de contato a ser atualizado: ")) - 1;

    const contatos = lerDados();
    if (indexAtualizar >= 0 && indexAtualizar < contatos.lenght){
        const novoNome = prompt("Digite o nome do contato: ");
        const novoTelefone = prompt("Digite o novo telefone do contato: ");

        contatos[indexAtualizar] = {nome: novoNome, telefone: novoTelefone};
        dalvarDados(contatos);
        console.log("Contato atualizado com sucesso!");
    } else{
        console.log("Índice inválido!");
    }
}

// Funções para excluir um contato (DELETE)
function excluir() {
    const indexExcluir = parseInt(prompt("Digite o número de contato a ser excluído: ")) - 1;

    const contatos = lerDados();
    if (indexExcluir >= 0 && indexExcluir < contatos.lenght) {
        contatos.splice(indexExcluir, 1);
        salvarDados(contatos);
        console.log("Contato excluído com sucesso!");
    } else{
        console.log("Índice inválido!");
    }
}

// Função para salvar dados no arquivo JSON
function salvarDados(contatos) {
    fs.writeFileSync("contatos.JSON", JSON.stringify(contatos, null, 2));
}

// Inicia o programa
main();