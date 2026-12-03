# SEO — Minas em Memória

## Palavras-chave escolhidas
1. **Museus de Minas Gerais** — termo principal da página inicial.
2. **Patrimônio cultural mineiro** — representa o conteúdo sobre preservação e identidade.
3. **História de Minas Gerais** — contempla os museus históricos e o contexto apresentado.

## Decisões implementadas
- Cada página possui `title`, `meta description` e URL canonical próprios.
- Foram adicionadas informações Open Graph e Twitter Cards para compartilhamento.
- O favicon foi criado em SVG.
- A página inicial utiliza JSON-LD com `CollectionPage`; a página complementar utiliza `AboutPage`.
- Foram criados `robots.txt` e `sitemap.xml` na raiz.
- A segunda página (`sobre.html`) apresenta a proposta do projeto e possui links internos para a página inicial.
- Foram geradas versões WebP das imagens JPEG/PNG. Os arquivos originais foram mantidos para não quebrar referências existentes.
- As imagens abaixo da primeira tela já utilizam `loading="lazy"` e possuem texto alternativo, largura e altura declaradas.

## Lighthouse — antes e depois

Preencha esta tabela com os resultados reais do Lighthouse, em modo **Navegação**, dispositivo **Celular**, após executar as medições localmente ou no site publicado.

| Categoria | Antes | Depois |
|---|---:|---:|
| Desempenho | A preencher | A preencher |
| Acessibilidade | A preencher | A preencher |
| Boas práticas | A preencher | A preencher |
| SEO | A preencher | A preencher |

## Como registrar as medições
1. Abra o site no Chrome.
2. Pressione `F12` e selecione a aba **Lighthouse**.
3. Escolha **Navegação**, **Celular** e todas as categorias.
4. Gere e salve o relatório inicial (antes das alterações, se tiver sido medido).
5. Repita a medição depois das alterações e registre as notas na tabela.

**Meta da atividade:** SEO igual ou superior a 95 e Acessibilidade igual ou superior a 90 no relatório final.

//Utilizei o chat pra me ajudar a organizar o SEO de forma entendivel.
## Catálogo dinâmico — Atividade 3
A página `catalogo.html` apresenta uma seleção de 12 museus de Minas Gerais carregada do arquivo `dados.json`. O catálogo permite busca por texto, filtro por categoria, ordenação e marcação de favoritos. Os favoritos ficam salvos no navegador.
