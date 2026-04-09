const fs = require("fs");
const { devNull } = require("os");
const prompt = require('prompt-sync')();

// Menu principal
function menu() {
    console.log("MENU DE CONTATOS");
    console.log("1. Adicionar contatos");
    console.log("2. Listar contatos");
    console.log("3. Atualizar contato");
    console.log("4. Excluit contato");
    console.log("5. Sair");
}

// Escolha de grupo
function escolherGrupo() {
    console.log("\n\nTIPOS DE CONTATO")
    console.log("1. Professor");
    console.log("2. Aluno");

    const opcao = prompt("Escolha: ")

    if (opcao === "1") return "professores";
    if (opcao === "2") return "alunos";

    console.log("Opção inválida!");
    return null
}

function lerDados() {
    const dados = fs.readFileSync("contatos.json", "utf-8");
    return JSON.parse(dados);
}

function salvarDados(dados) {
    fs.writeFileSync("contatos.json", JSON.stringify(dados, null, 2));
}

function adicionar() {
    const grupo = escolherGrupo();
    if (!grupo) return; // (!grupo) == (grupo == null)

    const nome = prompt("Nome: ");
    const telefone = prompt("Telefone: ")

    const dados = lerDados();
    dados[grupo].push({nome, telefone});

    salvarDados(dados);
    console.log("Contato adicionado com sucesso! ")
}

// Função para listar um grupo
function listar() {
    const grupo = escolherGrupo();
    if (!grupo) return;

    const dados = lerDados();

    console.log(`\nListar de ${grupo.toLocaleUpperCase()}:`);
    dados[grupo].foreach((contato, index) => {
        console.log(`$index + 1}. ${contato.nome} - ${contato.telefone}`);
    })
}

// Função para atualizar
function atualizar() {
    constgrupo = escolherGrupo();
    if (!grupo) return;

    const dados = lerDados();

    const index = parseInt(propt("Número de contato: ")) - 1;
""
    if (index >= 0 && index < dados[grupo].lenght) {
        const nome = prompt ("Novo nome: ");
        const telefone = prompt("Novo telefone: ");

        dados[grupo][index] = {nome, telefone};
        salvarDados(dados);

        console.log("Contato atualizado com sucesso!")
    } else{
        console.log("Índice inválido")
    }
}

// Função para apagar um contato
function excluir() {
    
}
