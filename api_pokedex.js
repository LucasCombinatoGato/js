const prompt = require("prompt-sync")();

async function consultarPoke() {
    try{

        let numPokedex = prompt("Esse é um buscador de pokémons!\nDiga-me um número da pokedéx que eu te direi o nome: ")
        numPokedex = numPokedex.trim();

        const url = `https://pokeapi.co/api/v2/pokemon/${numPokedex}/`

        const resposta = await fetch(url)
        const dados = await resposta.json();

        console.log(`${url}`)

        if(dados.erro) {
            console.log("CEP não encontrado");
            return;
        }

        console.log("--- DADOS DO POKÉMON ---");
        console.log("Nome: ", dados.name);
        console.log("Id: ", dados.id);
        console.log("Movimentos: ", dados.moves[0].move.name);



    } catch (erro) {
        console.log("Erro ao acessar a API");
        console.log(erro.massage);
    };
}

// async function movimentos() {
//     let numPokedex
//     const url = `https://pokeapi.co/api/v2/pokemon/${numPokedex}/`

//     json();

//     const nomeDosGolpes = pokemon.moves.map(item => item.move.name);
//     console.log("nomeDosGolpes");
// }


consultarPoke();
