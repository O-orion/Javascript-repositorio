/**
 * 
 *  REDUCE: O MESTRE DE OBRAS
 * 
 *
 * O método .reduce() é a ferramenta mais poderosa para processar um Array
 * e transformá-lo em UM ÚNICO VALOR (seja um número, uma string, ou até
 * mesmo um novo objeto ou array complexo).
 *
 *  Pensamos no reduce como "Diminuir" ou "Reduzir" uma coleção de
 * itens (o Array) a um único resultado (o Tesouro Final).
 */

// 1. O QUE É E COMO FUNCIONA O REDUCE

/**
 * .reduce(função_callback, valor_inicial)
 *
 * A função_callback recebe QUATRO parâmetros, mas focaremos nos dois principais:
 *
 * 1. ACUMULADOR (acumulador): O resultado que está sendo "construído" ou "acumulado".
 * É o resultado da função na iteração anterior.
 *
 * 2. VALOR ATUAL (valorAtual): O item do Array que está sendo processado na iteração atual.
 *
 * 3. Índice (opcional): A posição do valorAtual.
 * 4. Array (opcional): O array original.
 */

// Cenário: Somar todo o Ouro de uma Missão
const ouroEncontrado = [50, 10, 75, 5];

// A função de callback 'somaOuro' será executada para cada item do array.
const totalOuro = ouroEncontrado.reduce((acumulador, valorAtual) => {
    // A cada passo, o acumulador recebe o resultado da soma.
    return acumulador + valorAtual;
}, 0); // <-- O '0' é o VALOR INICIAL do acumulador.

console.log("\n--- 1. Soma de Tesouro Simples ---");
console.log(`Ouro Encontrado: ${ouroEncontrado}`);
console.log(`Ouro Total (reduce): ${totalOuro}`);
/*
 * O processo mental do Reduce:
 * 1. Início: acumulador = 0, valorAtual = 50. Novo acumulador = 50.
 * 2. Próximo: acumulador = 50, valorAtual = 10. Novo acumulador = 60.
 * 3. Próximo: acumulador = 60, valorAtual = 75. Novo acumulador = 135.
 * 4. Último: acumulador = 135, valorAtual = 5. Novo acumulador = 140.
 * Resultado Final: 140
 */


// 2.  REDUCE PARA ALÉM DA SOMA: Contando e Organizando

/**
 * O reduce não precisa retornar um número. Ele pode retornar qualquer coisa:
 * um Array, um Objeto, ou uma String.
 */

// Cenário: Contar a Frequência de Tipos de Gemas (Retornando um Objeto)
const gemas = ["rubi", "safira", "rubi", "esmeralda", "safira", "rubi"];

const contagemGemass = gemas.reduce((contagem, gemaAtual) => {
    // Se a gema já existe no objeto 'contagem', incrementa o contador.
    if (contagem[gemaAtual]) {
        contagem[gemaAtual] += 1;
    } else {
        // Se a gema é nova, inicia o contador em 1.
        contagem[gemaAtual] = 1;
    }
    return contagem; // O acumulador AGORA é o Objeto contagem
}, {}); // <-- O '{}' é o VALOR INICIAL (um Objeto vazio).

console.log("\n--- 2. Contagem de Gemas (Reduce para Objeto) ---");
console.log("Inventário de Gemas:", gemas);
console.log("Contagem Final:", contagemGemass);


// 3. ⚔️ REDUCE COM OBJETOS COMPLEXOS: Calculando o Peso Total

// Cenário: Calcular o Peso Total dos Itens em uma Mochila
const itensMochila = [
    { nome: "Espada", peso: 3.5, valor: 100 },
    { nome: "Escudo", peso: 4.0, valor: 150 },
    { nome: "Poção", peso: 0.5, valor: 20 },
    { nome: "Ração", peso: 1.0, valor: 5 }
];

const pesoTotalMochila = itensMochila.reduce((pesoAcumulado, itemAtual) => {
    // Acessamos a propriedade 'peso' de cada objeto (itemAtual)
    return pesoAcumulado + itemAtual.peso;
}, 0);

console.log("\n--- 3. Peso Total da Mochila ---");
console.log("Itens:", itensMochila.map(item => `${item.nome} (${item.peso}kg)`));
console.log(`Peso Total (em kg): ${pesoTotalMochila.toFixed(1)}`);


// 4. EXEMPLO REAL: Juntando o que sobrou (Reduce para String)

// Cenário: Criar um registro de log a partir de uma lista de eventos.
const eventos = ["Início da Jornada", "Encontro com Dragão", "Batalha Vencida", "Acampamento Montado"];

// O reduce pode ser usado para concatenar strings.
const logDaJornada = eventos.reduce((logAcumulado, eventoAtual) => {
    // Adiciona o novo evento com um separador e quebra de linha.
    return `${logAcumulado}\n[LOG] - ${eventoAtual}.`;
}, "--- REGISTRO DE EVENTOS DA AVENTURA ---"); // O valor inicial AGORA é uma String.

console.log("\n--- 4. Log da Jornada (Reduce para String) ---");
console.log(logDaJornada);

