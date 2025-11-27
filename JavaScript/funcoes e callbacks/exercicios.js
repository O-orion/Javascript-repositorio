// Dados Iniciais
const listaDeCodigos = ["A10", "B5", "C20", "A3"];

// 1. Função Básica: O Gerador de Mensagem.
// Crie uma função chamada 'gerarMensagem' que receba 'nome' e 'status'
// e retorne a string: "Herói [nome] está com o status: [status]."

function gerarMensagem(nome, status) {
    // RESOLVA AQUI:
    return `Herói ${nome} está com o status: ${status}.`;
}
console.log(`\n[Ex. 1] Mensagem Gerada: ${gerarMensagem("Arthas", "Pronto para a Batalha")}`);


// 2. Função de Ordem Superior: Processador de Códigos.
// Crie uma função chamada 'processarCodigos' que receba o 'array' de códigos
// e uma 'callback' (a função de transformação). A função deve retornar um
// novo Array com os códigos transformados pela callback.

function processarCodigos(array, callback) {
    // DICA: Use o método .map() internamente!
    // RESOLVA AQUI:
    return array.map(callback);
}

// 3. Função de Callback: O Transformador.
// Defina uma função de callback chamada 'adicionarPrefixo' que receba um
// código e retorne o código com o prefixo "PROCESSED-" (ex: "A10" -> "PROCESSED-A10").
// Passe esta callback para a função 'processarCodigos'.

function adicionarPrefixo(codigo) {
    // RESOLVA AQUI:
    return `PROCESSED-${codigo}`;
}

const codigosProcessados = processarCodigos(listaDeCodigos, adicionarPrefixo);
console.log(`\n[Ex. 3] Códigos Processados (Map + Callback):`);
console.log(codigosProcessados); // Resultado: ["PROCESSED-A10", "PROCESSED-B5", ...]
