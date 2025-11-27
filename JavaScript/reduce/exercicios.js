// Cenário: Gerenciamento da Fazenda Mágica.

const colheita = [
    { nome: "Cenoura", quantidade: 100, valorUnitario: 0.5 },
    { nome: "Maçã Mágica", quantidade: 50, valorUnitario: 2.0 },
    { nome: "Trigo", quantidade: 300, valorUnitario: 0.1 }
];

// 1. Valor Total da Colheita:
// Use reduce para calcular o valor total de toda a colheita.
// Fórmula: (quantidade * valorUnitario) para cada item, somado.
// Comece com um acumulador em 0.

const valorTotalColheita = colheita.reduce((acumulador, itemAtual) => {
    const valorItem = itemAtual.quantidade * itemAtual.valorUnitario;
    return acumulador + valorItem;
}, 0);

console.log(`\n[Ex. 1] Valor Total da Colheita: R$${valorTotalColheita.toFixed(2)}`); // Resultado: R$105.00

// 2. Criar uma Lista Simplificada:
// Use reduce para transformar o Array de Objetos em um Array de Strings no formato:
// ["Cenoura (100)", "Maçã Mágica (50)", "Trigo (300)"]
// Dica: Seu valor inicial (acumulador) deve ser um Array vazio ([])

const listaSimplificada = colheita.reduce((acumulador, itemAtual) => {
    const info = `${itemAtual.nome} (${itemAtual.quantidade})`;
    acumulador.push(info);
    return acumulador;
}, []); // Valor inicial: []

console.log(`\n[Ex. 2] Lista Simplificada (Reduce para Array):`);
console.log(listaSimplificada);

// 3. Inventário de Recursos Mínimos:
// Use reduce para encontrar o recurso com a MENOR 'quantidade' colhida.
// O resultado deve ser o objeto inteiro.

const recursoMinimo = colheita.reduce((minimo, atual) => {
    // Na primeira iteração, minimo será o objeto inicial ({}), precisamos garantir que ele seja um objeto válido.
    if (minimo === 0 || atual.quantidade < minimo.quantidade) {
        return atual;
    }
    return minimo;
}, 0); // O '0' aqui é um truque para tratar o primeiro loop.

console.log(`\n[Ex. 3] Recurso com Menor Quantidade (Trigo):`);
console.log(recursoMinimo); // Resultado: { nome: "Maçã Mágica", quantidade: 50, ... }