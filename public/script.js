

const catalogo = [{
    id: 1,
    titulo: "Wicked: A História Não Contada das Bruxas de Oz",
    tipo: "filme",
    ano: 2024,
    generos: ["musical", "ação", "comédia"],
    nota: 9.5,
    assistido: false
}, 
{
    id: 2,
    titulo: "Uncharted: Fora do Mapa",
    tipo: "filme",
    ano: 2022,
    generos: ["ação", "aventura", "drama"],
    nota: 9,
    assistido: true
},
{
    id: 3,
    titulo: "The Office",
    tipo: "serie",
    ano: 2005,
    generos: ["comédia", "sitcom", "documentário"],
    nota: 9,
    assistido: true
},
{
    id: 4,
    titulo: "Before Sunset",
    tipo: "filme",
    ano: 2004,
    generos: ["romance", "comédia", "drama"],
    nota: 10,
    assistido: true
},
{
    id: 5,
    titulo: "Normal People",
    tipo: "série",
    ano: 2020,
    generos: ["romance", "comédia", "drama"],
    nota: 10,
    assistido: true
},
{
    id: 6,
    titulo: "Hamnet: A Vida Antes de Hamlet",
    tipo: "filme",
    ano: 2025,
    generos: ["romance", "histórico", "drama"],
    nota: 9.5,
    assistido: false

}]

console.log(catalogo);

//titulo do primeiro item
console.log("Título do primeiro item:");
console.log(catalogo[0].titulo);

//ano do ultimo item
console.log("Ano do último item:");
console.log(catalogo[catalogo.length - 1].ano);

//segundo genero do 3º item
console.log("Segundo gênero do terceiro item:");
console.log(catalogo[2].generos[1]);



//B.3 ITERAÇÕES COM ITERATORS

//a) forEach

console.log("Lista de títulos:");

catalogo.forEach(function(item) {
    console.log(`[${item.tipo}] ${item.titulo} (${item.ano})`);

});

//b) map

const titulosEmCaixaAlta = catalogo.map(function(item) {
    return item.titulo.toUpperCase();
});

console.log("Titulos em caixa alta:");
console.log(titulosEmCaixaAlta);

// c) filter
const naoAssistidos = catalogo.filter(function(item) {
    return item.assistido === false;
});

console.log("Não assistidos:");
console.log(naoAssistidos);


// d) find
const itemNotaAlta = catalogo.find(function(item){
    return item.nota >= 9;

    if(itemNotaAlta)
    {
        console.log("Primeiro item com nota maior ou igual a 9:");
        console.log(`Título: ${itemNotaAlta.titulo} | Nota: ${itemNotaAlta}`);
    }
    else
    {
        console.log("Nenhum item encontrado.");
    }
});

// e) reduce

const somaNota = catalogo.reduce(function(acumulador, item){
    return acumulador + item.nota;
}, 0);

const mediaT = somaNota / catalogo.length;

// media apenas dos assistidos

const assistidos = catalogo.filter(function(item){
    return item.assistido === true;
});

const somaAssistidos = assistidos.reduce(function(acumulador, item){
    return acumulador + item.nota;
}, 0);

const mediaA = somaAssistidos / assistidos.length;

// exibir no console

console.log("Medial total das notas:");
console.log(mediaT.toFixed(2));
console.log("Média das notas dos assistidos:");
console.log(mediaA.toFixed(2));

// f) some e every 

const anoMenor = catalogo.some(function(item){
    return item.ano < 2000;
});

const umGenero = catalogo.every(function(item){
    return item.generos.length > 0;
});

console.log("Existe algum item com ano menor que 2000?:");
console.log(anoMenor);
console.log("Todos os itens têm pelo menos um gênero?");
console.log(umGenero);

// DOM

// quantidade 

const quantidadeFilmes = catalogo.filter(function(item){
    return item.tipo === "filme";
}).length;


const quantidadeSeries = catalogo.filter(function(item){
    return item.tipo === "serie";
}).length;

//ranking top 3
const ranking = [...catalogo];

ranking.sort(function(a, b) {
    return b.nota - a.nota;
});

const top3 = ranking.slice(0, 3);

// mostrar no console
console.log("RESUMO DO CATÁLOGO")
console.log("Total de itens no catálogo:", catalogo.length);
console.log("Quantidade de filmes:", quantidadeFilmes);
console.log("Quantidade de séries:", quantidadeSeries);
console.log("Quantidade de itens não assistidos:", naoAssistidos.length);
console.log("Média geral das notas:", mediaT.toFixed(2));
console.log("TOP 3 MAIORES NOTAS:");

console.log(`1º ${top3[0].titulo} (${top3[0].ano}) - Nota: ${top3[0].nota}`);

console.log(`2º ${top3[1].titulo} (${top3[1].ano}) - Nota: ${top3[1].nota}`);

console.log(`3º ${top3[2].titulo} (${top3[2].ano}) - Nota: ${top3[2].nota}`);

// mostrar na tela 
const output = document.getElementById("output");

output.innerHTML = `
<h2>RESUMO DO CATÁLOGO</h2>
<p>Total de itens no catálogo: ${catalogo.length}</p>
<p>Quantidade de filmes: ${quantidadeFilmes} </p>
<p>Quantidade de series: ${quantidadeSeries} </p>
<p>Quantidade de itens não assistidos: ${naoAssistidos.length}</p>
<p>Média geral das notas: ${mediaT.toFixed(2)}</p>
<h3> TOP 3 MAIORES NOTAS </h3>
<p>1º ${top3[0].titulo} (${top3[0].ano}) - Nota: ${top3[0].nota}</p>
<p>2º ${top3[1].titulo} (${top3[1].ano}) - Nota: ${top3[1].nota}</p>
<p>3º ${top3[2].titulo} (${top3[2].ano}) - Nota: ${top3[2].nota}</p>
`;