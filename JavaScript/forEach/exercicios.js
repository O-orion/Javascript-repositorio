// Dados Iniciais para os Exercícios
const itensPerdidos = ["poção", "mochila", "corda", "mapa rasgado", "lanterna"];
let itensEncontrados = []; // Array externo para capturar um efeito colateral
const nivelDePerigo = 5; // Limite de perigo

// 1. Inventário Detalhado:
// Use forEach para imprimir cada item e seu índice (posição + 1), no formato:
// "[#1] poção - OK"
console.log(`\n[Ex. 1] Inventário Detalhado:`);
itensPerdidos.forEach((item, index) => {
    console.log(`[#${index + 1}] ${item} - OK`);
});


// 2. Classificação de Perigo:
// Use forEach para imprimir apenas os itens que, pelo seu tamanho (número de caracteres
// maior que 'nivelDePerigo'), representam um item potencialmente perigoso (nome longo).
console.log(`\n[Ex. 2] Itens Potencialmente Perigosos (Nome longo > 5 chars):`);
itensPerdidos.forEach((item) => {
    if (item.length > nivelDePerigo) {
        console.log(`- Item Grande Registrado: ${item}`);
    }
});


// 3. Resgate Seletivo (Efeito Colateral com Array):
// Use forEach para adicionar APENAS os itens que NÃO são "mapa rasgado"
// ao array externo `itensEncontrados`.
itensPerdidos.forEach((item) => {
    if (item !== "mapa rasgado") {
        itensEncontrados.push(item);
    }
});
console.log(`\n[Ex. 3] Itens Resgatados (Array Externo Modificado):`);
console.log(itensEncontrados); // Deve conter 4 itens, sem o "mapa rasgado"
