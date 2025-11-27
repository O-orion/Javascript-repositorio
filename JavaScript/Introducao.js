/**
 * JAVASCRIPT ESSENCIAL
 * 
 * Este arquivo serve como um guia didático para os conceitos fundamentais
 * do JavaScript. Use-o para aprender, testar e praticar!
 *
 * Cenário Principal: Gerenciamento de um Acampamento de Aventureiros.
 */


// 1.  VARIÁVEIS: A GESTÃO DE RECURSOS (const vs. let)

// const: Para valores que NÃO MUDAM (imutáveis, constantes).
//  O Nome do Acampamento é fixo.
const NOME_ACAMPAMENTO = "Pico da Esperança";

// let: Para valores que PODEM MUDAR (mutáveis).
// O contador de dias aumenta.
let diasAcampamento = 1;

console.log(`\n--- 1. Variáveis ---`);
console.log(`Acampamento: ${NOME_ACAMPAMENTO}`);
console.log(`Dia Inicial: ${diasAcampamento}`);

// Exemplo de reatribuição com 'let'
diasAcampamento = diasAcampamento + 1;
console.log(`Dia Atualizado (let): ${diasAcampamento}`);

// Exemplo de erro (comentado): Tentar reatribuir 'const' resultaria em erro.
// NOME_ACAMPAMENTO = "Novo Pico";  Isso causaria um erro de TypeError.


// 2.  ESTRUTURAS DE DADOS: O INVENTÁRIO ORGANIZADO (Array e Object)

// ARRAY: Uma lista ordenada (acessada por índice: 0, 1, 2...)
// Analogia: Uma lista de participantes.
const participantes = ["Elara", "Gimli", "Legolas", "Frodo"];

// OBJECT: Uma coleção de dados em pares chave: valor.
// Analogia: A ficha de um item no inventário.
const itemLendário = {
    nome: "Capa da Invisibilidade",
    peso: 0.5,
    raro: true,
    habilidades: ["furtividade", "dissimulação"] // Arrays podem estar em Objects
};

console.log(`\n--- 2. Estruturas de Dados ---`);
console.log(`Primeiro Participante (Array[0]): ${participantes[0]}`);
console.log(`Nome do Item (Object.nome): ${itemLendário.nome}`);

// Adicionar item ao final do Array (push)
participantes.push("Lyrol Jenkisss");
console.log(`Participantes após 'push': ${participantes.length} membros.`); // O Array mudou


// 3.  ITERAÇÃO E MANIPULAÇÃO DE DADOS (for, forEach, map, filter, reduce)

const pontosDano = [5, 12, 3, 20];

console.log(`\n--- 3. Iteração e Manipulação ---`);

// A. for: O contador (Quando você sabe quantas vezes repetir)
console.log(`\n-> Loop FOR (Contador de Dias):`);
for (let i = 1; i <= 3; i++) {
    console.log(`- Dia ${i} de patrulha concluído.`);
}

// B. forEach: A checagem (Apenas executa uma função para cada item)
console.log(`\n-> FOREACH (Checando Danos):`);
pontosDano.forEach(dano => {
    console.log(`- Dano causado: ${dano}`);
});

// C. map: A transformação (Cria um NOVO array transformado)
// Cenário: Aumentar todos os danos em 20%.
const danosAumentados = pontosDano.map(dano => dano * 1.2);
console.log(`\n-> MAP (Danos Aumentados em 20%): ${danosAumentados}`);

// D. filter: A peneira (Cria um NOVO array com itens que passam no teste)
// Cenário: Encontrar ataques críticos (dano > 10).
const ataquesCriticos = pontosDano.filter(dano => dano > 10);
console.log(`\n-> FILTER (Ataques Críticos > 10): ${ataquesCriticos}`);

// E. reduce: A soma (Reduz o array a um ÚNICO valor)
// Cenário: Calcular o dano total.
const danoTotal = pontosDano.reduce((acumulador, danoAtual) => {
    return acumulador + danoAtual;
}, 0); // O '0' é o valor inicial do acumulador.
console.log(`\n-> REDUCE (Dano Total): ${danoTotal}`);


// 4.  MÉTODOS DE MANIPULAÇÃO FINA (split, slice, splice, find, ...)

const inventario = ["poção", "espada", "escudo", "poção grande", "amuleto"];
const mensagemSecreta = "Portal.Ativado! Local:Montanha.Proibida";

console.log(`\n--- 4. Métodos de Manipulação Fina ---`);

// A. find: Encontrar o PRIMEIRO elemento que satisfaz a condição
const primeiroEscudo = inventario.find(item => item === "escudo");
console.log(`\n-> FIND (Primeiro Escudo): ${primeiroEscudo}`);

// B. findIndex: Encontrar a POSIÇÃO (índice) do primeiro elemento
const indicePocaoGrande = inventario.findIndex(item => item === "poção grande");
console.log(`\n-> FINDINDEX (Índice da Poção Grande): ${indicePocaoGrande}`);

// C. slice: FATIAR (Copia uma porção do array, NÃO muda o original)
const primeirosItens = inventario.slice(0, 2); // Copia da posição 0 até (mas não incluindo) 2
console.log(`\n-> SLICE (Cópia dos 2 Primeiros): ${primeirosItens}`);
console.log(`   Inventário Original AINDA é: ${inventario}`);

// D. splice: CIRURGIA (Muda o array ORIGINAL, removendo/adicionando)
// Parâmetros: (posição inicial, quantos remover, [itens para adicionar])
inventario.splice(indicePocaoGrande, 1, "poção lendária"); // Substitui a 'poção grande' pela 'poção lendária'
console.log(`\n-> SPLICE (Substituição de Item): ${inventario}`);

// E. split: DIVIDIR STRING em ARRAY
// Cenário: Separar a mensagem secreta usando o ponto (.) como delimitador.
const partesMensagem = mensagemSecreta.split(".");
console.log(`\n-> SPLIT (Mensagem Separada): ${partesMensagem}`);

// F. replace: SUBSTITUIR (Muda uma parte da string, NÃO altera a string original)
// Cenário: Corrigir o nome do local.
const mensagemCorrigida = mensagemSecreta.replace("Montanha.Proibida", "Montanha.Sagrada");
console.log(`\n-> REPLACE (Local Corrigido): ${mensagemCorrigida}`);
