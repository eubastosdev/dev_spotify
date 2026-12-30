**Português** · [English](README-en.md)

# Devplayer

Clone visual da página inicial do Spotify, feito com HTML, CSS e JavaScript puro para praticar layout e manipulação do DOM.

**No ar:** [eubastosdev.github.io/dev_spotify](https://eubastosdev.github.io/dev_spotify/)

## O que tem na página

- Barra superior com busca, links e botões de conta
- Barra lateral com biblioteca, playlists e podcasts
- Grades de artistas e álbuns populares, montadas pelo JavaScript
- Banner fixo do plano Premium

É só a interface: a busca, os links e os botões são demonstrativos, e nenhuma música é reproduzida.

## Tecnologias

HTML5 · CSS3 (Grid e Flexbox) · JavaScript · Font Awesome · Google Fonts

## Como executar

Não há nada para instalar. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/eubastosdev/dev_spotify.git
```

Os ícones e a fonte vêm de serviços externos, então precisam de internet para aparecer.

## Estrutura

```text
index.html          Estrutura da página
css/style.css       Estilos
scripts/script.js   Dados e montagem dos cartões
assets/img/         Fotos dos artistas e capas dos álbuns
```

## Como adicionar um artista ou álbum

Coloque a imagem em `assets/img/` e inclua um item em `artistsData` ou `albumsData`, no arquivo `scripts/script.js`:

```js
{ name: "Nome do artista", image: "./assets/img/artist-nome.webp" }
```

O cartão aparece na grade automaticamente, com o texto alternativo da imagem já preenchido.

## Próximos passos

- [ ] Adaptar a página a celulares (hoje o layout foi pensado para telas grandes)
- [ ] Fazer a busca filtrar os cartões

## Aviso

Projeto de estudo, sem vínculo com o Spotify. A marca, as fotos e as capas pertencem aos respectivos donos.

## Autor

**Luiz** · [GitHub](https://github.com/eubastosdev) · [LinkedIn](https://www.linkedin.com/in/luiz-pereira-3803a4335)
