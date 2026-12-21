# Devplayer - Spotify

Clone visual da interface do Spotify desenvolvido com HTML, CSS e JavaScript puro. O projeto apresenta uma barra superior, biblioteca lateral, grades de artistas e álbuns e um banner promocional.

## Funcionalidades

- Interface inspirada no Spotify
- Barra superior com busca e navegação
- Menu lateral com biblioteca, playlists e podcasts
- Listagem dinâmica de artistas populares
- Listagem dinâmica de álbuns populares
- Banner fixo de promoção do plano Premium
- Layout com imagens locais e icones do Font Awesome

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Font Awesome
- Google Fonts

## Estrutura do projeto

```text
dev_spotify/
|-- index.html
|-- assets/
|   `-- img/
|       |-- artist-*.webp
|       `-- album-*.webp
|-- css/
|   `-- style.css
|-- scripts/
|   `-- script.js
`-- README.md
```

## Como executar

O projeto não exige instalação de dependências ou processo de build.

### Opcao 1: abrir diretamente

Abra o arquivo `index.html` no navegador.

### Opcao 2: servir localmente

Na raiz do projeto, execute um servidor HTTP. Por exemplo, com Python:

```bash
python -m http.server 5500
```

Depois, acesse:

```text
http://localhost:5500
```

## Personalizacao

Os dados exibidos nas grades sao definidos em `scripts/script.js`.

- Artistas: altere o array `artistsData`
- Álbuns: altere o array `albumsData`
- Estilos: edite `css/style.css`
- Estrutura da pagina: edite `index.html`

As imagens podem ser adicionadas em `assets/img/` e referenciadas pelos caminhos correspondentes no JavaScript.

## Observacoes

- Este projeto é uma interface estática e não utiliza a API oficial do Spotify.
- Os botões e links são representativos e não realizam autenticação, busca, reprodução ou cadastro.
- O projeto utiliza fontes externas do Google Fonts e o Font Awesome por CDN, portanto esses recursos exigem conexão com a internet.
