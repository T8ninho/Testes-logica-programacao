const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const alunos = [];

function perguntarNotas(nome, notas = [], i = 1) {
  rl.question(`Digite a ${i}ª nota: `, (resposta) => {
    notas.push(parseInt(resposta));

    if (i < 4) {
      perguntarNotas(nome, notas, i + 1);
    } else {
      alunos.push({ nome, notas });
      perguntarNovoAluno();
    }
  });
}

function perguntarNovoAluno() {
  rl.question("\nEscreva o nome do aluno (ou digite 'fim' para encerrar): ", (nome) => {
    if (nome.toLowerCase() === "fim") {
      mostrarResultados();
      rl.close();
    } else {
      perguntarNotas(nome);
    }
  });
}

function mostrarResultados() {
  console.log("\n--- Resultados ---");
  alunos.forEach((aluno, index) => {
    const media = aluno.notas.reduce((a, b) => a + b, 0) / aluno.notas.length;
    console.log(`Saida ${index + 1}: Aluno = ${aluno.nome} // Media = ${media.toFixed(1)}`);
  });
  console.log("------------------\n");
}

perguntarNovoAluno();