const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// ===== DESAFIO 1 =====
function desafio1() {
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
        console.log("\n--- Resultados ---");
        alunos.forEach((aluno, index) => {
          const media = aluno.notas.reduce((a, b) => a + b, 0) / aluno.notas.length;
          console.log(`Saida ${index + 1}: Aluno = ${aluno.nome} // Media = ${media.toFixed(1)}`);
        });
        console.log("------------------\n");
        menu();
      } else {
        perguntarNotas(nome);
      }
    });
  }

  perguntarNovoAluno();
}

// ===== DESAFIO 2 =====
function desafio2() {
  rl.question("Digite uma frase: ", (entrada) => {
    const limpa = entrada.replace(/[^a-zA-Z]/g, '').toLowerCase();

    if (!limpa) {
      console.log("Entrada inválida!");
      return menu();
    }

    const maior = limpa.split('').reduce((a, b) => (a > b ? a : b));
    console.log(`Maior letra = '${maior}'\n`);
    menu();
  });
}

// ===== DESAFIO 3 =====
function desafio3() {
  rl.question("Digite o nome completo: ", (nomeCompleto) => {
    const partes = nomeCompleto.trim().split(/\s+/);
    const ultimo = partes.pop().toUpperCase();
    const iniciais = partes.map(n => n[0].toUpperCase() + '.').join(' ');
    console.log(`\n${ultimo}, ${iniciais}\n`);
    menu();
  });
}

// ===== MENU PRINCIPAL =====
function menu() {
  console.log("=== Menu de Desafios ===");
  console.log("1 - Desafio 1: Média de Notas");
  console.log("2 - Desafio 2: Maior Letra");
  console.log("3 - Desafio 3: Formatar Nome");
  console.log("0 - Sair");
  rl.question("Escolha uma opção: ", (op) => {
    switch (op) {
      case "1": return desafio1();
      case "2": return desafio2();
      case "3": return desafio3();
      case "0":
        console.log("Até a proxima jovem padawan! 👊");
        rl.close();
        break;
      default:
        console.log("Opção inválida!\n");
        menu();
    }
  });
}

menu();