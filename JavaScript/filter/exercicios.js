// Dados Iniciais para os Exercícios
const missoes = [
    { nome: "Coleta de Ervas", dificuldade: 1, recompensa: 50 },
    { nome: "Caça ao Troll", dificuldade: 4, recompensa: 300 },
    { nome: "Entrega de Carta", dificuldade: 1, recompensa: 20 },
    { nome: "Defesa do Castelo", dificuldade: 5, recompensa: 800 }
];

// 1. Missões de Iniciante:
// Use filter para selecionar apenas as missões com 'dificuldade' igual a 1.
const missoesIniciante = missoes.filter(missao => missao.dificuldade === 1);
console.log(`\n[Ex. 1] Missões de Iniciante: ${missoesIniciante.map(m => m.nome)}`); // Resultado: Coleta de Ervas, Entrega de Carta

// 2. Missões Lucrativas:
// Use filter para selecionar apenas as missões cuja 'recompensa' seja MAIOR que 200.
const missoesLucrativas = missoes.filter(missao => missao.recompensa > 200);
console.log(`\n[Ex. 2] Missões Lucrativas: ${missoesLucrativas.map(m => m.nome)}`); // Resultado: Caça ao Troll, Defesa do Castelo

// 3. Missões Extremas (Duas Condições):
// Use filter para selecionar as missões que têm 'dificuldade' igual a 5 OU 'recompensa' maior ou igual a 800.
// Dica: Use o operador LÓGICO OU (||).
const missoesExtremas = missoes.filter(missao => misao.dificuldade === 5 || misao.recompensa >= 800);
console.log(`\n[Ex. 3] Missões Extremas: ${missoesExtremas.map(m => m.nome)}`); // Resultado: Defesa do Castelo

// 4. Sem Missões de Defesa:
// Use filter para remover (excluir) qualquer missão cujo nome **inclua** a palavra "Defesa".
// Dica: Use o método de String `.includes()` e negue o resultado `!`.
const missoesNaoDefesa = missoes.filter(missao => !missao.nome.includes("Defesa"));
console.log(`\n[Ex. 4] Missões Sem Defesa: ${missoesNaoDefesa.map(m => m.nome)}`); // Resultado: Coleta de Ervas, Caça ao Troll, Entrega de Carta