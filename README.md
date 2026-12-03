# Atividade 3 — Catálogo Dinâmico em JSON

A página inicial e o catálogo utilizam o mesmo arquivo `dados.json`. Assim, os museus são cadastrados uma única vez e aparecem nas duas páginas com as mesmas informações.

## Arquivos adicionados
- `dados.json`: informações dos 12 museus em formato JSON.
- `catalogo.html`: nova página do catálogo.
- `catalogo.js`: carregamento, filtros, ordenação, resumo e favoritos.
- `index.js`: carrega os mesmos dados na página inicial, evitando manter duas listas diferentes.

## Campos do JSON
- `id`: identificador numérico do museu.
- `nome`: nome do museu.
- `categoria`: categoria temática.
- `descricao`: breve apresentação.
- `ativo`: indica se o item aparece no catálogo.
- `tags`: palavras-chave relacionadas ao museu.
- `local`: objeto com cidade e endereço.
- `imagem`: caminho da imagem usada no site.
- `textoImagem`: descrição alternativa da imagem.
- `mapa`: endereço para abrir a localização no Google Maps.

## Funcionalidades
A página carrega `dados.json` com `fetch` e `async/await`, verifica `resposta.ok` e apresenta uma mensagem caso ocorra um erro. Os cartões são criados a partir de um elemento `<template>` e os dados são inseridos com `textContent`.

É possível pesquisar por nome, cidade ou palavras-chave, filtrar por categoria e ordenar por nome, cidade ou categoria. O resumo é recalculado com `reduce`. Os favoritos são guardados no `localStorage` usando `JSON.stringify` e restaurados quando a página é aberta novamente.

## Como testar
Abra a pasta do site com o Live Server do VS Code. O `fetch` pode ser bloqueado se o arquivo HTML for aberto diretamente pelo endereço `file://`.


### Como abrir o projeto

Para testar o carregamento do arquivo `dados.json` com `fetch`, abra a pasta pelo VS Code e inicie o **Live Server**. O navegador bloqueia esse carregamento quando o HTML é aberto diretamente por duplo clique (`file://`). Nessa situação, a página inicial continua funcionando normalmente e o catálogo possui dados de apoio para permitir a visualização local. No GitHub Pages, o catálogo carrega o arquivo `dados.json` normalmente.
