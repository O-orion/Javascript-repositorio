/**
 * 
 * JAVASCRIPT: O MÉTODO .FILTER()
 * 
 *
 * O .filter() é a ferramenta do Array ideal para selecionar um subconjunto
 * de elementos de um Array, criando um novo Array que contém apenas os itens
 * que atendem a uma condição específica.
 *
 * Pense no .filter() como uma **PeneirRaa Mágica**. Você joga todos
 * os itens (o Array original) nela, e a peneira só deixa passar os itens
 * que satisfazem o "tamanho" ou o "formato" definido (a condição de teste).
 */

// 1. O QUE É E A SINTAXE FUNDAMENTAL

/**
 * filter(função_callback)
 *
 * A função_callback é executada uma vez para cada elemento do Array.
 *
 * O ponto crucial do filter:
 * 1. A callback DEVE retornar um valor Booleano (true ou false).
 * 2. Se retornar TRUE, o elemento é INCLUÍDO no novo Array.
 * 3. Se retornar FALSE, o elemento é DESCARTADO.
 * 4. Ele SEMPRE retorna um NOVO Array.
 * 5. O novo Array pode ter o mesmo tamanho ou ser MENOR que o original.
 * 6. Ele NÃO altera o Array original.
 *
 * Parâmetros da callback:
 * 1. ELEMENTO (obrigatório): O item atual que está sendo testado.
 * 2. índice (opcional): A posição do item.
 * 3. array (opcional): O array original.
 */

// Cenário: Uma lista de pontuações de batalha.
const pontuacoes = [15, 8, 45, 12, 30, 7];

// Objetivo: Encontrar apenas as pontuações consideradas "Altas" (maior que 20).
const pontuacoesAltas = pontuacoes.filter((ponto) => {
    // A condição de teste retorna TRUE ou FALSE
    return ponto > 20;
});

console.log("\n--- 1. Pontuação Seletiva (Condição Simples) ---");
console.log(`Pontuações Originais: ${pontuacoes}`);
console.log(`Pontuações Altas (Novo Array): ${pontuacoesAltas}`);
console.log(`Tamanho do Array Original: ${pontuacoes.length}`);
console.log(`Tamanho do Novo Array: ${pontuacoesAltas.length}`);
// Resultado: [45, 30]


// 2. FILTRANDO OBJETOS: A Seleção de Pessoal

/**
 * O filter é incrivelmente útil para selecionar Objetos inteiros de um Array
 * que correspondam a critérios complexos.
 */

// Cenário: Status dos trabalhadores de uma Guilda.
const guildMembros = [
    { nome: "Tidus", ocupacao: "Ferreiro", status: "Trabalhando" },
    { nome: "Yuna", ocupacao: "Curandeira", status: "Descansando" },
    { nome: "Auron", ocupacao: "Ferreiro", status: "Em Missão" },
    { nome: "Rikku", ocupacao: "Curandeira", status: "Trabalhando" }
];

// Objetivo: Criar uma lista APENAS dos membros que são "Ferreiro" E estão "Trabalhando".

const ferreirosAtivos = guildMembros.filter((membro) => {
    const isFerreiro = membro.ocupacao === "Ferreiro";
    const isAtivo = membro.status === "Trabalhando";

    // O elemento SÓ será incluído se AMBAS as condições forem verdadeiras.
    return isFerreiro && isAtivo;
});

console.log("\n--- 2. Seleção de Membros (Filtro por Propriedades) ---");
console.log(`Total de Membros: ${guildMembros.length}`);
console.log(`Ferreiros Ativos Encontrados: ${ferreirosAtivos.map(m => m.nome)}`);
// Resultado: [ { nome: "Tidus", ... } ]

// 3. REMOVENDO INDESEJADOS: O Filtro Negativo

/**
 * Podemos usar a negação (!) no retorno do filter para criar um Array
 * de itens que NÃO queremos.
 */

// Cenário: Remover itens "Quebrados" do inventário.
const inventario = ["poção", "escudo", "escudo quebrado", "amuleto", "poção quebrada"];

// Objetivo: Criar um Array apenas com itens FUNCIONANDO.
const itensFuncionais = inventario.filter((item) => {
    // Retorna TRUE se a string NÃO incluir "quebrado"
    return !item.includes("quebrado");
});

console.log("\n--- 3. Remoção de Indesejados (Filtro Negativo) ---");
console.log(`Inventário Original: ${inventario}`);
console.log(`Itens Funcionais: ${itensFuncionais}`);
// Resultado: ["poção", "escudo", "amuleto"]
