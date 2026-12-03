const lista = document.querySelector("#lista");
const resumo = document.querySelector("#resumo");
const filtros = document.querySelector("#filtros");
const modelo = document.querySelector("#modelo-museu");
const seletorCategoria = document.querySelector("#categoria");
const seletorCidade = document.querySelector("#cidade");
const mensagemVazia = document.querySelector("#vazio");

let museus = [];
const chaveFavoritos = "minas-em-memoria-favoritos";

function lerFavoritos() {
    try {
        return new Set(JSON.parse(localStorage.getItem(chaveFavoritos) ?? "[]"));
    } catch (erro) {
        return new Set();
    }
}

let favoritos = lerFavoritos();

const dadosAlternativos = [
    {
        "id": 1,
        "nome": "Instituto Inhotim",
        "categoria": "Arte e natureza",
        "descricao": "Um museu a céu aberto que reúne arte contemporânea, jardins botânicos e instalações espalhadas por uma grande área verde.",
        "ativo": true,
        "tags": [
            "arte contemporânea",
            "jardins",
            "natureza"
        ],
        "local": {
            "cidade": "Brumadinho",
            "endereco": "Rua B, 20 – Inhotim, Brumadinho – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/inhotim.webp",
        "textoImagem": "Vista dos jardins e pavilhões de arte do Instituto Inhotim",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Instituto+Inhotim+Brumadinho+MG",
        "destaque": "Arte e natureza"
    },
    {
        "id": 2,
        "nome": "Museu da Inconfidência",
        "categoria": "História",
        "descricao": "Instalado na antiga Casa de Câmara e Cadeia, preserva documentos e objetos ligados à Inconfidência Mineira e ao período colonial.",
        "ativo": true,
        "tags": [
            "história",
            "memória",
            "período colonial"
        ],
        "local": {
            "cidade": "Ouro Preto",
            "endereco": "Praça Tiradentes, 139 – Centro, Ouro Preto – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/museu-inconfidencia.webp",
        "textoImagem": "Fachada histórica do Museu da Inconfidência na Praça Tiradentes",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+da+Inconfidencia+Ouro+Preto+MG",
        "destaque": "Memória da Inconfidência"
    },
    {
        "id": 3,
        "nome": "MM Gerdau – Museu das Minas e do Metal",
        "categoria": "Ciência e mineração",
        "descricao": "Apresenta a história da mineração, dos minerais e da metalurgia por meio de exposições interativas.",
        "ativo": true,
        "tags": [
            "mineração",
            "ciência",
            "minerais"
        ],
        "local": {
            "cidade": "Belo Horizonte",
            "endereco": "Praça da Liberdade, 680 – Funcionários, Belo Horizonte – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/mm-gerdau.webp",
        "textoImagem": "Prédio do MM Gerdau, na Praça da Liberdade, em Belo Horizonte",
        "mapa": "https://www.google.com/maps/search/?api=1&query=MM+Gerdau+Museu+das+Minas+e+do+Metal+Belo+Horizonte",
        "destaque": "Mineração e metalurgia"
    },
    {
        "id": 4,
        "nome": "Museu de Artes e Ofícios",
        "categoria": "Trabalho e cotidiano",
        "descricao": "Reúne ferramentas, máquinas e objetos que mostram ofícios e formas de trabalho no Brasil entre os séculos XVIII e XX.",
        "ativo": true,
        "tags": [
            "trabalho",
            "ofícios",
            "cotidiano"
        ],
        "local": {
            "cidade": "Belo Horizonte",
            "endereco": "Praça Rui Barbosa, 600 – Centro, Belo Horizonte – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/museu-artes-oficios.webp",
        "textoImagem": "Fachada do Museu de Artes e Ofícios próximo à Praça da Estação",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+de+Artes+e+Oficios+Belo+Horizonte",
        "destaque": "Trabalho e cotidiano"
    },
    {
        "id": 5,
        "nome": "Museu Casa dos Contos",
        "categoria": "História",
        "descricao": "O casarão histórico apresenta aspectos da economia colonial, da mineração e também da escravidão no Brasil.",
        "ativo": true,
        "tags": [
            "história",
            "memória",
            "período colonial"
        ],
        "local": {
            "cidade": "Ouro Preto",
            "endereco": "Rua São José, 12 – Centro, Ouro Preto – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/casa-dos-contos.webp",
        "textoImagem": "Fachada da histórica Casa dos Contos, em Ouro Preto",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+Casa+dos+Contos+Ouro+Preto",
        "destaque": "O ciclo do ouro"
    },
    {
        "id": 6,
        "nome": "Museu de Congonhas",
        "categoria": "Arte e patrimônio",
        "descricao": "Ajuda a compreender a história e a importância artística do Santuário do Bom Jesus de Matosinhos e das obras de Aleijadinho.",
        "ativo": true,
        "tags": [
            "arte",
            "patrimônio",
            "cultura"
        ],
        "local": {
            "cidade": "Congonhas",
            "endereco": "Alameda Cidade de Matosinhos de Portugal, s/n – Basílica, Congonhas – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/museu-congonhas.webp",
        "textoImagem": "Museu de Congonhas próximo ao Santuário do Bom Jesus de Matosinhos",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+de+Congonhas+MG",
        "destaque": "Arte sacra e patrimônio"
    },
    {
        "id": 7,
        "nome": "Museu Mariano Procópio",
        "categoria": "História",
        "descricao": "Seu acervo reúne pinturas, mobiliário, documentos e objetos relacionados à história brasileira, com destaque para o período imperial.",
        "ativo": true,
        "tags": [
            "história",
            "memória",
            "período colonial"
        ],
        "local": {
            "cidade": "Juiz de Fora",
            "endereco": "Rua Mariano Procópio, 1.100 – Mariano Procópio, Juiz de Fora – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/mariano-procopio.webp",
        "textoImagem": "Vista do conjunto histórico e dos jardins do Museu Mariano Procópio",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+Mariano+Procopio+Juiz+de+Fora",
        "destaque": "História do Brasil"
    },
    {
        "id": 8,
        "nome": "Museu de Sant'Ana",
        "categoria": "Arte e patrimônio",
        "descricao": "Instalado em uma antiga cadeia, reúne centenas de imagens de Sant'Ana, produzidas por artistas de diferentes épocas e regiões do país.",
        "ativo": true,
        "tags": [
            "arte",
            "patrimônio",
            "cultura"
        ],
        "local": {
            "cidade": "Tiradentes",
            "endereco": "Rua Direita, 93 – Centro, Tiradentes – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/museu-santana.webp",
        "textoImagem": "Fachada do Museu de Sant'Ana em um casarão histórico de Tiradentes",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+de+SantAna+Tiradentes+MG",
        "destaque": "Imagens de Sant’Ana"
    },
    {
        "id": 9,
        "nome": "Museu do Oratório",
        "categoria": "Arte e patrimônio",
        "descricao": "Possui uma coleção de oratórios e imagens religiosas dos séculos XVII ao XX, mostrando diferentes formas de devoção.",
        "ativo": true,
        "tags": [
            "arte",
            "patrimônio",
            "cultura"
        ],
        "local": {
            "cidade": "Ouro Preto",
            "endereco": "Adro da Igreja do Carmo, 28 – Centro, Ouro Preto – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/museu-oratorio.webp",
        "textoImagem": "Fachada do Museu do Oratório ao lado da Igreja de Nossa Senhora do Carmo",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+do+Oratorio+Ouro+Preto",
        "destaque": "Arte religiosa"
    },
    {
        "id": 10,
        "nome": "Museu do Diamante",
        "categoria": "Ciência e mineração",
        "descricao": "Preserva objetos, documentos e instrumentos que ajudam a contar a história da mineração de ouro e diamantes na região.",
        "ativo": true,
        "tags": [
            "mineração",
            "ciência",
            "minerais"
        ],
        "local": {
            "cidade": "Diamantina",
            "endereco": "Praça Lobo de Mesquita, 266 – Centro, Diamantina – MG (Casa da Chica da Silva).",
            "rotulo": "Localização atual"
        },
        "imagem": "imagens/museu-diamante.webp",
        "textoImagem": "Fachada da Casa da Chica da Silva, sede provisória do Museu do Diamante",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+do+Diamante+Casa+da+Chica+da+Silva+Diamantina",
        "destaque": "Memória da mineração"
    },
    {
        "id": 11,
        "nome": "Memorial Minas Gerais Vale",
        "categoria": "Cultura mineira",
        "descricao": "Um espaço interativo que apresenta costumes, tradições, personagens e momentos importantes da história de Minas.",
        "ativo": true,
        "tags": [
            "cultura",
            "tradições",
            "Minas Gerais"
        ],
        "local": {
            "cidade": "Belo Horizonte",
            "endereco": "Praça da Liberdade, 640 – Funcionários, Belo Horizonte – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/memorial-minas.webp",
        "textoImagem": "Fachada do Memorial Minas Gerais Vale na Praça da Liberdade",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Memorial+Minas+Gerais+Vale+Belo+Horizonte",
        "destaque": "Identidade mineira"
    },
    {
        "id": 12,
        "nome": "Museu Casa Guimarães Rosa",
        "categoria": "Literatura",
        "descricao": "Na casa onde nasceu o escritor, o museu preserva objetos, fotografias e documentos sobre sua vida e sua obra literária.",
        "ativo": true,
        "tags": [
            "literatura",
            "Guimarães Rosa",
            "memória"
        ],
        "local": {
            "cidade": "Cordisburgo",
            "endereco": "Rua Padre João, 744 – Centro, Cordisburgo – MG.",
            "rotulo": "Localização"
        },
        "imagem": "imagens/casa-guimaraes-rosa.webp",
        "textoImagem": "Casa onde nasceu Guimarães Rosa, atualmente Museu Casa Guimarães Rosa",
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+Casa+Guimaraes+Rosa+Cordisburgo",
        "destaque": "Literatura e sertão"
    },
    {
        "id": 13,
        "nome": "Museu dos Dinossauros de Peirópolis",
        "categoria": "Ciência e paleontologia",
        "descricao": "Reúne fósseis de dinossauros e de outros animais pré-históricos encontrados na região, além de réplicas e exposições sobre paleontologia. Integra o Complexo Cultural e Científico de Peirópolis, ligado à UFTM.",
        "imagem": "imagens/museu-dinossauros.webp",
        "textoImagem": "Exposição de fósseis ou réplica de dinossauro no Museu dos Dinossauros de Peirópolis",
        "destaque": "Ciência e paleontologia",
        "ativo": true,
        "tags": [
            "dinossauros",
            "fósseis",
            "paleontologia",
            "geoparque"
        ],
        "local": {
            "cidade": "Uberaba",
            "endereco": "Rua Estanislau Collenghi, 194 – Peirópolis, Uberaba – MG.",
            "rotulo": "Localização"
        },
        "mapa": "https://www.google.com/maps/search/?api=1&query=Museu+dos+Dinossauros+Peiropolis+Uberaba"
    }
]

async function carregarMuseus() {
    try {
        const resposta = await fetch("dados.json");
        if (!resposta.ok) throw new Error(`Erro ${resposta.status}`);
        museus = await resposta.json();
    } catch (erro) {
        if (window.location.protocol === "file:") {
            museus = dadosAlternativos;
            console.info("Catálogo aberto localmente: usando os dados de apoio porque o navegador bloqueia o fetch em file://.");
        } else {
            resumo.textContent = "Não foi possível carregar o catálogo. Atualize a página ou tente novamente mais tarde.";
            console.error("Erro ao carregar dados.json:", erro);
            return;
        }
    }

    const categorias = [...new Set(museus.map((museu) => museu.categoria))]
        .toSorted((a, b) => a.localeCompare(b, "pt-BR"));

    categorias.forEach((categoria) => {
        const opcao = document.createElement("option");
        opcao.value = categoria;
        opcao.textContent = categoria;
        seletorCategoria.append(opcao);
    });

    const cidades = [...new Set(museus.map((museu) => museu.local.cidade))]
        .toSorted((a, b) => a.localeCompare(b, "pt-BR"));

    cidades.forEach((cidade) => {
        const opcao = document.createElement("option");
        opcao.value = cidade;
        opcao.textContent = cidade;
        seletorCidade.append(opcao);
    });

    mostrarMuseus();
}

function criarCartao(museu) {
    const cartao = modelo.content.firstElementChild.cloneNode(true);
    const imagem = cartao.querySelector(".imagem-museu");
    const botao = cartao.querySelector(".botao-favorito");
    const favorito = favoritos.has(museu.id);

    cartao.dataset.id = museu.id;
    imagem.src = museu.imagem;
    imagem.alt = museu.textoImagem;
    cartao.querySelector(".categoria-museu").textContent = museu.categoria;
    cartao.querySelector(".identificador").textContent = String(museu.id).padStart(2, "0");
    cartao.querySelector(".nome-museu").textContent = museu.nome;
    cartao.querySelector(".descricao-museu").textContent = museu.descricao;
    cartao.querySelector(".local-museu").textContent = `${museu.local.rotulo || "Localização"}: ${museu.local.endereco}`;
    cartao.querySelector(".tags-museu").textContent = `Temas: ${museu.tags.join(", ")}`;

    const linkMapa = cartao.querySelector(".link-mapa");
    if (museu.mapa) linkMapa.href = museu.mapa;
    else linkMapa.hidden = true;

    botao.setAttribute("aria-pressed", String(favorito));
    botao.textContent = favorito ? "★ Favorito" : "☆ Favoritar";
    return cartao;
}

function mostrarMuseus() {
    const dados = new FormData(filtros);
    const busca = String(dados.get("busca")).trim().toLocaleLowerCase("pt-BR");
    const categoria = dados.get("categoria");
    const cidade = dados.get("cidade");
    const ordem = dados.get("ordem");

    const visiveis = museus
        .filter((museu) => {
            const texto = [museu.nome, museu.categoria, museu.descricao,
                museu.local.cidade, museu.local.endereco, ...museu.tags]
                .join(" ").toLocaleLowerCase("pt-BR");
            return texto.includes(busca);
        })
        .filter((museu) => !categoria || museu.categoria === categoria)
        .filter((museu) => !cidade || museu.local.cidade === cidade)
        .filter((museu) => museu.ativo)
        .toSorted((a, b) => {
            if (ordem === "cidade") return a.local.cidade.localeCompare(b.local.cidade, "pt-BR");
            if (ordem === "categoria") return a.categoria.localeCompare(b.categoria, "pt-BR");
            return a.nome.localeCompare(b.nome, "pt-BR");
        });

    lista.replaceChildren(...visiveis.map(criarCartao));
    mensagemVazia.hidden = visiveis.length !== 0;

    const total = visiveis.reduce((soma) => soma + 1, 0);
    const totalFavoritos = visiveis.reduce(
        (soma, museu) => soma + (favoritos.has(museu.id) ? 1 : 0), 0
    );
    resumo.textContent = `${total} museu(s) encontrado(s) · ${totalFavoritos} favorito(s) nesta seleção`;
}

lista.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".botao-favorito");
    if (!botao) return;
    const id = Number(botao.closest(".cartao").dataset.id);

    if (favoritos.has(id)) favoritos.delete(id);
    else favoritos.add(id);

    localStorage.setItem(chaveFavoritos, JSON.stringify([...favoritos]));
    mostrarMuseus();
});

filtros.addEventListener("input", mostrarMuseus);
filtros.addEventListener("change", mostrarMuseus);
carregarMuseus();
