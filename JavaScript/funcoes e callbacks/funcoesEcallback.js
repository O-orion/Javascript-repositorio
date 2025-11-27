/**
 * 
 *  JAVASCRIPT: FUNÇÕES E CALLBACKS 
 *
 * Funções são os blocos de construção essenciais de qualquer programa JS.
 * Elas nos permitem agrupar código que pode ser reutilizado.
 * Callbacks (Funções de Retorno) levam a reusabilidade a um novo nível,
 * permitindo que uma função passe o controle da execução para outra função
 * que será chamada "de volta" (called back) em um momento específico.
 *
 * Analogia: Pense em Funções como "Ordens" ou "Serviços".
 * Uma Callback é uma "Ordem Especial" que você inclui no seu pedido,
 * dizendo ao serviço principal o que ele deve fazer DEPOIS que terminar
 * a sua tarefa.
 */

// 1.  FUNÇÕES: DEFINIÇÃO E EXECUÇÃO

/**
 * Funções são definidas para fazer uma tarefa específica.
 * Elas podem receber DADOS (parâmetros) e podem retornar um VALOR.
 */

// Cenário: Criar a Ordem de Coleta de Recursos
// Definição da Função
function coletarRecursos(tipo, quantidade) {
    console.log(`\n--- Ordem Recebida ---`);
    console.log(`Coletando ${quantidade} unidades de ${tipo}.`);
    // Lógica para simular o tempo de coleta
    const tempo = quantidade * 0.1;

    // Retorna o resultado da operação
    return `Coleta finalizada em ${tempo.toFixed(1)} minutos.`;
}

// Execução da Função
const resultadoColeta = coletarRecursos("madeira", 50);
console.log(`Relatório: ${resultadoColeta}`);

// 2. CALLBACKS: A ORDEM DE RETORNO

/**
 * Uma **Callback** é simplesmente uma função que é passada como argumento
 * para outra função e executada dentro dela.
 */

// Cenário: O Alquimista prepara uma poção e, ao finalizar, deve enviar
// uma notificação diferente dependendo do tipo da poção.

// A) A Função Principal (O Serviço)
// Ela recebe o 'proximoPasso' (que será a nossa callback) como um parâmetro.
function prepararPocao(nomePocao, callbackProximoPasso) {
    console.log(`\n--- Preparando Serviço ---`);
    console.log(`Alquimista: Iniciando preparo da poção de ${nomePocao}...`);

    // Simulação de um processo demorado
    setTimeout(() => {
        console.log(`Alquimista: Poção '${nomePocao}' finalizada!`);

        //  EXECUÇÃO DA CALLBACK: Chamamos a função de retorno, passando o resultado.
        callbackProximoPasso(nomePocao);
    }, 1000); // setTimeout simula uma operação assíncrona que usa callbacks.
}

// B) As Funções de Callback (As Ordens Especiais)

function notificarComercio(nome) {
    console.log(`[CALLBACK COMÉRCIO]: Poção de ${nome} enviada para o mercado.`);
}

function notificarGuerra(nome) {
    console.log(`[CALLBACK GUERRA] 🚨 URGENTE: Poção de ${nome} enviada para o campo de batalha.`);
}

// C) Execução (Passando a Ordem Especial)
console.log("\n--- Ordem 1: Poção de Cura ---");
prepararPocao("Cura Mágica", notificarComercio); // notificarComercio é a callback

// Passando uma função anônima (definida na hora) como callback
setTimeout(() => {
    console.log("\n--- Ordem 2: Poção de Força ---");
    prepararPocao("Força Bruta", (nome) => {
        console.log(`[CALLBACK LOG]: Registro interno: ${nome} pronta. Nível: 3.`);
    });
}, 1500); // Atraso para evitar confusão de logs


// 3. FUNÇÕES DE ORDEM SUPERIOR (Higher-Order Functions)

/**
 * Uma função que **recebe** ou **retorna** outra função é chamada de *Higher-Order Function*.
 * O .map(), .filter() e .forEach() que vimos anteriormente são os exemplos
 * mais comuns, pois todos **recebem** uma callback.
 */

// Cenário: Um feitiço que só afeta inimigos que atendem a um critério.

// A) Função de Ordem Superior (O Feitiço Principal)
function aplicarFeitico(inimigos, filtroCallback) {
    // 1. Filtra os inimigos usando a callback fornecida.
    const alvos = inimigos.filter(filtroCallback);

    // 2. Executa o efeito no resultado.
    console.log(`\n--- Aplicando Feitiço ---`);
    if (alvos.length > 0) {
        console.log(`Feitiço aplicado em ${alvos.length} alvos.`);
        alvos.forEach(alvo => console.log(`- Alvo: ${alvo.nome} (${alvo.tipo})`));
    } else {
        console.log(`Nenhum alvo encontrado para o feitiço.`);
    }
}

// B) Os Dados
const inimigos = [
    { nome: "Goblin", tipo: "Melee", hp: 10 },
    { nome: "Esqueleto", tipo: "Ranged", hp: 15 },
    { nome: "Orc", tipo: "Melee", hp: 25 }
];

// C) As Callbacks (Os Critérios de Filtragem)

// Callback 1: Critério de tipo
const criterioMelee = (inimigo) => inimigo.tipo === "Melee";

// Callback 2: Critério de HP
const criterioHPBaixo = (inimigo) => inimigo.hp <= 15;


// D) Execução (Passando a Callback como Critério)
aplicarFeitico(inimigos, criterioMelee);    // Filtra por Melee
aplicarFeitico(inimigos, criterioHPBaixo);  // Filtra por HP baixo
