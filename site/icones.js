/* Os ícones do site, desenhados em SVG de linha (24 × 24). */
const formas = {
  painel: '<rect x="4" y="4" width="7" height="9" rx="1.5"/><rect x="13" y="4" width="7" height="5" rx="1.5"/><rect x="4" y="15" width="7" height="5" rx="1.5"/><rect x="13" y="11" width="7" height="9" rx="1.5"/>',
  arena: '<path d="M7.5 7h9a5 5 0 0 1 4.8 6.2l-.8 3.2a2.3 2.3 0 0 1-4 .9L14.6 15H9.4l-1.9 2.3a2.3 2.3 0 0 1-4-.9l-.8-3.2A5 5 0 0 1 7.5 7z"/><path d="M8.5 9.5v3M7 11h3M15.5 10v.01M17 12v.01"/>',
  raio: '<path d="M13 3 5 13.5h6L10 21l9-11h-6.5z"/>',
  fogo: '<path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-3-1.8-4.6-3-6.5-.4 1.5-1.2 2.3-2.2 2.8C13.7 7.5 12.5 5 9.8 3c.2 3-1 4.5-2.4 6.2C6.3 10.6 5.5 12.2 5.5 14.5A6.5 6.5 0 0 0 12 21z"/>',
  busca: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  fechar: '<path d="m6 6 12 12M18 6 6 18"/>',
  antes: '<path d="m14.5 6-6 6 6 6"/>',
  depois: '<path d="m9.5 6 6 6-6 6"/>',
  certo: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  livro: '<path d="M12 6.5C10 5 7.5 4.5 4 4.5v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-13c-3.5 0-6 .5-8 2zM12 6.5v13"/>',
  roda: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5"/>',
  som: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
};

export const icone = (nome) =>
  '<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  formas[nome] + '</svg>';
