<a href="https://erickscur.com.br"><img width="100%" alt="Do localhost para erickscur.com.br" src="docs/readme/banner.svg"></a>

<p align="center"><b>Meu portfólio pessoal, no ar em <a href="https://erickscur.com.br">erickscur.com.br</a>.</b><br>HTML, CSS e JavaScript puros: sem framework e sem build.</p>

## Os estudos de caso

Cada projeto do site tem uma ilustração animada e um estudo de caso: o problema, o que eu decidi, o que mudou. Clique para abrir.

<a href="https://erickscur.com.br/projetos/nerso"><img width="49%" alt="Nerso" src="docs/readme/caso-nerso.svg"></a>
<a href="https://erickscur.com.br/projetos/reels-pipeline"><img width="49%" alt="Reels Pipeline" src="docs/readme/caso-reels.svg"></a>

<a href="https://erickscur.com.br/projetos/consultores"><img width="49%" alt="Juntos360" src="docs/readme/caso-juntos.svg"></a>
<a href="https://erickscur.com.br/projetos/candidatus"><img width="49%" alt="Candidatus" src="docs/readme/caso-candidatus.svg"></a>

<a href="https://erickscur.com.br/projetos/maquina-1porcento"><img width="49%" alt="A máquina do 1%" src="docs/readme/caso-maquina.svg"></a>
<a href="https://erickscur.com.br/#projetos"><img width="49%" alt="Ler todos os estudos de caso no site" src="docs/readme/caso-todos.svg"></a>

Projeto para abrir agora: [**Programador 2027**](https://programador2027.com.br), o mapa gratuito para virar programador ([estudo de caso](https://erickscur.com.br/projetos/programador-2027)).

Outro caso novo: [**Kaisen**](https://erickscur.com.br/projetos/kaisen), o time de agentes que roda com o meu notebook fechado. Todos os links num lugar só: [erickscur.com.br/links](https://erickscur.com.br/links).

## Hospedagem

O site é estático e roda na **Railway**, como Website estático (arquivos na borda, sem container), com o DNS na Cloudflare. Todo push na `main` publica. O `vercel.json` cuida dos endereços sem `.html`, do cache, dos cabeçalhos de segurança e do redirecionamento de `/projetos`; a 404 desenhada a Railway serve sozinha. O redirecionamento de `www` é uma Edge Rule do serviço na Railway, porque o `vercel.json` não enxerga o domínio.

## Por dentro

<img width="100%" alt="Sistema de design: três cores, Archivo e Martian Mono" src="docs/readme/design.svg">

- **Sem build.** O que está no repositório é o que vai para o ar.
- **Cada projeto tem uma ilustração animada**, feita em HTML, CSS e SVG. Não são prints: todo o conteúdo é de exemplo.
- **Motion com coreografia:** o nome sobe da linha de base, a galeria de projetos corre na horizontal, a carreira gira como um odômetro e o título do projeto vira o título do caso.
- **Sem JS, tudo aparece.** Com `prefers-reduced-motion`, nada se move e tudo aparece pronto.

## Manual

<details>
<summary><b>Estrutura de pastas</b></summary>

**Esta pasta é o site**: o `index.html` da raiz é a home.

```
index.html               home
projetos/*.html          um arquivo por estudo de caso
links.html               a página de links (erickscur.com.br/links), o link da bio
404.html                 página de erro (a Railway serve sozinha)
assets/css/site.css      a folha principal, em camadas (@layer)
assets/css/case.css      estilos dos estudos de caso
assets/css/links.css     estilos da página de links
assets/css/covers.css    ilustrações animadas dos projetos (junta assets/css/covers/*.css)
assets/js/motion.js      o sistema de motion: tokens e coreografia
assets/js/main.js        entrada de JS (tema, cabeçalho, inicia o motion)
assets/js/links.js       botão de compartilhar da página de links
assets/js/covers.js      animações das ilustrações (junta assets/js/covers/*.js)
assets/vendor/           GSAP 3.15.0 (+ ScrollTrigger, SplitText, DrawSVG, Flip), Lenis 1.3.26
assets/fonts/            Archivo e Martian Mono, variáveis, com subset
assets/img/              foto recortada, sprite de logos e ícones, logos/ soltos, prévias (og/)
sitemap.xml  robots.txt  favicon.svg  ícones  site.webmanifest
vercel.json  package.json  regras de endereço e cabeçalho; comando que monta dist/

scripts/  revisao/  docs/  README.md   ← ferramentas. Não entram na imagem.
```

Os SVGs de `docs/readme/` são gerados pelo `scripts/gerar.py` do repositório do perfil (`ErickScur/ErickScur`), com `--portfolio docs/readme`.

</details>

<details>
<summary><b>Ver o site localmente</b></summary>

Os endereços não têm `.html`, então monte a pasta e use um servidor que entenda isso:

```sh
npm run build && npx serve dist
# abra http://localhost:3000
```

</details>

<details>
<summary><b>Atualizar um dado</b></summary>

Todo número, cargo ou contato que muda com o tempo está marcado no HTML com um comentário logo antes do valor:

```html
<!-- DADO: seguidores-instagram -->106 mil pessoas no Instagram
```

Para atualizar: procure o nome (ex.: `DADO: seguidores-instagram`) em **todos** os arquivos `.html`, porque o mesmo dado pode aparecer em mais de um lugar, e troque o texto que vem depois do comentário. A tabela abaixo é gerada por `python3 scripts/listar-dados.py --readme`. Rode de novo depois de editar o HTML, porque as linhas mudam.

<!-- DADOS:inicio -->
| dado | arquivo | linha | valor atual |
|---|---|---|---|
| `cargo-atual` | `index.html` | 113 | Tech Lead |
| `cargo-atual` | `index.html` | 136 | Tech |
| `cargo-atual` | `index.html` | 220 | Tech Lead na Nestlé |
| `cargo-atual` | `links.html` | 78 | Tech Lead e criador do 1% Programador |
| `consultores-ferramentas-mcp` | `index.html` | 290 | 127 |
| `consultores-ferramentas-mcp` | `projetos/consultores.html` | 266 | 127 |
| `data-atualizacao` | `404.html` | 84 | 2026-12 |
| `data-atualizacao` | `index.html` | 981 | 2026-12 |
| `data-atualizacao` | `projetos/candidatus.html` | 313 | 2026-12 |
| `data-atualizacao` | `projetos/consultores.html` | 319 | 2026-12 |
| `data-atualizacao` | `projetos/kaisen.html` | 346 | 2026-12 |
| `data-atualizacao` | `projetos/maquina-1porcento.html` | 336 | 2026-12 |
| `data-atualizacao` | `projetos/nerso.html` | 354 | 2026-12 |
| `data-atualizacao` | `projetos/programador-2027.html` | 300 | 2026-12 |
| `data-atualizacao` | `projetos/reels-pipeline.html` | 329 | 2026-12 |
| `ebook-paginas` | `index.html` | 262 | 778 |
| `ebook-paginas` | `index.html` | 911 | 778 páginas |
| `ebook-paginas` | `links.html` | 124 | 778 páginas, do primeiro prompt aos agentes |
| `ebook-paginas` | `projetos/maquina-1porcento.html` | 271 | 778 |
| `email` | `index.html` | 960 | contato |
| `formatura` | `index.html` | 886 | julho de 2027 |
| `github-clean-node-api-commits` | `index.html` | 762 | 271 commits de Clean Architecture e TDD, 2022) e |
| `guias-gratuitos` | `index.html` | 911 | 11. E um CRM que eu escrevi para os |
| `guias-gratuitos` | `links.html` | 114 | 11 guias: IA, estágio, projetos e lógica |
| `guias-gratuitos` | `projetos/maquina-1porcento.html` | 267 | 11 |
| `instagram` | `index.html` | 969 | @erickscur |
| `kaisen-proativas-hora` | `projetos/kaisen.html` | 297 | 1 |
| `kaisen-resumo-email` | `projetos/kaisen.html` | 291 | 8 |
| `kaisen-testes` | `projetos/kaisen.html` | 300 | 1.830 |
| `kaisen-vigia-intervalo` | `projetos/kaisen.html` | 294 | 5 |
| `lancamento-dev-de-verdade` | `index.html` | 892 | 2025 |
| `leads` | `index.html` | 260 | 14 mil |
| `leads` | `index.html` | 911 | 14 mil leads |
| `leads` | `projetos/maquina-1porcento.html` | 265 | 14 |
| `linkedin` | `index.html` | 970 | LinkedIn |
| `nerso-custo-turno` | `projetos/nerso.html` | 303 | US$ 0,047 |
| `nerso-latencia` | `projetos/nerso.html` | 301 | 2,0 |
| `nerso-rotinas` | `projetos/nerso.html` | 305 | 4 |
| `nerso-voz-commits` | `projetos/nerso.html` | 307 | 301 |
| `nestle-modulos` | `index.html` | 225 | 13+ |
| `nestle-modulos` | `index.html` | 947 | 13+ |
| `p27-areas` | `projetos/programador-2027.html` | 207 | 12 |
| `p27-commits` | `projetos/programador-2027.html` | 244 | 159 |
| `p27-cursos` | `projetos/programador-2027.html` | 203 | 5 |
| `p27-descartados` | `projetos/programador-2027.html` | 240 | 316 |
| `p27-fatos` | `projetos/programador-2027.html` | 238 | 3.451 |
| `p27-glossario` | `projetos/programador-2027.html` | 209 | 124 |
| `p27-guias` | `projetos/programador-2027.html` | 201 | 154 |
| `p27-jogos` | `projetos/programador-2027.html` | 205 | 4 |
| `p27-paginas` | `projetos/programador-2027.html` | 242 | 391 |
| `p27-roadmaps` | `projetos/programador-2027.html` | 199 | 23 |
| `promocao-tech-lead` | `index.html` | 944 | nov 2026 |
| `seguidores-instagram` | `index.html` | 114 | 106 mil |
| `seguidores-instagram` | `index.html` | 134 | 106 mil |
| `seguidores-instagram` | `index.html` | 257 | 106 |
| `seguidores-instagram` | `links.html` | 141 | 106 mil |
| `seguidores-instagram` | `projetos/maquina-1porcento.html` | 190 | 106 mil pessoas no |
| `seguidores-tiktok` | `index.html` | 259 | 18,5 mil |
| `seguidores-tiktok` | `links.html` | 142 | 18,5 mil |
| `tempo-mvp` | `index.html` | 288 | 2 |
| `tiktok` | `index.html` | 972 | @umporcentoprogramador |
| `vendas-dev-de-verdade` | `index.html` | 261 | R$ 40 mil+ |
| `vendas-dev-de-verdade` | `index.html` | 894 | Mais de R$ 40 mil em vendas, com a operação automatizada: ve |
| `vendas-dev-de-verdade` | `projetos/maquina-1porcento.html` | 269 | R$ 40 |
| `whatsapp` | `index.html` | 962 | (45) 99856-7207. O jeito mais rápido de falar comigo |
<!-- DADOS:fim -->

Fora dos marcadores:

- **Linha do tempo da carreira (home):** cada passo é um `<li class="tl-item">` dentro de `#carreira`, em ordem cronológica. Para um passo novo, copie o último `<li>` e troque `data-year` (o ano do odômetro), `data-lane` (a frente), o logo, a data e o texto. Passos marcantes levam `is-key` no `<li>` e `night` no cartão. Atualize também o "em 15 passos" do título.
- **Números do GitHub:** `python3 scripts/atualizar-github.py` mostra o que mudaria; `--gravar` grava. Usa o `gh` já logado na sua máquina. O navegador nunca chama a API.
- **Página de links (`links.html`):** link comum é um `<li data-lane="...">` com um `<a class="row">`; copie um e troque endereço, ícone (`#logo-*` ou `#i-*` do sprite), título e descrição. Os dois destaques com ilustração são os `.feat`. O bloco `.kit` leva ao media kit. Link pago leva `<span class="tag">parceria</span>` e `rel="sponsored"`. A página não carrega GSAP, para abrir rápido no celular.
- **Imagens de prévia (`assets/img/og/`):** o cargo e as frases ficam em `scripts/gerar-og.py`. Mudou? Rode `python3 scripts/gerar-og.py`.
- **Projeto novo:** copie um arquivo de `projetos/`, troque o conteúdo (links internos sem `.html`), o `view-transition-name` do `<h1>` (tem que ser igual ao do título na home), o link "próximo caso" e a imagem `og:image` (acrescente o projeto no `scripts/gerar-og.py`). Acrescente a linha na lista de projetos da home e a URL no `sitemap.xml`.

</details>

<details>
<summary><b>Forçar atualização de CSS/JS</b></summary>

O `vercel.json` manda o navegador guardar CSS e JS por um ano. Quem garante a atualização é o `?v=` no fim do endereço:

```html
<link rel="stylesheet" href="assets/css/site.css?v=2026.12.21">
```

Mudou CSS ou JS? Troque a data do `?v=` pela data do dia em **todas** as páginas `.html` (busca e substitui). HTML não fica em cache, então a troca chega na hora. As bibliotecas em `vendor/` e as fontes têm a versão no nome do arquivo: uma versão nova é um arquivo novo.

</details>

<details>
<summary><b>Deploy</b></summary>

A Railway roda `npm run build` (`scripts/montar-site.sh`), que copia só os arquivos do site para `dist/`, e publica essa pasta. Todo push na `main` gera um deploy.

Arquivo novo na raiz (um ícone, uma página)? Acrescente na lista do `scripts/montar-site.sh`. O endereço com `.html` redireciona sozinho para o limpo (`cleanUrls`). No `vercel.json`, só a primeira regra de cabeçalho que casa é aplicada: a genérica fica por último.

</details>

<details>
<summary><b>Sistema de design (v2)</b></summary>

Detalhes em `revisao/design-v2.md`.

- **Três frentes, três cores.** A cor é a categoria e sempre significa a mesma coisa: engenharia em vermelho (`--eng`), conteúdo em amarelo (`--cont`) e software house em azul (`--sh`). No HTML, `data-lane="eng|cont|sh|edu"` aplica os tokens da frente.
- **Tipo:** Archivo variável (largura 100–125%) para tudo, e Martian Mono para rótulos.
- **Seções alternadas:** papel, noite (`.night`) e blocos de cor.
- **Foto:** `assets/img/erick-scur-recorte.avif/.webp`, recortada do fundo (sem o logo da parede).
- **Ícones e logos:** `assets/img/sprite.svg`, embutido no fim de cada página. Ver o catálogo em `revisao/icones.html`. Uso: `<svg class="ico"><use href="#logo-nodedotjs"/></svg>`; os ícones de traço (`i-*`) levam `class="ico ico-stroke"`. Mexeu no sprite? Rode `python3 scripts/inline-sprite.py`.
- **Ilustrações dos projetos:** uma "tela" animada por projeto, em HTML/CSS/SVG (`assets/css/covers/<projeto>.css` e `assets/js/covers/<projeto>.js`, demos em `revisao/covers/`). São ilustrações, não prints: todo o conteúdo é de exemplo. Editou alguma? Rode `python3 scripts/juntar-covers.py`.

**Motion** (`assets/js/motion.js`):

1. **Hero:** o nome sobe da linha de base, as três camadas de cor e a foto entram (CSS puro, no primeiro paint) e reagem ao mouse. A faixa de logos acelera com o scroll.
2. **Três frentes:** os cartões de cor empilham; o de trás recua e escurece.
3. **Projetos:** a galeria fica pinada e corre na horizontal no desktop. Cada ilustração toca a sua animação quando entra.
4. **Carreira:** a linha vertical se desenha, o ano gigante rola como odômetro e cada passo acende na cor da sua frente.
5. **Transição:** o título do projeto vira o título do estudo de caso (View Transitions nativas).

Com `prefers-reduced-motion`, nada se move e tudo aparece pronto. Sem JS, tudo aparece.

</details>

<details>
<summary><b>Privacidade</b></summary>

- Nada interno da Nestlé além do nível do LinkedIn. A foto foi recortada para tirar o logo do fundo.
- Juntos360 e Candidatus aparecem com nome, link e identidade visual (autorizado). Sem print de tela real nem dado de cliente: as ilustrações são de exemplo.
- Repositório privado nunca tem link nem código: só arquitetura.
- O Pedro aparece só pelo primeiro nome, sem link.
- O vault do Nerso não é descrito, só a arquitetura.

</details>

<details>
<summary><b>Versão em inglês (depois)</b></summary>

A estrutura já está pronta para isso:

1. Copie `index.html` e `projetos/` para `en/`.
2. Traduza o texto. Os marcadores `DADO` são os mesmos nos dois idiomas, então a busca de um dado encontra as duas versões.
3. Troque `lang="pt-BR"` por `lang="en"`, ajuste os caminhos relativos (`../assets/`) e o `og:locale`.
4. Acrescente `<link rel="alternate" hreflang="...">` nas duas versões e as URLs no `sitemap.xml`.
5. Os poucos textos de interface do JS (rótulo do botão de tema) estão em `LABEL`, no topo de `main.js`.

</details>
