function maiorLetra(str) {
  // remove tudo que não for letra ou número
  const limpa = str.replace(/[^a-zA-Z]/g, '').toLowerCase();

  if (!limpa) return "Entrada inválida!";

  const letras = limpa.split('');
  const maior = letras.reduce((a, b) => (a > b ? a : b));

  console.log(`Maior letra = '${maior}'`);
}

// Testes
maiorLetra("May the force be with you");          // y
maiorLetra("There's no place like home");         // t
maiorLetra("With great power comes great responsibility"); // y