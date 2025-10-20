function formatarNomeCompleto(nomeCompleto) {
  const partes = nomeCompleto.trim().split(/\s+/);
  const ultimo = partes.pop().toUpperCase();
  const iniciais = partes.map(n => n[0].toUpperCase() + '.').join(' ');
  const resultado = `${ultimo}, ${iniciais}`;

  console.log(resultado);
}

// Testes
formatarNomeCompleto("John Ronald Reuel Tolkien");      // TOLKIEN, J. R. R.
formatarNomeCompleto("Suzanne Marie Collins");          // COLLINS, S. M.
formatarNomeCompleto("George Raymond Richard Martin");  // MARTIN, G. R. R.