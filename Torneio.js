const Cidade = "Foz do Iguaçu";
const Local = "CECONFI - Centro de Convenções de Foz do Iguaçu";
const Data = "15/09/2023";
const Time = ["Binary Masters", "Code Warriors", "Bug Hunters", "Stack Legends", "Null Squad"];
const Vencedor = 3;
const Empate = 1;
const Derrota = 0;

console.log("Hoje é liberado as incrições e compra de ingresso para o torneiro EA SPORT FC 2026, \nque será realizado na cidade de " + Cidade + " no local " + Local + " na data de " + Data + ".\n");
console.log("Os times que irão participar do torneio são:\n");

for (const times of Time) {
    console.log("- " + times);
}

console.log("\nTotalizando numa quantidade de " + Time.length + " times.");
console.log("O torneio será realizado em formato de mata-mata, onde os times irão se enfrentar em partidas eliminatórias até que reste apenas um vencedor.");
console.log("O vencedor do torneio receberá um prêmio em dinheiro e terá seu nome registrado na história do torneio EA SPORT FC 2026.");

console.log("Veja as regras do torneio:\n");
console.log("1. Cada time deve ter no mínimo 5 jogadores e no máximo 11 jogadores.");
console.log("2. As partidas serão realizadas em formato de melhor de 3, com duração de 30 minutos cada partida.");
console.log("3. 3 pontos para vitória, 1 ponto para empate e 0 pontos para derrota.");
console.log("\nVeja os resultados das partidas do torneio:\n");

console.log("¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨");
console.log("Binary Masters 2 x 1 Code Warriors"); //venceu Binary Masters, desclassificando Code Warriors
console.log("Bug Hunters 0 x 3 Stack Legends"); //venceu Stack Legends, desclassificando Bug Hunters
console.log("Null Squad 1 x 2 Binary Masters"); // venceu Binary Masters, desclassificando Null Squad
console.log("¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨");

console.log("¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨");
console.log("Binary Masters 1 x 2 Stack Legends"); //venceu Stack Legends, desclassificando Binary Masters
console.log("Bug Hunters 1 x 2 Stack Legends"); //venceu Stack Legends, desclassificando Bug Hunters
console.log("Vencedor: Stack Legends");
console.log("¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨¨");

console.log("================================");
console.log("RELATORIO FINAL DE PONTOS");
console.log("================================");


const total_Stack = "Stack Legends: " + (Vencedor * 3);
Time[3]=total_Stack;
console.log(total_Stack);


const total_Binary = "Binary Masters: " + (Vencedor * 2);
Time[0]=total_Binary;
console.log(total_Binary);


const total_Code = "Code Warriors: " + Derrota;
Time[1]=total_Code;
console.log(total_Code);

const total_Null = "Null Squad: " + Derrota;
Time[4]=total_Null;
console.log(total_Null);

const total_Bug = "Bug Hunters: " + Derrota;
Time[2]=total_Bug;
console.log(total_Bug);

let totalPontos=0;

for (const times of Time) {
    const numeroExtraido = times.match(/\d+/);
    if(numeroExtraido) {
        const pontos = parseInt(numeroExtraido[0], 10);
        totalPontos+=pontos;
    }
}

console.log("================================");
console.log("ESTATISTICAS");
console.log("================================");

const Media_total=totalPontos/(Time.length);

console.log("Total de pontos: " + totalPontos);
console.log("Media geral: " + Media_total);
console.log("Vencedor: " + total_Stack + " Pontos");