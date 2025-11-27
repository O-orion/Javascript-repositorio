/**
 * 
 *  JAVASCRIPT: O MÉTODO .MAP() 
 * 
 *
 * O .map() é uma das ferramentas mais usadas em JavaScript. Ele permite
 * transformar um Array em outro, item por item, seguindo uma regra específica,
 * sem nunca tocar no Array original.
 *
 * Pense no .map() como uma linha de produção automatizada:
 * 1. Você insere a "Matéria-Prima" (o Array original).
 * 2. A "Máquina" (a função de callback) processa cada peça.
 * 3. O resultado é uma "Cópia Exata", mas com os itens "Transformados",
 * em uma nova caixa (o novo Array).
 */

// 1.  O QUE É E A SINTAXE FUNDAMENTAL

/**
 * map(função_callback)
 *
 * A função_callback é executada uma vez para cada elemento do Array.
 * O valor RETORNADO pela função_callback se torna o elemento correspondente
 * no NOVO ARRAY.
 *
 * Parâmetros da callback (o que você recebe na sua "máquina"):
 * 1. ELEMENTO (obrigatório): O item atual do array que está sendo processado.
 * 2. índice (opcional): A posição (index) do item atual.
 * 3. array (opcional): O array original.
 */

// Cenário: Uma lista de preços de itens de mercado.
const precosEmMoedas = [10, 25, 40, 5];

// Objetivo: Converter todos os preços para o câmbio de Diamantes (Moeda / 5)

const precosEmDiamantes = precosEmMoedas.map((precoAtual) => {
    // 1. A função pega o precoAtual (ex: 10)
    // 2. Transforma (divide por 5)
    // 3. RETORNA o novo valor (2)
    return precoAtual / 5;
});

console.log("\n--- 1. Conversão de Moeda (Transformação Simples) ---");
console.log(`Preços em Moedas (Original): ${precosEmMoedas}`);
console.log(`Preços em Diamantes (Novo Array): ${precosEmDiamantes}`);
console.log(`O Array original MANTÉM-SE: ${precosEmMoedas}`); // Prova de imutabilidade.


// 2. EXTRAÇÃO DE DADOS: O Relatório Rápido

/**
 * O map é perfeito para extrair uma lista de propriedades de um Array de Objetos.
 * Exemplo: Temos a ficha completa de cada aventureiro, mas só queremos uma lista
 * simples com os seus nomes.
 */

// Cenário: Fichas de Heróis (Array de Objetos)
const herois = [
    { nome: "Elara", classe: "Arqueira", nível: 5 },
    { nome: "Borin", classe: "Guerreiro", nível: 8 },
    { nome: "Sasha", classe: "Feiticeira", nível: 12 }
];

// Objetivo: Criar uma lista (Array) contendo APENAS os nomes dos heróis.
const listaDeNomes = herois.map((heroi) => {
    // Acessamos a propriedade 'nome' de cada objeto.
    return heroi.nome;
});

console.log("\n--- 2. Extração de Dados (Objetos para Array Simples) ---");
console.log(`Lista de Nomes: ${listaDeNomes}`);
// Resultado: ["Elara", "Borin", "Sasha"]


// 3.  MODIFICANDO OBJETOS: Adicionando uma Nova Chave

/**
 * Para modificar um Array de Objetos, é crucial retornar um NOVO objeto em
 * cada iteração.
 * 1. Crie uma cópia do objeto atual (`{...objetoAtual}`).
 * 2. Adicione ou altere as propriedades desejadas.
 * 3. Retorne a cópia modificada.
 */

// Cenário: Aplicar um bônus de XP de 10% a todos os heróis.

const heroisComBonus = herois.map((heroi) => {
    // 1. Cópia do objeto original para não alterar 'herois'
    const novoHeroi = { ...heroi };

    // 2. Adiciona a nova propriedade
    novoHeroi.xpBonus = heroi.nível * 10;

    // 3. Retorna o novo objeto
    return novoHeroi;
});

console.log("\n--- 3. Modificação de Objetos (Adicionando Propriedade) ---");
console.log("Herói Original (nível):", herois[0].nível); // Continua 5
console.log("Herói com Bônus (xpBonus):", heroisComBonus[0].xpBonus); // Agora tem 50
// console.log(heroisComBonus); // Mostrará todos os objetos modificados.


// 4. MAP COM ÍNDICE: A Posição na Linha de Produção

// Cenário: Numerar os itens para um relatório.

const missoes = ["Floresta Proibida", "Torre Esquecida", "Caverna do Dragão"];

const relatorioNumerado = missoes.map((missao, index) => {
    // O 'index' nos dá a posição (0, 1, 2...)
    return `[${index + 1}] Missão: ${missao}`;
});

console.log("\n--- 4. Map com Índice (Numerando) ---");
console.log(relatorioNumerado); // Resultado: [" [1] Missão: Floresta Proibida", ...]
