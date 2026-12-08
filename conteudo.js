/* =====================================================================
   CONTEÚDO DO SITE COOKILI
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa editar para mudar textos,
   preços, sabores, telefone, endereço e redes sociais.

   REGRAS SIMPLES (para não quebrar o site):
   1. Altere apenas o que está ENTRE ASPAS "assim".
   2. Não apague vírgulas, chaves { } ou colchetes [ ].
   3. Para usar aspas dentro de um texto, use aspas simples: 'assim'.
   4. Preços: escreva só o número com vírgula, ex.: "12,00".
   5. Depois de salvar, aguarde 1 ou 2 minutos e recarregue o site.

   Passo a passo completo no arquivo README.md.
   ===================================================================== */

window.COOKILI = {

  /* ---------- MARCA ---------- */
  nome: "Cookili",

  /* ---------- CONTATO E PEDIDOS ---------- */
  contato: {
    // Telefone exibido no site
    telefone: "(11) 99644-3658",

    // WhatsApp que recebe os pedidos: 55 + DDD + número, só números
    whatsapp: "5511996443658",

    endereco: "Rua dos Cookies, 123 - SP",
    horario: "Aberto das 8h às 20h",

    // Link do Google Maps (opcional). Deixe "" para gerar automaticamente
    // a partir do endereço acima.
    mapa: ""
  },

  /* ---------- REDES SOCIAIS ----------
     Deixe "" (vazio) para esconder o ícone. */
  redes: {
    instagram: "https://www.instagram.com/cookili.cookies",
    facebook: "",
    tiktok: ""
  },

  /* ---------- TOPO DA PÁGINA ---------- */
  destaque: {
    selo: "🍪 Cookies fresquinhos todos dias",
    tituloLinha1: "Felicidade",
    tituloLinha2: "Artesanal",
    texto: "Cookies artesanais feitos com amor, ingredientes premium e um toque de magia. Experimente a perfeição quentinha e macia em cada mordida.",
    imagem: "imagens/hero.jpg",
    numeros: [
      { valor: "500+", legenda: "Clientes Felizes" },
      { valor: "6",    legenda: "Sabores Únicos" },
      { valor: "4.9",  legenda: "Avaliação" }
    ]
  },

  /* ---------- CARDÁPIO ----------
     Para ADICIONAR um sabor: copie um bloco { ... }, cole abaixo do
     último (com vírgula entre eles) e troque os dados.
     Para REMOVER: apague o bloco inteiro { ... } e a vírgula.
     Para ESCONDER temporariamente: mude disponivel para false.
     Imagens: envie a foto para a pasta "imagens" (quadrada, ~800x800).
     Sem foto ainda? Deixe imagem: "" e o site mostra "Foto em breve". */
  cardapio: {
    etiqueta: "Nosso Cardápio",
    titulo: "Favoritos do Público",
    texto: "Descubra nossos cookies mais amados, feitos fresquinhos toda manhã com os melhores ingredientes.",
    produtos: [
      {
        nome: "Tradicional",
        preco: "14,00",
        descricao: "O clássico irresistível: massa tradicional com muitas gotas de chocolate meio amargo.",
        imagem: "imagens/tradicional.jpg",
        disponivel: true
      },
      {
        nome: "Nozes",
        preco: "16,00",
        descricao: "Massa tradicional, pedaços de nozes e gotas de chocolate meio amargo.",
        imagem: "imagens/nozes.jpg",
        disponivel: true
      },
      {
        nome: "Recheio de Nutella",
        preco: "16,00",
        descricao: "Massa tradicional com bastante recheio de Nutella.",
        imagem: "imagens/recheio-de-nutella.jpg",
        disponivel: true
      },
      {
        nome: "Ninho com Nutella",
        preco: "16,00",
        descricao: "Massa de leite ninho, super recheado com Nutella e finalizado com leite ninho por cima.",
        imagem: "",
        disponivel: true
      },
      {
        nome: "Três Chocolates",
        preco: "16,00",
        descricao: "Deliciosa massa de cacau, gotas de chocolate ao leite e chocolate branco.",
        imagem: "imagens/tres-chocolates.jpg",
        disponivel: true
      },
      {
        nome: "Marmitinha",
        preco: "16,00",
        descricao: "Massa de leite ninho, recheado com Nutella e finalizado com leite ninho por cima. Siiim, pode ir no micro-ondas e quentinho fica melhor ainda!",
        imagem: "imagens/marmitinha.jpg",
        disponivel: true
      }
    ]
  },

  /* ---------- ENCOMENDAS E EVENTOS ----------
     Pedidos em maior quantidade (empresas, festas, brindes).
     O botão abre o WhatsApp com uma mensagem de encomenda já pronta.
     - tipos: opções que aparecem no campo "Para quê?"
     - quantidadeMinima: menor quantidade aceita no formulário
     - beneficios: lista de vantagens (pode adicionar ou remover linhas) */
  encomendas: {
    menu: "Encomendas",
    etiqueta: "Encomendas e Eventos",
    titulo: "Cookies para o seu evento",
    texto: "Vai receber clientes, presentear a equipe ou celebrar uma data especial? Fazemos encomendas em maior quantidade com preço especial.",
    beneficios: [
      "Preço especial para grandes quantidades",
      "Eventos corporativos, reuniões e coffee breaks",
      "Festas, aniversários e casamentos",
      "Brindes e lembrancinhas personalizadas"
    ],
    tipos: [
      "Evento corporativo",
      "Festa ou aniversário",
      "Casamento",
      "Brindes e lembrancinhas",
      "Outro"
    ],
    quantidadeMinima: 20,
    botao: "Pedir orçamento pelo WhatsApp"
  },

  /* ---------- NOSSA HISTÓRIA ----------
     Use **palavra** para deixar em negrito. */
  sobre: {
    titulo: "Nossa História",
    subtitulo: "A Cookili fabrica cookies artesanais, com produtos de qualidade e sem nenhum conservante.",
    paragrafos: [
      "A Cookili nasceu em 2019, na cozinha de casa. Tudo começou com uma receita feita com muito carinho para receber convidados e amigos, e ela deu tão certo que eles não paravam de pedir mais.",
      "Os pedidos viraram encomendas, as encomendas viraram um hobby, que logo se transformou em empreendedorismo. Naquela época, eu estava afastada do emprego para cuidar do meu filho, que precisava de mim, e os cookies passaram a fazer parte da nossa rotina. Comecei a vender os cookies em grandes empresas, até que veio a pandemia.",
      "Passada a pandemia, voltei para a cozinha com o mesmo carinho de sempre. Foi assim que nasceu a Cookili como ela é hoje: cookies feitos à mão, vendidos por encomenda e em alguns eventos, levando um pedacinho dessa história em cada mordida."
    ],
    // icone pode ser: "coracao", "medalha", "pessoas", "estrela", "folha"
    diferenciais: [
      { icone: "coracao", titulo: "Feitos com Amor", texto: "Cada cookie é preparado à mão com dedicação e carinho, como se fosse para nossa própria família." },
      { icone: "medalha", titulo: "Ingredientes Premium", texto: "Selecionamos os melhores ingredientes do mercado, sem nenhum conservante, para garantir sabor e qualidade incomparáveis." },
      { icone: "pessoas", titulo: "Comunidade Feliz", texto: "Mais de 500 clientes satisfeitos que confiam em nós para adoçar seus momentos especiais." }
    ]
  },

  /* ---------- PRÓXIMAS FEIRAS ----------
     Cada feira é um bloco { ... }. Para ADICIONAR: copie um bloco,
     cole abaixo do último (com vírgula entre eles) e troque os dados.

     - data: dia da feira no formato DD/MM/AAAA, ex.: "05/12/2026"
     - dataFim: último dia, se durar mais de um dia (senão deixe "")
     - endereco: usado no botão "Como chegar" (Google Maps)
     - link: página/Instagram da feira (opcional, deixe "" se não houver)
     - mostrar: true para aparecer no site, false para esconder

     Feiras que já passaram somem do site sozinhas, e a lista é
     ordenada por data automaticamente. Se não houver nenhuma feira
     futura, aparece o texto de "semFeiras". */
  feiras: {
    etiqueta: "Agenda",
    titulo: "Próximas Feiras",
    texto: "Venha provar nossos cookies pessoalmente! Confira onde estaremos nas próximas semanas.",
    semFeiras: "Novas datas em breve! Acompanhe nosso Instagram para não perder nenhuma feira.",
    lista: [
      {
        nome: "Natal Radical - AGUARDANDO CONFIRMAÇÃO",
        data: "09/12/2026",
        dataFim: "23/12/2026",
        horario: "14h às 22h",
        local: "Praça Ayrton Senna",
        endereco: "Rua Curitiba, 290 - Paraíso - São Paulo, SP",
        link: "",
        mostrar: true
      },
      {
        nome: "Outra Feira (modelo)",
        data: "13/12/2026",
        dataFim: "",
        horario: "9h às 15h",
        local: "Praça Exemplo",
        endereco: "Praça Exemplo - São Paulo, SP",
        link: "",
        mostrar: false
      }
    ]
  },

  /* ---------- CHAMADA FINAL ---------- */
  chamada: {
    titulo: "Bateu aquela vontade?",
    texto: "Visite-nos hoje ou peça online para retirada. Cookies fresquinhos estão a poucas mordidas de distância.",
    botao: "Pedir para Retirada"
  },

  /* ---------- MENSAGEM DO WHATSAPP ----------
     Texto inicial quando o cliente clica em "Peça Agora". */
  mensagemWhatsapp: "Olá, Cookili! Gostaria de fazer um pedido 🍪"
};
