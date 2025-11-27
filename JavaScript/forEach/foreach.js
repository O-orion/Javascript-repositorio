/**
 * 
 *  JAVASCRIPT: O MÉTODO .FOREACH() - O INSPETOR DE ITENS
 * 
 * O .forEach() é o método mais simples e direto para percorrer um Array.
 * Seu único propósito é **executar uma ação ou um efeito colateral** em cada
 * item do Array.
 *
 * Analogia: Pense no .forEach() como um **Inspetor de Qualidade**. Ele passa
 * por cada item na linha de produção (o Array) e, para cada um, ele realiza
 * uma verificação ou registra uma anotação, mas ele **nunca** modifica o item
 * ou cria uma nova linha de produção.
 */

// 1.  O QUE É E A SINTAXE FUNDAMENTAL

/**
 * forEach(função_callback)
 *
 * A função_callback é executada uma vez para cada elemento.
 *
 * O ponto crucial do forEach:
 *  Ele NÃO retorna um novo Array.
 *  Ele NÃO modifica o Array original.
 *  Ele é usado APENAS para EFEITOS COLATERAIS (exibir no console, enviar
 * para um banco de dados, modificar uma variável externa, etc.).
 *
 * Parâmetros da callback (o que você recebe na sua "inspeção"):
 * 1. ELEMENTO (obrigatório): O item atual do array que está sendo inspecionado.
 * 2. índice (opcional): A posição (index) do item atual.
 * 3. array (opcional): O array original.
 */

// Cenário: Uma lista de tarefas diárias em um acampamento.
const tarefas = ["limpar barracas", "coletar lenha", "preparar a janta", "vigiar"];

console.log("\n--- 1. Inspeção de Tarefas Simples ---");

// O forEach apenas itera e executa o console.log (o "efeito colateral")
tarefas.forEach((tarefa, index) => {
    // Usamos o 'index' para numerar a tarefa
    console.log(`[${index + 1}/${tarefas.length}] Tarefa Pendente: ${tarefa}`);
});

//  Se tentarmos atribuir o resultado do forEach a uma variável, ele será 'undefined'
const resultado = tarefas.forEach(() => { /* qualquer coisa */ });
console.log(`\nResultado de forEach atribuído: ${resultado} (É sempre undefined!)`);


// 2. EXIBINDO DADOS DE OBJETOS: O Relatório Detalhado

/**
 * O forEach é ideal para ler e exibir informações formatadas.
 */

// Cenário: Fichas de membros de um esquadrão, exibindo apenas os detalhes importantes.
const esquadrao = [
    { nome: "Kael", classe: "Guerreiro", status: "Pronto" },
    { nome: "Lyra", classe: "Curandeira", status: "Descansando" },
    { nome: "Zac", classe: "Ladino", status: "Em Missão" }
];

console.log("\n--- 2. Relatório de Status do Esquadrão ---");

esquadrao.forEach((membro) => {
    // Acessa as propriedades de cada objeto para exibir um status claro.
    console.log(`- ${membro.nome} (${membro.classe}): Status => ${membro.status}`);
});


// 3.  EFEITOS COLATERAIS: MODIFICANDO VARIÁVEIS EXTERNAS

/**
 * Embora o forEach não mude o Array original, ele pode ser usado para acumular
 * informações em uma variável que foi declarada **fora** dele (escopo externo).
 * Note: Para cálculos (como somar), o .reduce() é mais idiomático e seguro.
 */

// Cenário: Contar quantos membros estão "Prontos" para a próxima missão.
let prontosParaMissao = 0; // Variável externa

esquadrao.forEach((membro) => {
    if (membro.status === "Pronto") {
        prontosParaMissao++; // Incrementa a variável externa
    }
});

console.log("\n--- 3. Efeito Colateral (Contagem Externa) ---");
console.log(`Total de Membros Prontos: ${prontosParaMissao}`);
