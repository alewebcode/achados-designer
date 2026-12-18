# Achado de Designer

Página de curadoria de **design, decoração e ofertas** para a casa, com o link direto de cada loja.

🔗 **Acesse a página:** [https://alewebcode.github.io/achados-designer/](https://alewebcode.github.io/achados-designer/)

> O link acima usa o GitHub Pages. Para ativá-lo: no repositório, vá em **Settings → Pages**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.

## Como rodar localmente

É um site estático (HTML, CSS e JavaScript), sem etapa de build. Abra o `index.html` no navegador ou, na pasta do projeto, rode:

```bash
python3 -m http.server 8000
```

e acesse <http://localhost:8000>.

## Como atualizar o conteúdo

Todo o conteúdo editável fica em [`js/produtos.js`](js/produtos.js):

- **Links do WhatsApp e do Instagram:** campos `whatsapp` e `instagram` em `window.SITE`.
- **Produtos:** lista `window.PRODUTOS`, com nome, loja, categoria, link de afiliado, imagem, preço, selo e data. As categorias e os contadores são gerados automaticamente.
- **Fotos dos produtos:** coloque os arquivos em `assets/produtos/` e informe o caminho no campo `imagem`.

## Estrutura

```
index.html        página principal
css/style.css     estilos
js/produtos.js    configuração e lista de produtos
js/app.js         busca, filtros e renderização dos cards
assets/           logos, ícones e foto de capa
```

## Identidade visual

- Cores: verde-oliva `#545b39` e rosé `#dcd4d2`
- Fontes: Cormorant Garamond (títulos) e Raleway (interface), via Google Fonts
