// Dados Iniciais para os Exercícios
let ouro = 150;
const inventarioHeroi = ["poção de vida", "arco longo", "flecha de fogo", "poção de vida"];
const precos = [10, 5, 25, 10]; // Preços dos itens no inventarioHeroi

// 1. Declaração: Declare uma const para o nome do Personagem e uma let para o ouro. (JÁ FEITO ACIMA)
// const NOME_HEROI = "Zara, a Caçadora";
// let ouro = 150;

// 2. Lista: Array inventarioHeroi com os itens. (JÁ FEITO ACIMA)

// 3. Registro: Crie um Object chamado 'missão'.
const missão = {
    nome: "Resgate da Princesa",
    status: "ativa",
    recompensa_ouro: 50
};

// 4. Atualização: Use a let 'ouro' para adicionar a 'recompensa_ouro' do objeto 'missão' ao total.
ouro = ouro + missão.recompensa_ouro;
console.log(`\n[Ex. 4] Ouro após recompensa: ${ouro}`);

// 5. Aviso: Use o método 'forEach' no array 'inventarioHeroi' para imprimir a mensagem.
console.log(`\n[Ex. 5] Itens no Inventário (forEach):`);
inventarioHeroi.forEach(item => {
    console.log(`- Você tem um(a) ${item}`);
});

// 6. Preços: Use o método 'map' para criar um novo array 'precosComImposto' com +10%.
const precosComImposto = precos.map(preco => preco * 1.1);
console.log(`\n[Ex. 6] Preços com Imposto (map): ${precosComImposto}`);

// 7. Busca Rápida: Use 'find' no array 'inventarioHeroi' para encontrar a primeira "poção de vida".
const primeiraPocao = inventarioHeroi.find(item => item === "poção de vida");
console.log(`\n[Ex. 7] Item 'find': ${primeiraPocao}`);

// 8. Venda: Use 'filter' para criar 'itensParaVenda' que NÃO contenha "flecha de fogo".
const itensParaVenda = inventarioHeroi.filter(item => item !== "flecha de fogo");
console.log(`\n[Ex. 8] Itens para Venda (filter): ${itensParaVenda}`);

// 9. Dano Total: Use 'reduce' no array 'precos' para calcular o preço total.
const precoTotal = precos.reduce((soma, preco) => soma + preco, 0);
console.log(`\n[Ex. 9] Preço Total (reduce): ${precoTotal}`);

// 10. Registro: Use 'split' na string de registro.
const registroPortal = "Portal Ativado! Local: Floresta Sombria, Código: X77A";
const infoSeparadas = registroPortal.split(", ");
console.log(`\n[Ex. 10] Informações Separadas (split): ${infoSeparadas}`);
