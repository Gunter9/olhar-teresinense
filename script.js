const noticias = [
  {id: 1, categoria: 'Esporte', titulo: 'Wallace Lemos cobra evolução do Teresina', resumo: 'Treinador fala sobre a preparação da equipe.', imagem: 'https://www.teresinaesporteclube.com.br/uploads/institucional/JsW_q4b3w4ykSLU5vMDBj0LRznhpTQyb7IWj1KwuJm_V42BD6CnuN3ckYDEp0gh96E9xdvapTY8JO9NGk0NrQ-AUCpHjJ.jpg', texto: 'O treinador Wallace Lemos destacou a importância da preparação e da evolução da equipe para os próximos compromissos.', fonte: 'Teresina Esporte Clube'},
  {id: 2, categoria: 'Cidade', titulo: 'Notícias e acontecimentos de Teresina', resumo: 'Acompanhe informações sobre a capital.', imagem: 'https://blog.buser.com.br/wp-content/uploads/2022/08/01fc727d-b521-42a7-a704-e64e442ad93b-1.jpeg', texto: 'Acompanhe as notícias e os acontecimentos da cidade de Teresina. O portal reúne informações sobre serviços, eventos e assuntos do cotidiano.', fonte: 'Buser'},
  {id: 3, categoria: 'Política', titulo: 'Metrô de Teresina oferece transporte gratuito', resumo: 'Serviço facilita o deslocamento da população.', imagem: 'https://www.pi.gov.br/wp-content/uploads/2026/07/Inauguracao-da-Estacao-Boa-Esperanca-Metro-de-Teresina-foto-gabriel-paulino-26.jpeg', texto: 'O Governo do Piauí informa que o metrô de Teresina oferece transporte gratuito. A medida ajuda no deslocamento diário da população.', fonte: 'Governo do Piauí'},
  {id: 4, categoria: 'Educação', titulo: 'Educação municipal realiza atividades', resumo: 'Veja ações e notícias da área da educação.', imagem: 'https://www.teresina.pi.gov.br/semec/wp-content/uploads/sites/43/2026/12/DSC_7841-scaled.jpg', texto: 'A educação municipal realiza atividades e ações voltadas à comunidade escolar. Acompanhe as informações sobre a rede de ensino.', fonte: 'Prefeitura de Teresina'},
  {id: 5, categoria: 'Cultura', titulo: 'Programação natalina em Teresina', resumo: 'Capital recebe decoração e atividades de Natal.', imagem: 'https://portalodia.com/storage/38589/decoracao-natalina-karnak2.jpg', texto: 'Teresina recebe decoração e atividades especiais durante o período natalino, com atrações para moradores e visitantes.', fonte: 'Portal O Dia'}
];

function avisar(mensagem) {
  const caixa = document.getElementById('aviso');
  if (caixa) {
    caixa.textContent = mensagem;
    caixa.classList.add('mostrar');
    setTimeout(function () { caixa.classList.remove('mostrar'); }, 2500);
  }
}

const botaoMenu = document.getElementById('menuButton');
if (botaoMenu) {
  botaoMenu.addEventListener('click', function () {
    const menu = document.getElementById('menu');
    menu.classList.toggle('aberto');
  });
}

const botoesTema = document.querySelectorAll('[data-tema]');
for (let i = 0; i < botoesTema.length; i++) {
  botoesTema[i].addEventListener('click', function () {
    document.body.classList.toggle('escuro');
  });
}


let slide = 0;
function trocarDestaque() {
  const noticia = noticias[slide];
  const foto = document.getElementById('fotoDestaque');
  if (foto) {
    foto.src = noticia.imagem;
    foto.alt = noticia.categoria;
    document.getElementById('categoriaDestaque').textContent = noticia.categoria.toUpperCase();
    document.getElementById('tituloDestaque').textContent = noticia.titulo;
    document.getElementById('resumoDestaque').textContent = noticia.resumo;
    document.getElementById('linkDestaque').href = 'article.html?id=' + noticia.id;
  }
}
const anterior = document.getElementById('anterior');
const proximo = document.getElementById('proximo');
if (anterior && proximo) {
  anterior.addEventListener('click', function () {
    slide = (slide + noticias.length - 1) % noticias.length;
    trocarDestaque();
  });
  proximo.addEventListener('click', function () {
    slide = (slide + 1) % noticias.length;
    trocarDestaque();
  });
}

const filtros = document.querySelectorAll('[data-filtro]');
for (let i = 0; i < filtros.length; i++) {
  filtros[i].addEventListener('click', function () {
    const categoria = filtros[i].getAttribute('data-filtro');
    const cards = document.querySelectorAll('.card-noticia');
    for (let j = 0; j < cards.length; j++) {
      cards[j].hidden = categoria !== 'Todas' && cards[j].getAttribute('data-categoria') !== categoria;
    }
  });
}

const formNoticia = document.getElementById('formNoticia');
let noticiasCriadas = [];
if (formNoticia) {
  formNoticia.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const titulo = document.getElementById('novoTitulo').value.trim();
    const categoria = document.getElementById('novaCategoria').value;
    const resumo = document.getElementById('novoResumo').value.trim();
    if (titulo === '' || categoria === '' || resumo === '') {
      avisar('Preencha todos os campos.');
      return;
    }
    const card = document.createElement('article');
    card.className = 'card-noticia';
    card.setAttribute('data-categoria', categoria);
    const conteudo = document.createElement('div');
    const etiqueta = document.createElement('strong');
    etiqueta.textContent = categoria.toUpperCase();
    const tituloCard = document.createElement('h3');
    tituloCard.textContent = titulo;
    const resumoCard = document.createElement('p');
    resumoCard.textContent = resumo;
    conteudo.appendChild(etiqueta);
    conteudo.appendChild(tituloCard);
    conteudo.appendChild(resumoCard);
    card.appendChild(conteudo);
    document.getElementById('listaNoticias').appendChild(card);
    noticiasCriadas.push(card);
    formNoticia.reset();
    avisar('Notícia publicada!');
  });
  document.getElementById('removerNoticia').addEventListener('click', function () {
    const ultima = noticiasCriadas.pop();
    if (ultima) {
      ultima.remove();
      avisar('Última notícia removida.');
    } else {
      avisar('Não há notícia nova para remover.');
    }
  });
}

const tituloArtigo = document.getElementById('tituloArtigo');
if (tituloArtigo) {
  const parametros = new URLSearchParams(window.location.search);
  const id = Number(parametros.get('id')) || 1;
  let noticiaEscolhida = noticias[0];
  for (let i = 0; i < noticias.length; i++) {
    if (noticias[i].id === id) noticiaEscolhida = noticias[i];
  }
  document.getElementById('categoriaArtigo').textContent = noticiaEscolhida.categoria.toUpperCase();
  tituloArtigo.textContent = noticiaEscolhida.titulo;
  document.getElementById('resumoArtigo').textContent = noticiaEscolhida.resumo;
  document.getElementById('fotoArtigo').src = noticiaEscolhida.imagem;
  document.getElementById('fotoArtigo').alt = noticiaEscolhida.categoria;
  document.getElementById('textoArtigo').textContent = noticiaEscolhida.texto;
  document.getElementById('fonteArtigo').textContent = 'Fonte: ' + noticiaEscolhida.fonte;
}

const formComentario = document.getElementById('formComentario');
let comentariosCriados = [];
if (formComentario) {
  formComentario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    const nome = document.getElementById('nomeComentario').value.trim();
    const texto = document.getElementById('textoComentario').value.trim();
    if (nome === '' || texto === '') {
      avisar('Preencha seu nome e comentário.');
      return;
    }
    const comentario = document.createElement('div');
    comentario.className = 'comentario';
    const autor = document.createElement('strong');
    autor.textContent = nome;
    const mensagem = document.createElement('p');
    mensagem.textContent = texto;
    comentario.appendChild(autor);
    comentario.appendChild(mensagem);
    document.getElementById('listaComentarios').appendChild(comentario);
    comentariosCriados.push(comentario);
    formComentario.reset();
    avisar('Comentário enviado!');
  });
  document.getElementById('removerComentario').addEventListener('click', function () {
    const ultimo = comentariosCriados.pop();
    if (ultimo) {
      ultimo.remove();
      avisar('Último comentário removido.');
    } else {
      avisar('Não há comentário para remover.');
    }
  });
}

const perguntas = document.querySelectorAll('.pergunta');
for (let i = 0; i < perguntas.length; i++) {
  perguntas[i].addEventListener('click', function () {
    const resposta = perguntas[i].nextElementSibling;
    resposta.hidden = !resposta.hidden;
  });
}

const formContato = document.getElementById('formContato');
if (formContato) {
  formContato.addEventListener('submit', function (evento) {
    evento.preventDefault();
    if (formContato.checkValidity()) {
      formContato.reset();
      avisar('Mensagem enviada!');
    } else {
      avisar('Confira os campos do formulário.');
    }
  });
}
