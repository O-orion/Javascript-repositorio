// Dados Iniciais para os Exercícios
const artefatos = [
    { nome: "Cálice de Luz", peso: 2, valor: 500 },
    { nome: "Elmo das Sombras", peso: 5, valor: 800 },
    { nome: "Bota Veloz", peso: 1, valor: 250 }
];

const impostos = [0.1, 0.2, 0.15]; // Imposto para o item 1, 2 e 3

// 1. Array de Pesos:
// Use map para criar um novo Array contendo APENAS o 'peso' de cada artefato.
const listaPesos = artefatos.map(artefato => artefato.peso);
console.log(`\n[Ex. 1] Lista de Pesos: ${listaPesos}`); // Resultado: [2, 5, 1]

// 2. Descrição Simples:
// Use map para transformar o Array de Objetos em um Array de Strings no formato:
// "Artefato: [Nome] | Valor: [Valor]"
const descricoes = artefatos.map(artefato => `Artefato: ${artefato.nome} | Valor: ${artefato.valor}`);
console.log(`\n[Ex. 2] Descrições:`);
descricoes.forEach(d => console.log(`- ${d}`));

// 3. Aplicar Imposto:
// Use map para criar um NOVO Array de Objetos. Cada novo objeto deve ter uma
// nova propriedade chamada 'valorFinal', que é o 'valor' original mais o 'imposto'
// correspondente do array 'impostos'.
// Dica: Use o segundo parâmetro da função map (o 'index') para acessar o array 'impostos'.
const artefatosComImposto = artefatos.map((artefato, index) => {
    const taxa = impostos[index];
    const imposto = artefato.valor * taxa;
    const valorFinal = artefato.valor + imposto;

    return { ...artefato, valorFinal: valorFinal.toFixed(2) };
});

console.log(`\n[Ex. 3] Artefatos com Valor Final (Bota Veloz):`);
console.log(artefatosComImposto[2]); // Resultado: valorFinal deve ser 287.50

// 4. Transformar para HTML:
// Use map para gerar um Array de Strings no formato de tags HTML `<li>` (para uma lista).
// O conteúdo deve ser o nome do artefato.
const listaHTML = artefatos.map(artefato => `<li>${artefato.nome}</li>`);

console.log(`\n[Ex. 4] Lista HTML:`);
console.log(listaHTML.join('\n')); // Usamos join para exibir de forma legível.
