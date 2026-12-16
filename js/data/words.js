/**
 * Banco pedagógico curado para língua portuguesa (PT-BR).
 * Foco nas dificuldades relatadas:
 *  - Encontros consonantais com L (pl, bl, cl, fl, gl, tl)
 *  - Encontros consonantais com R (pr, br, cr, dr, fr, gr, tr, vr)
 *  - Dígrafo LH (e contraste com L)
 *  - Dígrafo CH
 *  - X com som de CH (/ʃ/) + dicas ortográficas reais
 *  - Separação silábica (incluindo ataque consonantal CV como "ô-ni-bus",
 *    encontros inseparáveis e dígrafos separáveis rr/ss)
 */

export const CATEGORY_META = {
  'encontro-l': {
    id: 'encontro-l',
    label: 'Encontros com L',
    shortLabel: 'Com L',
    badge: 'PL · BL · CL · FL',
    color: '#4F46E5',
    description: 'Palavras em que o L vem logo depois de outra consoante, como placa e simples.'
  },
  'encontro-r': {
    id: 'encontro-r',
    label: 'Encontros com R',
    shortLabel: 'Com R',
    badge: 'PR · BR · CR · TR',
    color: '#EA580C',
    description: 'Palavras em que o R vibra junto com outra consoante, como prato e estrela.'
  },
  'digrafo-lh': {
    id: 'digrafo-lh',
    label: 'Dígrafo LH',
    shortLabel: 'LH',
    badge: 'LH',
    color: '#0D9488',
    description: 'Som suave do LH, diferente do L sozinho (como folha, coelho e bolha).'
  },
  'digrafo-ch': {
    id: 'digrafo-ch',
    label: 'Dígrafo CH',
    shortLabel: 'CH',
    badge: 'CH',
    color: '#7C3AED',
    description: 'Palavras escritas com CH, como chuva, chave e chocolate.'
  },
  'x-som-ch': {
    id: 'x-som-ch',
    label: 'X com som de CH',
    shortLabel: 'X (som CH)',
    badge: 'X = /ʃ/',
    color: '#DB2777',
    description: 'Palavras onde a letra X tem o mesmo som de CH (como peixe, caixa e abacaxi).'
  },
  'digrafo-nh': {
    id: 'digrafo-nh',
    label: 'Dígrafo NH',
    shortLabel: 'NH',
    badge: 'NH',
    color: '#0F766E',
    description: 'Som do NH, como em ninho, galinha e banho.'
  },
  'r-forte': {
    id: 'r-forte',
    label: 'R forte e RR',
    shortLabel: 'R forte / RR',
    badge: 'RR',
    color: '#B91C1C',
    description: 'R forte no começo da palavra (rato) ou RR entre vogais (carro).'
  },
  'coda-r': {
    id: 'coda-r',
    label: 'R no fim da sílaba',
    shortLabel: 'R no fim',
    badge: 'POR-TA',
    color: '#C2410C',
    description: 'O R que fecha a sílaba e costuma sumir na fala: porta, carta, verde.'
  },
  'som-s': {
    id: 'som-s',
    label: 'Som de S (S, SS, C, Ç)',
    shortLabel: 'S / SS / Ç',
    badge: 'S · SS · Ç',
    color: '#9333EA',
    description: 'Letras diferentes com o mesmo som de S: sapato, pássaro, cebola, maçã.'
  },
  'm-n': {
    id: 'm-n',
    label: 'M ou N antes de consoante',
    shortLabel: 'M / N',
    badge: 'M antes de P/B',
    color: '#2563EB',
    description: 'Antes de P e B usamos M (campo, bomba); antes das outras, N (ponte).'
  },
  'gu-qu': {
    id: 'gu-qu',
    label: 'GU e QU',
    shortLabel: 'GU / QU',
    badge: 'GU · QU',
    color: '#65A30D',
    description: 'Palavras com QU e GU, como queijo, foguete e esquilo.'
  },
  silabas: {
    id: 'silabas',
    label: 'Separação Especial',
    shortLabel: 'Sílabas',
    badge: 'Ô-NI-BUS',
    color: '#0284C7',
    description: 'Palavras ótimas para treinar o ritmo das sílabas batendo palmas.'
  }
};

export const WORDS = [
  // === ENCONTROS COM L ===
  { word: 'placa', syllables: ['pla', 'ca'], category: 'encontro-l', focus: 'pl', emoji: '🪧', hint: 'Aviso na rua ou parede.', rule: 'Sinta a língua encostar no céu da boca no L de PLA-ca.' },
  { word: 'simples', syllables: ['sim', 'ples'], category: 'encontro-l', focus: 'pl', emoji: '✨', hint: 'Algo fácil, sem complicação.', rule: 'Atenção ao final: não é "simpes", tem o L escondido em PLES!' },
  { word: 'blusa', syllables: ['blu', 'sa'], category: 'encontro-l', focus: 'bl', emoji: '👕', hint: 'Roupa que vestimos na parte de cima.', rule: 'BL andam sempre juntos: BLU-sa.' },
  { word: 'claro', syllables: ['cla', 'ro'], category: 'encontro-l', focus: 'cl', emoji: '☀️', hint: 'O contrário de escuro.', rule: 'CL junta o som do C com o L: CLA-ro.' },
  { word: 'planta', syllables: ['plan', 'ta'], category: 'encontro-l', focus: 'pl', emoji: '🪴', hint: 'Ser vivo verde com folhas.', rule: 'PLAN-ta começa com o grupo PL.' },
  { word: 'planeta', syllables: ['pla', 'ne', 'ta'], category: 'encontro-l', focus: 'pl', emoji: '🪐', hint: 'A Terra e Marte são exemplos.', rule: 'PLA-ne-ta: o PL fica na primeira sílaba.' },
  { word: 'problema', syllables: ['pro', 'ble', 'ma'], category: 'encontro-l', focus: 'bl', emoji: '🧩', hint: 'Desafio que precisamos resolver.', rule: 'Tem dois encontros! PR em PRO e BL em BLE.' },
  { word: 'floresta', syllables: ['flo', 'res', 'ta'], category: 'encontro-l', focus: 'fl', emoji: '🌲', hint: 'Lugar cheio de árvores.', rule: 'Começa com FL bem suave: FLO-res-ta.' },
  { word: 'flauta', syllables: ['flau', 'ta'], category: 'encontro-l', focus: 'fl', emoji: '🪈', hint: 'Instrumento musical de sopro.', rule: 'FLAU-ta: o FL não se separa.' },
  { word: 'bicicleta', syllables: ['bi', 'ci', 'cle', 'ta'], category: 'encontro-l', focus: 'cl', emoji: '🚲', hint: 'Veículo de duas rodas com pedal.', rule: 'O CL aparece na terceira sílaba: bi-ci-CLE-ta.' },
  { word: 'atleta', syllables: ['a', 'tle', 'ta'], category: 'encontro-l', focus: 'tl', emoji: '🏃', hint: 'Pessoa que pratica esportes.', rule: 'A-TLE-ta: o TL fica junto na sílaba do meio.' },
  { word: 'globo', syllables: ['glo', 'bo'], category: 'encontro-l', focus: 'gl', emoji: '🌍', hint: 'Esfera com o mapa do mundo.', rule: 'GL juntos no começo: GLO-bo.' },
  { word: 'clima', syllables: ['cli', 'ma'], category: 'encontro-l', focus: 'cl', emoji: '🌦️', hint: 'Como está o tempo na região.', rule: 'CLI-ma começa com CL.' },
  { word: 'clube', syllables: ['clu', 'be'], category: 'encontro-l', focus: 'cl', emoji: '🏊', hint: 'Lugar de lazer com piscina e esportes.', rule: 'CLU-be tem o L logo depois do C.' },
  { word: 'bloco', syllables: ['blo', 'co'], category: 'encontro-l', focus: 'bl', emoji: '🧱', hint: 'Peça de montar ou caderno de folhas.', rule: 'BLO-co começa com BL.' },
  { word: 'flecha', syllables: ['fle', 'cha'], category: 'encontro-l', focus: 'fl', emoji: '🏹', hint: 'Usada junto com o arco.', rule: 'Tem FL no começo e CH no final: FLE-CHA!' },
  { word: 'dupla', syllables: ['du', 'pla'], category: 'encontro-l', focus: 'pl', emoji: '👯', hint: 'Grupo de duas pessoas.', rule: 'O PL aparece no fim: du-PLA.' },
  { word: 'completo', syllables: ['com', 'ple', 'to'], category: 'encontro-l', focus: 'pl', emoji: '✅', hint: 'Inteiro, sem faltar nada.', rule: 'com-PLE-to: sinta o L no meio da palavra.' },
  { word: 'neblina', syllables: ['ne', 'bli', 'na'], category: 'encontro-l', focus: 'bl', emoji: '🌫️', hint: 'Nuvem baixa que deixa tudo branco.', rule: 'ne-BLI-na: BL fica junto na sílaba do meio.' },

  // === ENCONTROS COM R ===
  { word: 'prato', syllables: ['pra', 'to'], category: 'encontro-r', focus: 'pr', emoji: '🍽️', hint: 'Onde colocamos a comida.', rule: 'Cuidado para não virar "pato": sinta o R vibrar em PRA-to.' },
  { word: 'braço', syllables: ['bra', 'ço'], category: 'encontro-r', focus: 'br', emoji: '💪', hint: 'Parte do corpo ligada à mão.', rule: 'BR juntos no começo: BRA-ço.' },
  { word: 'cravo', syllables: ['cra', 'vo'], category: 'encontro-r', focus: 'cr', emoji: '🌺', hint: 'Flor perfumada ou tempero.', rule: 'CR juntos: CRA-vo.' },
  { word: 'fruta', syllables: ['fru', 'ta'], category: 'encontro-r', focus: 'fr', emoji: '🍓', hint: 'Maçã, banana e morango são exemplos.', rule: 'FR juntos: FRU-ta.' },
  { word: 'grande', syllables: ['gran', 'de'], category: 'encontro-r', focus: 'gr', emoji: '🐘', hint: 'O contrário de pequeno.', rule: 'GRAN-de começa com GR.' },
  { word: 'livro', syllables: ['li', 'vro'], category: 'encontro-r', focus: 'vr', emoji: '📖', hint: 'Cheio de páginas para ler.', rule: 'VR juntos na última sílaba: li-VRO.' },
  { word: 'estrela', syllables: ['es', 'tre', 'la'], category: 'encontro-r', focus: 'tr', emoji: '⭐', hint: 'Brilha no céu à noite.', rule: 'TR ficam juntos na sílaba do meio: es-TRE-la.' },
  { word: 'alegre', syllables: ['a', 'le', 'gre'], category: 'encontro-r', focus: 'gr', emoji: '😄', hint: 'Quem está feliz e sorridente.', rule: 'O GR fica na última sílaba: a-le-GRE.' },
  { word: 'dragão', syllables: ['dra', 'gão'], category: 'encontro-r', focus: 'dr', emoji: '🐉', hint: 'Criatura de histórias que solta fogo.', rule: 'DR juntos: DRA-gão.' },
  { word: 'trilha', syllables: ['tri', 'lha'], category: 'encontro-r', focus: 'tr', emoji: '🥾', hint: 'Caminho no meio da natureza.', rule: 'Combina TR no início e LH no fim: TRI-LHA.' },
  { word: 'brilho', syllables: ['bri', 'lho'], category: 'encontro-r', focus: 'br', emoji: '💫', hint: 'Luz forte que cintila.', rule: 'Combina BR no início e LH no fim: BRI-LHO.' },
  { word: 'presente', syllables: ['pre', 'sen', 'te'], category: 'encontro-r', focus: 'pr', emoji: '🎁', hint: 'Ganhamos no aniversário.', rule: 'PRE-sen-te começa com PR.' },
  { word: 'princesa', syllables: ['prin', 'ce', 'sa'], category: 'encontro-r', focus: 'pr', emoji: '👑', hint: 'Personagem de contos de fadas.', rule: 'PRIN-ce-sa começa com PR.' },
  { word: 'vidro', syllables: ['vi', 'dro'], category: 'encontro-r', focus: 'dr', emoji: '🪟', hint: 'Material transparente da janela.', rule: 'DR ficam juntos: vi-DRO.' },
  { word: 'zebra', syllables: ['ze', 'bra'], category: 'encontro-r', focus: 'br', emoji: '🦓', hint: 'Animal com listras pretas e brancas.', rule: 'BR ficam juntos: ze-BRA.' },
  { word: 'tigre', syllables: ['ti', 'gre'], category: 'encontro-r', focus: 'gr', emoji: '🐯', hint: 'Grande felino listrado.', rule: 'GR ficam juntos: ti-GRE.' },
  { word: 'frio', syllables: ['fri', 'o'], category: 'encontro-r', focus: 'fr', emoji: '❄️', hint: 'O contrário de calor.', rule: 'FR no começo e hiato no fim: FRI-o.' },
  { word: 'troca', syllables: ['tro', 'ca'], category: 'encontro-r', focus: 'tr', emoji: '🔄', hint: 'Dar uma coisa e receber outra.', rule: 'Com R vira TRO-ca; sem R seria "toca"!' },
  { word: 'quadro', syllables: ['qua', 'dro'], category: 'encontro-r', focus: 'dr', emoji: '🖼️', hint: 'Pintura pendurada na parede.', rule: 'DR ficam juntos: qua-DRO.' },
  { word: 'palavra', syllables: ['pa', 'la', 'vra'], category: 'encontro-r', focus: 'vr', emoji: '💬', hint: 'Formada por sílabas e letras.', rule: 'O VR aparece no final: pa-la-VRA.' },
  { word: 'criança', syllables: ['cri', 'an', 'ça'], category: 'encontro-r', focus: 'cr', emoji: '👧', hint: 'Quem está na infância.', rule: 'CR no começo: CRI-an-ça.' },

  // === DÍGRAFO LH ===
  { word: 'alho', syllables: ['a', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🧄', hint: 'Tempero muito usado na comida.', rule: 'LH forma um único som e nunca se separa: a-LHO.' },
  { word: 'folha', syllables: ['fo', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🍃', hint: 'Parte verde da árvore ou página de caderno.', rule: 'fo-LHA: a língua encosta mais larga no céu da boca.' },
  { word: 'milho', syllables: ['mi', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🌽', hint: 'Grão amarelo usado para fazer pipoca.', rule: 'mi-LHO tem o dígrafo LH.' },
  { word: 'coelho', syllables: ['co', 'e', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🐰', hint: 'Animal de orelhas compridas.', rule: 'co-e-LHO: três sílabas, terminando com LH.' },
  { word: 'abelha', syllables: ['a', 'be', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🐝', hint: 'Inseto que produz mel.', rule: 'a-be-LHA: o LH fica junto no fim.' },
  { word: 'olho', syllables: ['o', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '👁️', hint: 'Usamos para enxergar.', rule: 'o-LHO: duas sílabas.' },
  { word: 'toalha', syllables: ['to', 'a', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🛁', hint: 'Usamos para nos secar após o banho.', rule: 'to-a-LHA: três sílabas!' },
  { word: 'palhaço', syllables: ['pa', 'lha', 'ço'], category: 'digrafo-lh', focus: 'lh', emoji: '🤡', hint: 'Artista engraçado do circo.', rule: 'pa-LHA-ço: LH fica junto na sílaba do meio.' },
  { word: 'orelha', syllables: ['o', 're', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '👂', hint: 'Usamos para ouvir os sons.', rule: 'o-re-LHA: termina com LH.' },
  { word: 'joelho', syllables: ['jo', 'e', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🦵', hint: 'Articulação no meio da perna.', rule: 'jo-e-LHO: três sílabas.' },
  { word: 'bolha', syllables: ['bo', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🫧', hint: 'Esfera de sabão que voa no ar.', rule: 'Com LH vira BO-LHA; só com L seria "bola"!' },
  { word: 'telhado', syllables: ['te', 'lha', 'do'], category: 'digrafo-lh', focus: 'lh', emoji: '🏠', hint: 'Cobertura no topo da casa.', rule: 'te-LHA-do: LH na sílaba do meio.' },
  { word: 'bilhete', syllables: ['bi', 'lhe', 'te'], category: 'digrafo-lh', focus: 'lh', emoji: '📝', hint: 'Recado curto escrito no papel.', rule: 'bi-LHE-te: atenção ao som do LHE.' },
  { word: 'espelho', syllables: ['es', 'pe', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🪞', hint: 'Mostra o nosso reflexo.', rule: 'es-pe-LHO: termina com LH.' },
  { word: 'barulho', syllables: ['ba', 'ru', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🔊', hint: 'Som alto ou ruído.', rule: 'ba-ru-LHO: três sílabas.' },
  { word: 'medalha', syllables: ['me', 'da', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🏅', hint: 'Prêmio dado em competições.', rule: 'me-da-LHA: termina com LH.' },

  // === DÍGRAFO CH ===
  { word: 'chuva', syllables: ['chu', 'va'], category: 'digrafo-ch', focus: 'ch', emoji: '🌧️', hint: 'Água que cai das nuvens.', rule: 'CHU-va se escreve com CH, que nunca se separa.' },
  { word: 'chave', syllables: ['cha', 've'], category: 'digrafo-ch', focus: 'ch', emoji: '🔑', hint: 'Serve para abrir portas.', rule: 'CHA-ve começa com CH.' },
  { word: 'chapéu', syllables: ['cha', 'péu'], category: 'digrafo-ch', focus: 'ch', emoji: '👒', hint: 'Acessório que usamos na cabeça.', rule: 'CHA-péu se escreve com CH.' },
  { word: 'chocolate', syllables: ['cho', 'co', 'la', 'te'], category: 'digrafo-ch', focus: 'ch', emoji: '🍫', hint: 'Doce feito de cacau.', rule: 'CHO-co-la-te começa com CH.' },
  { word: 'cachorro', syllables: ['ca', 'chor', 'ro'], category: 'digrafo-ch', focus: 'ch', emoji: '🐶', hint: 'Melhor amigo de quatro patas.', rule: 'CH fica junto, mas RR se separa: ca-CHOR-ro!' },
  { word: 'mochila', syllables: ['mo', 'chi', 'la'], category: 'digrafo-ch', focus: 'ch', emoji: '🎒', hint: 'Levamos nas costas para a escola.', rule: 'mo-CHI-la usa CH na sílaba do meio.' },
  { word: 'bolacha', syllables: ['bo', 'la', 'cha'], category: 'digrafo-ch', focus: 'ch', emoji: '🍪', hint: 'Biscoito crocante para o lanche.', rule: 'bo-la-CHA termina com CH.' },
  { word: 'chinelo', syllables: ['chi', 'ne', 'lo'], category: 'digrafo-ch', focus: 'ch', emoji: '🩴', hint: 'Calçado aberto e confortável.', rule: 'CHI-ne-lo começa com CH.' },
  { word: 'lanche', syllables: ['lan', 'che'], category: 'digrafo-ch', focus: 'ch', emoji: '🥪', hint: 'Refeição rápida da tarde.', rule: 'lan-CHE termina com CH.' },
  { word: 'bicho', syllables: ['bi', 'cho'], category: 'digrafo-ch', focus: 'ch', emoji: '🐾', hint: 'Outro jeito de chamar um animal.', rule: 'bi-CHO se escreve com CH.' },
  { word: 'machado', syllables: ['ma', 'cha', 'do'], category: 'digrafo-ch', focus: 'ch', emoji: '🪓', hint: 'Ferramenta para cortar madeira.', rule: 'ma-CHA-do usa CH no meio.' },
  { word: 'salsicha', syllables: ['sal', 'si', 'cha'], category: 'digrafo-ch', focus: 'ch', emoji: '🌭', hint: 'Recheio clássico do cachorro-quente.', rule: 'sal-si-CHA termina com CH.' },
  { word: 'fechar', syllables: ['fe', 'char'], category: 'digrafo-ch', focus: 'ch', emoji: '🚪', hint: 'O contrário de abrir.', rule: 'fe-CHAR usa CH.' },

  // === X COM SOM DE CH (/ʃ/) ===
  { word: 'abacaxi', syllables: ['a', 'ba', 'ca', 'xi'], category: 'x-som-ch', focus: 'x', emoji: '🍍', hint: 'Fruta tropical com coroa de folhas.', rule: 'Palavras de origem indígena (tupi), como abacaxi, usam X!' },
  { word: 'peixe', syllables: ['pei', 'xe'], category: 'x-som-ch', focus: 'x', emoji: '🐟', hint: 'Animal que vive na água.', rule: 'Dica de ouro: depois de ditongo (ei, ai, ou), usamos X! (pei-XE)' },
  { word: 'caixa', syllables: ['cai', 'xa'], category: 'x-som-ch', focus: 'x', emoji: '📦', hint: 'Recipiente para guardar coisas.', rule: 'Dica de ouro: depois do ditongo "ai", usamos X! (cai-XA)' },
  { word: 'lixo', syllables: ['li', 'xo'], category: 'x-som-ch', focus: 'x', emoji: '🗑️', hint: 'O que descartamos na lixeira.', rule: 'li-XO tem som de CH, mas escreve com X.' },
  { word: 'xícara', syllables: ['xí', 'ca', 'ra'], category: 'x-som-ch', focus: 'x', emoji: '☕', hint: 'Onde tomamos chá ou leite quente.', rule: 'XÍ-ca-ra começa com X e tem acento no í.' },
  { word: 'bruxa', syllables: ['bru', 'xa'], category: 'x-som-ch', focus: 'x', emoji: '🧙‍♀️', hint: 'Personagem mágica com vassoura.', rule: 'Tem BR no início e X com som de CH no fim: BRU-XA.' },
  { word: 'mexer', syllables: ['me', 'xer'], category: 'x-som-ch', focus: 'x', emoji: '🥄', hint: 'Misturar com a colher ou movimentar.', rule: 'Dica de ouro: depois de "me-" no começo, quase sempre usamos X!' },
  { word: 'puxar', syllables: ['pu', 'xar'], category: 'x-som-ch', focus: 'x', emoji: '🧲', hint: 'O contrário de empurrar.', rule: 'pu-XAR se escreve com X.' },
  { word: 'baixo', syllables: ['bai', 'xo'], category: 'x-som-ch', focus: 'x', emoji: '⬇️', hint: 'O contrário de alto.', rule: 'Dica de ouro: depois do ditongo "ai", usamos X! (bai-XO)' },
  { word: 'faixa', syllables: ['fai', 'xa'], category: 'x-som-ch', focus: 'x', emoji: '🎗️', hint: 'Tira de tecido ou marca na rua.', rule: 'Dica de ouro: depois do ditongo "ai", usamos X! (fai-XA)' },
  { word: 'xadrez', syllables: ['xa', 'drez'], category: 'x-som-ch', focus: 'x', emoji: '♟️', hint: 'Jogo de tabuleiro com rei e rainha.', rule: 'XA-drez começa com X e tem DR na segunda sílaba!' },
  { word: 'enxada', syllables: ['en', 'xa', 'da'], category: 'x-som-ch', focus: 'x', emoji: '🌱', hint: 'Ferramenta usada na horta.', rule: 'Dica de ouro: depois de "en-" no começo, geralmente usamos X!' },
  { word: 'ameixa', syllables: ['a', 'mei', 'xa'], category: 'x-som-ch', focus: 'x', emoji: '🫐', hint: 'Fruta roxa e docinha.', rule: 'Dica de ouro: depois do ditongo "ei", usamos X! (a-mei-XA)' },
  { word: 'roxo', syllables: ['ro', 'xo'], category: 'x-som-ch', focus: 'x', emoji: '🟣', hint: 'Cor da uva e da berinjela.', rule: 'ro-XO tem som de CH, mas escreve com X.' },
  { word: 'mexerica', syllables: ['me', 'xe', 'ri', 'ca'], category: 'x-som-ch', focus: 'x', emoji: '🍊', hint: 'Fruta cítrica de gomos.', rule: 'Dica de ouro: depois de "me-" no começo, usamos X!' },
  { word: 'enxugar', syllables: ['en', 'xu', 'gar'], category: 'x-som-ch', focus: 'x', emoji: '🧽', hint: 'Secar a louça ou as mãos.', rule: 'Dica de ouro: depois de "en-" no começo, geralmente usamos X!' },

  // === SEPARAÇÃO SILÁBICA ESPECIAL ===
  { word: 'ônibus', syllables: ['ô', 'ni', 'bus'], category: 'silabas', focus: 'ô-ni-bus', emoji: '🚌', hint: 'Transporte coletivo da cidade.', rule: 'O N dá a mão para a vogal da frente: Ô - NI - BUS (não "on-ib-us")!' },
  { word: 'amigo', syllables: ['a', 'mi', 'go'], category: 'silabas', focus: 'a-mi-go', emoji: '🤝', hint: 'Pessoa querida com quem brincamos.', rule: 'Cada consoante entre vogais começa uma nova sílaba: A - MI - GO.' },
  { word: 'animal', syllables: ['a', 'ni', 'mal'], category: 'silabas', focus: 'a-ni-mal', emoji: '🦊', hint: 'Ser vivo da natureza.', rule: 'Igual a ônibus: A - NI - MAL.' },
  { word: 'escola', syllables: ['es', 'co', 'la'], category: 'silabas', focus: 'es-co-la', emoji: '🏫', hint: 'Lugar onde aprendemos todos os dias.', rule: 'O S fecha a primeira sílaba porque vem antes de consoante: ES - CO - LA.' },
  { word: 'telefone', syllables: ['te', 'le', 'fo', 'ne'], category: 'silabas', focus: 'te-le-fo-ne', emoji: '📞', hint: 'Usamos para conversar à distância.', rule: 'Quatro sílabas bem ritmadas: TE - LE - FO - NE.' },
  { word: 'árvore', syllables: ['ár', 'vo', 're'], category: 'silabas', focus: 'ár-vo-re', emoji: '🌳', hint: 'Tem tronco, galhos e folhas.', rule: 'ÁR - VO - RE: três palmas!' },
  { word: 'borboleta', syllables: ['bor', 'bo', 'le', 'ta'], category: 'silabas', focus: 'bor-bo-le-ta', emoji: '🦋', hint: 'Inseto de asas coloridas.', rule: 'Quatro palmas: BOR - BO - LE - TA.' },
  { word: 'passarinho', syllables: ['pas', 'sa', 'ri', 'nho'], category: 'silabas', focus: 'ss/nh', emoji: '🐦', hint: 'Ave pequena que canta.', rule: 'SS sempre se separa (PAS-SA), mas NH nunca se separa (NHO)!' },
  { word: 'computador', syllables: ['com', 'pu', 'ta', 'dor'], category: 'silabas', focus: 'com-pu-ta-dor', emoji: '💻', hint: 'Máquina usada para estudar e trabalhar.', rule: 'Quatro palmas: COM - PU - TA - DOR.' },
  { word: 'elefante', syllables: ['e', 'le', 'fan', 'te'], category: 'silabas', focus: 'e-le-fan-te', emoji: '🐘', hint: 'Animal grande com tromba.', rule: 'A primeira sílaba é só o E: E - LE - FAN - TE.' },
  { word: 'estrelinha', syllables: ['es', 'tre', 'li', 'nha'], category: 'silabas', focus: 'tr/nh', emoji: '🌟', hint: 'Estrela pequenininha.', rule: 'TR e NH nunca se separam: ES - TRE - LI - NHA.' },
  { word: 'geladeira', syllables: ['ge', 'la', 'dei', 'ra'], category: 'silabas', focus: 'dei', emoji: '🧊', hint: 'Deixa os alimentos fresquinhos.', rule: 'O ditongo EI fica junto: GE - LA - DEI - RA.' },
  { word: 'música', syllables: ['mú', 'si', 'ca'], category: 'silabas', focus: 'mú-si-ca', emoji: '🎵', hint: 'Melodia que gostamos de ouvir.', rule: 'Três sílabas claras: MÚ - SI - CA.' },
  { word: 'caneta', syllables: ['ca', 'ne', 'ta'], category: 'silabas', focus: 'ca-ne-ta', emoji: '🖊️', hint: 'Usamos para escrever com tinta.', rule: 'Cada consoante vai com a vogal da frente: CA - NE - TA.' },
  { word: 'janela', syllables: ['ja', 'ne', 'la'], category: 'silabas', focus: 'ja-ne-la', emoji: '🪟', hint: 'Por onde entra luz e vento.', rule: 'Três palmas: JA - NE - LA.' },

  // === NOVAS PALAVRAS: LH ===
  { word: 'piolho', syllables: ['pi', 'o', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🔍', hint: 'Bichinho minúsculo que pode aparecer no cabelo.', rule: 'pi-o-LHO: três sílabas, e o LH fica junto no final.' },
  { word: 'ilha', syllables: ['i', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🏝️', hint: 'Pedaço de terra cercado de água.', rule: 'i-LHA: o LH nunca se separa.' },
  { word: 'agulha', syllables: ['a', 'gu', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🪡', hint: 'Usada para costurar.', rule: 'a-gu-LHA: três sílabas.' },
  { word: 'ovelha', syllables: ['o', 've', 'lha'], category: 'digrafo-lh', focus: 'lh', emoji: '🐑', hint: 'Animal que dá lã.', rule: 'o-ve-LHA: termina com LH.' },
  { word: 'repolho', syllables: ['re', 'po', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🥬', hint: 'Verdura de folhas redondinhas.', rule: 're-po-LHO: o LH fica junto no final.' },
  { word: 'vermelho', syllables: ['ver', 'me', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🟥', hint: 'Cor do morango.', rule: 'ver-me-LHO: tem R no fim da primeira sílaba e LH no final.' },
  { word: 'trabalho', syllables: ['tra', 'ba', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🛠️', hint: 'O que os adultos fazem para ganhar dinheiro.', rule: 'TRA-ba-LHO: tem TR no começo e LH no final.' },
  { word: 'mergulho', syllables: ['mer', 'gu', 'lho'], category: 'digrafo-lh', focus: 'lh', emoji: '🤿', hint: 'Pular e nadar debaixo da água.', rule: 'mer-gu-LHO: três sílabas.' },
  { word: 'filhote', syllables: ['fi', 'lho', 'te'], category: 'digrafo-lh', focus: 'lh', emoji: '🐣', hint: 'Bebê de um animal.', rule: 'fi-LHO-te: o LH fica na sílaba do meio.' },
  { word: 'colher', syllables: ['co', 'lher'], category: 'digrafo-lh', focus: 'lh', emoji: '🥄', hint: 'Talher para tomar sopa.', rule: 'co-LHER: duas sílabas.' },

  // === NOVAS PALAVRAS: NH ===
  { word: 'ninho', syllables: ['ni', 'nho'], category: 'digrafo-nh', focus: 'nh', emoji: '🪺', hint: 'Casinha que os pássaros constroem.', rule: 'ni-NHO: NH forma um só som e não se separa.' },
  { word: 'galinha', syllables: ['ga', 'li', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '🐔', hint: 'Ave que bota ovos.', rule: 'ga-li-NHA: três sílabas.' },
  { word: 'banho', syllables: ['ba', 'nho'], category: 'digrafo-nh', focus: 'nh', emoji: '🛀', hint: 'Hora de se lavar com água e sabonete.', rule: 'ba-NHO: duas sílabas.' },
  { word: 'rainha', syllables: ['ra', 'i', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '👸', hint: 'Esposa do rei.', rule: 'ra-I-nha: o A e o I ficam em sílabas separadas!' },
  { word: 'unha', syllables: ['u', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '💅', hint: 'Fica na ponta dos dedos.', rule: 'u-NHA: duas sílabas.' },
  { word: 'aranha', syllables: ['a', 'ra', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '🕷️', hint: 'Bicho de oito patas que faz teia.', rule: 'a-ra-NHA: três sílabas.' },
  { word: 'sonho', syllables: ['so', 'nho'], category: 'digrafo-nh', focus: 'nh', emoji: '💭', hint: 'O que vemos enquanto dormimos.', rule: 'Com NH é SO-NHO; sem o H seria "sono"!' },
  { word: 'dinheiro', syllables: ['di', 'nhei', 'ro'], category: 'digrafo-nh', focus: 'nh', emoji: '💰', hint: 'Usamos para comprar coisas.', rule: 'di-NHEI-ro: o EI fica junto na mesma sílaba.' },
  { word: 'cozinha', syllables: ['co', 'zi', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '🍳', hint: 'Lugar da casa onde se faz comida.', rule: 'co-zi-NHA: três sílabas.' },
  { word: 'caminhão', syllables: ['ca', 'mi', 'nhão'], category: 'digrafo-nh', focus: 'nh', emoji: '🚚', hint: 'Veículo grande que leva cargas.', rule: 'ca-mi-NHÃO: três sílabas.' },
  { word: 'montanha', syllables: ['mon', 'ta', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '🏔️', hint: 'Morro muito alto.', rule: 'mon-ta-NHA: o N fecha a primeira sílaba.' },
  { word: 'minhoca', syllables: ['mi', 'nho', 'ca'], category: 'digrafo-nh', focus: 'nh', emoji: '🪱', hint: 'Bichinho comprido que vive na terra.', rule: 'mi-NHO-ca: o NH fica no meio.' },
  { word: 'joaninha', syllables: ['jo', 'a', 'ni', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '🐞', hint: 'Besourinho vermelho de bolinhas pretas.', rule: 'jo-a-ni-NHA: quatro palmas!' },
  { word: 'banheiro', syllables: ['ba', 'nhei', 'ro'], category: 'digrafo-nh', focus: 'nh', emoji: '🚽', hint: 'Lugar da casa onde tomamos banho.', rule: 'ba-NHEI-ro: três sílabas.' },
  { word: 'linha', syllables: ['li', 'nha'], category: 'digrafo-nh', focus: 'nh', emoji: '🧵', hint: 'Fio usado para costurar.', rule: 'li-NHA: duas sílabas.' },
  { word: 'amanhã', syllables: ['a', 'ma', 'nhã'], category: 'digrafo-nh', focus: 'nh', emoji: '🌅', hint: 'O dia depois de hoje.', rule: 'a-ma-NHÃ: tem til no final.' },

  // === NOVAS PALAVRAS: ENCONTROS COM L ===
  { word: 'flor', syllables: ['flor'], category: 'encontro-l', focus: 'fl', emoji: '🌸', hint: 'Parte colorida e perfumada da planta.', rule: 'FLOR tem uma sílaba só, com FL no começo e R no fim.' },
  { word: 'placar', syllables: ['pla', 'car'], category: 'encontro-l', focus: 'pl', emoji: '⚽', hint: 'Mostra quantos gols cada time fez.', rule: 'PLA-car: o PL fica junto.' },
  { word: 'teclado', syllables: ['te', 'cla', 'do'], category: 'encontro-l', focus: 'cl', emoji: '⌨️', hint: 'Tem as teclas do computador.', rule: 'te-CLA-do: o CL fica junto.' },
  { word: 'chiclete', syllables: ['chi', 'cle', 'te'], category: 'encontro-l', focus: 'cl', emoji: '🍬', hint: 'Goma de mascar.', rule: 'chi-CLE-te: CH no começo e CL no meio.' },
  { word: 'flamingo', syllables: ['fla', 'min', 'go'], category: 'encontro-l', focus: 'fl', emoji: '🦩', hint: 'Ave cor-de-rosa de pernas finas.', rule: 'FLA-min-go: o FL fica junto.' },
  { word: 'biblioteca', syllables: ['bi', 'bli', 'o', 'te', 'ca'], category: 'encontro-l', focus: 'bl', emoji: '📚', hint: 'Lugar cheio de livros para ler.', rule: 'bi-BLI-o-te-ca: cinco palmas!' },
  { word: 'aplauso', syllables: ['a', 'plau', 'so'], category: 'encontro-l', focus: 'pl', emoji: '👏', hint: 'Bater palmas para alguém.', rule: 'a-PLAU-so: o PL fica junto.' },
  { word: 'plástico', syllables: ['plás', 'ti', 'co'], category: 'encontro-l', focus: 'pl', emoji: '🧴', hint: 'Material de garrafas e brinquedos.', rule: 'PLÁS-ti-co: tem acento no A.' },

  // === NOVAS PALAVRAS: ENCONTROS COM R ===
  { word: 'prego', syllables: ['pre', 'go'], category: 'encontro-r', focus: 'pr', emoji: '🔨', hint: 'Pecinha de metal que se bate com martelo.', rule: 'PRE-go: sem o R seria "pego"!' },
  { word: 'cobra', syllables: ['co', 'bra'], category: 'encontro-r', focus: 'br', emoji: '🐍', hint: 'Animal que rasteja.', rule: 'co-BRA: o BR fica junto.' },
  { word: 'creme', syllables: ['cre', 'me'], category: 'encontro-r', focus: 'cr', emoji: '🧴', hint: 'Passamos na pele ou no cabelo.', rule: 'CRE-me: o CR fica junto.' },
  { word: 'trem', syllables: ['trem'], category: 'encontro-r', focus: 'tr', emoji: '🚂', hint: 'Anda sobre trilhos.', rule: 'TREM tem uma sílaba só.' },
  { word: 'trator', syllables: ['tra', 'tor'], category: 'encontro-r', focus: 'tr', emoji: '🚜', hint: 'Máquina usada na fazenda.', rule: 'TRA-tor: tem TR no começo e R no fim.' },
  { word: 'grilo', syllables: ['gri', 'lo'], category: 'encontro-r', focus: 'gr', emoji: '🦗', hint: 'Inseto que canta à noite.', rule: 'GRI-lo: o GR fica junto.' },
  { word: 'branco', syllables: ['bran', 'co'], category: 'encontro-r', focus: 'br', emoji: '⚪', hint: 'Cor da neve e do leite.', rule: 'BRAN-co: o BR fica junto.' },
  { word: 'prédio', syllables: ['pré', 'di', 'o'], category: 'encontro-r', focus: 'pr', emoji: '🏢', hint: 'Construção alta com muitos andares.', rule: 'PRÉ-di-o: três sílabas.' },
  { word: 'sobremesa', syllables: ['so', 'bre', 'me', 'sa'], category: 'encontro-r', focus: 'br', emoji: '🍮', hint: 'Doce que comemos depois do almoço.', rule: 'so-BRE-me-sa: quatro palmas.' },
  { word: 'prova', syllables: ['pro', 'va'], category: 'encontro-r', focus: 'pr', emoji: '📝', hint: 'Teste da escola.', rule: 'PRO-va: o PR fica junto.' },
  { word: 'brinquedo', syllables: ['brin', 'que', 'do'], category: 'encontro-r', focus: 'br', emoji: '🧸', hint: 'Usamos para brincar.', rule: 'BRIN-que-do: tem BR e QU.' },
  { word: 'três', syllables: ['três'], category: 'encontro-r', focus: 'tr', emoji: '3️⃣', hint: 'O número depois do dois.', rule: 'TRÊS tem uma sílaba só.' },
  { word: 'dentro', syllables: ['den', 'tro'], category: 'encontro-r', focus: 'tr', emoji: '📥', hint: 'O contrário de fora.', rule: 'den-TRO: o TR fica junto.' },

  // === R FORTE E RR ===
  { word: 'carro', syllables: ['car', 'ro'], category: 'r-forte', focus: 'rr', emoji: '🚗', hint: 'Veículo de quatro rodas.', rule: 'Na escrita, RR se separa: CAR-RO.' },
  { word: 'terra', syllables: ['ter', 'ra'], category: 'r-forte', focus: 'rr', emoji: '🌎', hint: 'Nosso planeta, ou o chão de plantar.', rule: 'TER-RA: RR se separa.' },
  { word: 'ferro', syllables: ['fer', 'ro'], category: 'r-forte', focus: 'rr', emoji: '🔩', hint: 'Metal duro e pesado.', rule: 'FER-RO: RR se separa.' },
  { word: 'serra', syllables: ['ser', 'ra'], category: 'r-forte', focus: 'rr', emoji: '🪚', hint: 'Ferramenta de cortar madeira.', rule: 'SER-RA: RR se separa.' },
  { word: 'burro', syllables: ['bur', 'ro'], category: 'r-forte', focus: 'rr', emoji: '🫏', hint: 'Animal parecido com o cavalo.', rule: 'BUR-RO: RR se separa.' },
  { word: 'gorro', syllables: ['gor', 'ro'], category: 'r-forte', focus: 'rr', emoji: '🧢', hint: 'Chapéu de frio.', rule: 'GOR-RO: RR se separa.' },
  { word: 'torre', syllables: ['tor', 're'], category: 'r-forte', focus: 'rr', emoji: '🗼', hint: 'Construção alta e fina.', rule: 'TOR-RE: RR se separa.' },
  { word: 'corrida', syllables: ['cor', 'ri', 'da'], category: 'r-forte', focus: 'rr', emoji: '🏁', hint: 'Disputa para ver quem chega primeiro.', rule: 'cor-RI-da: RR se separa.' },
  { word: 'arroz', syllables: ['ar', 'roz'], category: 'r-forte', focus: 'rr', emoji: '🍚', hint: 'Comida branquinha de todo dia.', rule: 'ar-ROZ: RR se separa.' },
  { word: 'rato', syllables: ['ra', 'to'], category: 'r-forte', focus: 'r', emoji: '🐀', hint: 'Bichinho que gosta de queijo.', rule: 'No começo da palavra, um R só já tem som forte: RA-to.' },
  { word: 'rosa', syllables: ['ro', 'sa'], category: 'r-forte', focus: 'r', emoji: '🌹', hint: 'Flor com espinhos.', rule: 'No começo da palavra o R já é forte: RO-sa.' },
  { word: 'rua', syllables: ['ru', 'a'], category: 'r-forte', focus: 'r', emoji: '🛣️', hint: 'Por onde passam os carros.', rule: 'RU-a: duas sílabas.' },
  { word: 'garrafa', syllables: ['gar', 'ra', 'fa'], category: 'r-forte', focus: 'rr', emoji: '🍾', hint: 'Recipiente para água ou suco.', rule: 'gar-RA-fa: RR se separa.' },
  { word: 'cigarra', syllables: ['ci', 'gar', 'ra'], category: 'r-forte', focus: 'rr', emoji: '🦗', hint: 'Inseto que canta no verão.', rule: 'ci-GAR-ra: RR se separa.' },
  { word: 'morro', syllables: ['mor', 'ro'], category: 'r-forte', focus: 'rr', emoji: '⛰️', hint: 'Monte, elevação de terra.', rule: 'MOR-RO: RR se separa.' },
  { word: 'carroça', syllables: ['car', 'ro', 'ça'], category: 'r-forte', focus: 'rr', emoji: '🛒', hint: 'Carro puxado por cavalo.', rule: 'car-RO-ça: RR se separa e o Ç fica com o A.' },
  { word: 'borracha', syllables: ['bor', 'ra', 'cha'], category: 'r-forte', focus: 'rr', emoji: '✏️', hint: 'Usamos para apagar o lápis.', rule: 'bor-RA-cha: RR se separa e CH fica junto.' },

  // === R NO FIM DA SÍLABA ===
  { word: 'porta', syllables: ['por', 'ta'], category: 'coda-r', focus: 'r', emoji: '🚪', hint: 'Abrimos para entrar.', rule: 'POR-ta: o R fica no fim da primeira sílaba. Não deixe ele sumir!' },
  { word: 'carta', syllables: ['car', 'ta'], category: 'coda-r', focus: 'r', emoji: '✉️', hint: 'Mensagem enviada pelo correio.', rule: 'CAR-ta: não esqueça o R!' },
  { word: 'verde', syllables: ['ver', 'de'], category: 'coda-r', focus: 'r', emoji: '🟩', hint: 'Cor das folhas.', rule: 'VER-de: o R fecha a primeira sílaba.' },
  { word: 'mar', syllables: ['mar'], category: 'coda-r', focus: 'r', emoji: '🌊', hint: 'Água salgada da praia.', rule: 'MAR: uma sílaba terminada em R.' },
  { word: 'cor', syllables: ['cor'], category: 'coda-r', focus: 'r', emoji: '🎨', hint: 'Vermelho, azul e amarelo são exemplos.', rule: 'COR: uma sílaba terminada em R.' },
  { word: 'garfo', syllables: ['gar', 'fo'], category: 'coda-r', focus: 'r', emoji: '🍴', hint: 'Talher com dentinhos.', rule: 'GAR-fo: o R fecha a primeira sílaba.' },
  { word: 'barco', syllables: ['bar', 'co'], category: 'coda-r', focus: 'r', emoji: '⛵', hint: 'Anda na água.', rule: 'BAR-co: o R fecha a primeira sílaba.' },
  { word: 'tartaruga', syllables: ['tar', 'ta', 'ru', 'ga'], category: 'coda-r', focus: 'r', emoji: '🐢', hint: 'Anda devagar e tem casco.', rule: 'tar-ta-RU-ga: quatro palmas.' },
  { word: 'corda', syllables: ['cor', 'da'], category: 'coda-r', focus: 'r', emoji: '🪢', hint: 'Usamos para pular ou amarrar.', rule: 'COR-da: o R fecha a primeira sílaba.' },
  { word: 'martelo', syllables: ['mar', 'te', 'lo'], category: 'coda-r', focus: 'r', emoji: '🔨', hint: 'Ferramenta para bater pregos.', rule: 'mar-TE-lo: três sílabas.' },
  { word: 'perna', syllables: ['per', 'na'], category: 'coda-r', focus: 'r', emoji: '🦵', hint: 'Usamos para andar.', rule: 'PER-na: o R fecha a primeira sílaba.' },
  { word: 'circo', syllables: ['cir', 'co'], category: 'coda-r', focus: 'r', emoji: '🎪', hint: 'Tem palhaço e malabarista.', rule: 'CIR-co: o R fecha a primeira sílaba.' },
  { word: 'sorvete', syllables: ['sor', 've', 'te'], category: 'coda-r', focus: 'r', emoji: '🍦', hint: 'Doce gelado.', rule: 'sor-VE-te: três sílabas.' },
  { word: 'forno', syllables: ['for', 'no'], category: 'coda-r', focus: 'r', emoji: '🔥', hint: 'Onde se assa bolo.', rule: 'FOR-no: o R fecha a primeira sílaba.' },
  { word: 'cobertor', syllables: ['co', 'ber', 'tor'], category: 'coda-r', focus: 'r', emoji: '🛌', hint: 'Nos esquenta na cama.', rule: 'co-ber-TOR: tem dois R no fim de sílaba!' },

  // === SOM DE S (S, SS, C, Ç) ===
  { word: 'sapato', syllables: ['sa', 'pa', 'to'], category: 'som-s', focus: 's', emoji: '👞', hint: 'Calçado.', rule: 'No começo da palavra, um S só tem som de S: SA-pa-to.' },
  { word: 'pássaro', syllables: ['pás', 'sa', 'ro'], category: 'som-s', focus: 'ss', emoji: '🐦', hint: 'Animal com penas que voa.', rule: 'Entre vogais, para ter som de S usamos SS: PÁS-SA-ro.' },
  { word: 'osso', syllables: ['os', 'so'], category: 'som-s', focus: 'ss', emoji: '🦴', hint: 'O cachorro adora roer.', rule: 'OS-SO: o SS se separa.' },
  { word: 'massa', syllables: ['mas', 'sa'], category: 'som-s', focus: 'ss', emoji: '🍝', hint: 'Macarrão.', rule: 'MAS-SA: o SS se separa.' },
  { word: 'cebola', syllables: ['ce', 'bo', 'la'], category: 'som-s', focus: 'c', emoji: '🧅', hint: 'Faz chorar quando cortamos.', rule: 'C antes de E e I tem som de S: CE-bo-la.' },
  { word: 'cinema', syllables: ['ci', 'ne', 'ma'], category: 'som-s', focus: 'c', emoji: '🎬', hint: 'Lugar para assistir filmes.', rule: 'CI-ne-ma: C com som de S.' },
  { word: 'cenoura', syllables: ['ce', 'nou', 'ra'], category: 'som-s', focus: 'c', emoji: '🥕', hint: 'Legume laranja.', rule: 'ce-NOU-ra: o OU fica junto.' },
  { word: 'poço', syllables: ['po', 'ço'], category: 'som-s', focus: 'ç', emoji: '🪣', hint: 'Buraco fundo de onde se tira água.', rule: 'O Ç só aparece antes de A, O e U: PO-ÇO.' },
  { word: 'açúcar', syllables: ['a', 'çú', 'car'], category: 'som-s', focus: 'ç', emoji: '🍯', hint: 'Deixa tudo doce.', rule: 'a-ÇÚ-car: tem Ç e acento.' },
  { word: 'pescoço', syllables: ['pes', 'co', 'ço'], category: 'som-s', focus: 'ç', emoji: '🦒', hint: 'Liga a cabeça ao corpo.', rule: 'pes-CO-ço: termina com Ç.' },
  { word: 'maçã', syllables: ['ma', 'çã'], category: 'som-s', focus: 'ç', emoji: '🍎', hint: 'Fruta vermelha e crocante.', rule: 'ma-ÇÃ: Ç e til.' },
  { word: 'travesseiro', syllables: ['tra', 'ves', 'sei', 'ro'], category: 'som-s', focus: 'ss', emoji: '🛏️', hint: 'Apoiamos a cabeça para dormir.', rule: 'tra-ves-SEI-ro: o SS se separa.' },
  { word: 'sopa', syllables: ['so', 'pa'], category: 'som-s', focus: 's', emoji: '🍲', hint: 'Comida quentinha de colher.', rule: 'SO-pa: S no começo.' },
  { word: 'assobio', syllables: ['as', 'so', 'bi', 'o'], category: 'som-s', focus: 'ss', emoji: '😗', hint: 'Som feito soprando com os lábios.', rule: 'as-so-BI-o: quatro sílabas.' },

  // === M OU N ANTES DE CONSOANTE ===
  { word: 'campo', syllables: ['cam', 'po'], category: 'm-n', focus: 'm', emoji: '🌾', hint: 'Lugar aberto com grama.', rule: 'Antes de P e B, usamos M: CAM-po.' },
  { word: 'bomba', syllables: ['bom', 'ba'], category: 'm-n', focus: 'm', emoji: '💣', hint: 'Explode!', rule: 'BOM-ba: M antes de B.' },
  { word: 'tempo', syllables: ['tem', 'po'], category: 'm-n', focus: 'm', emoji: '⏳', hint: 'O relógio mede ele.', rule: 'TEM-po: M antes de P.' },
  { word: 'sempre', syllables: ['sem', 'pre'], category: 'm-n', focus: 'm', emoji: '🔁', hint: 'Todas as vezes.', rule: 'SEM-pre: M antes de P.' },
  { word: 'lâmpada', syllables: ['lâm', 'pa', 'da'], category: 'm-n', focus: 'm', emoji: '💡', hint: 'Ilumina a casa.', rule: 'LÂM-pa-da: M antes de P.' },
  { word: 'pombo', syllables: ['pom', 'bo'], category: 'm-n', focus: 'm', emoji: '🕊️', hint: 'Ave comum nas praças.', rule: 'POM-bo: M antes de B.' },
  { word: 'tambor', syllables: ['tam', 'bor'], category: 'm-n', focus: 'm', emoji: '🥁', hint: 'Instrumento de bater.', rule: 'tam-BOR: M antes de B.' },
  { word: 'bombom', syllables: ['bom', 'bom'], category: 'm-n', focus: 'm', emoji: '🍫', hint: 'Docinho de chocolate.', rule: 'bom-BOM: M antes de B e M no final.' },
  { word: 'empada', syllables: ['em', 'pa', 'da'], category: 'm-n', focus: 'm', emoji: '🥟', hint: 'Salgadinho de forno.', rule: 'em-PA-da: M antes de P.' },
  { word: 'pente', syllables: ['pen', 'te'], category: 'm-n', focus: 'n', emoji: '🪮', hint: 'Usamos para arrumar o cabelo.', rule: 'Antes das outras consoantes, usamos N: PEN-te.' },
  { word: 'onda', syllables: ['on', 'da'], category: 'm-n', focus: 'n', emoji: '🌊', hint: 'Movimento da água do mar.', rule: 'ON-da: N antes de D.' },
  { word: 'banco', syllables: ['ban', 'co'], category: 'm-n', focus: 'n', emoji: '🪑', hint: 'Lugar para sentar.', rule: 'BAN-co: N antes de C.' },
  { word: 'cinto', syllables: ['cin', 'to'], category: 'm-n', focus: 'n', emoji: '👖', hint: 'Segura a calça.', rule: 'CIN-to: N antes de T.' },

  // === GU E QU ===
  { word: 'queijo', syllables: ['quei', 'jo'], category: 'gu-qu', focus: 'qu', emoji: '🧀', hint: 'O rato adora.', rule: 'QUEI-jo: o U do QU não aparece no som.' },
  { word: 'guitarra', syllables: ['gui', 'tar', 'ra'], category: 'gu-qu', focus: 'gu', emoji: '🎸', hint: 'Instrumento de rock.', rule: 'gui-TAR-ra: tem GU e RR!' },
  { word: 'foguete', syllables: ['fo', 'gue', 'te'], category: 'gu-qu', focus: 'gu', emoji: '🚀', hint: 'Vai para o espaço.', rule: 'fo-GUE-te: o U do GU não aparece no som.' },
  { word: 'esquilo', syllables: ['es', 'qui', 'lo'], category: 'gu-qu', focus: 'qu', emoji: '🐿️', hint: 'Bichinho que come nozes.', rule: 'es-QUI-lo: três sílabas.' },
  { word: 'quente', syllables: ['quen', 'te'], category: 'gu-qu', focus: 'qu', emoji: '♨️', hint: 'O contrário de frio.', rule: 'QUEN-te: duas sílabas.' },
  { word: 'mosquito', syllables: ['mos', 'qui', 'to'], category: 'gu-qu', focus: 'qu', emoji: '🦟', hint: 'Inseto que pica.', rule: 'mos-QUI-to: três sílabas.' },
  { word: 'máquina', syllables: ['má', 'qui', 'na'], category: 'gu-qu', focus: 'qu', emoji: '⚙️', hint: 'Aparelho que faz um trabalho.', rule: 'MÁ-qui-na: tem acento no A.' },
  { word: 'fogueira', syllables: ['fo', 'guei', 'ra'], category: 'gu-qu', focus: 'gu', emoji: '🔥', hint: 'Fogo da festa junina.', rule: 'fo-GUEI-ra: três sílabas.' },
  { word: 'caranguejo', syllables: ['ca', 'ran', 'gue', 'jo'], category: 'gu-qu', focus: 'gu', emoji: '🦀', hint: 'Anda de lado na praia.', rule: 'ca-ran-GUE-jo: quatro palmas.' },
  { word: 'leque', syllables: ['le', 'que'], category: 'gu-qu', focus: 'qu', emoji: '🪭', hint: 'Abanamos para refrescar.', rule: 'LE-que: duas sílabas.' },
  { word: 'aquário', syllables: ['a', 'quá', 'ri', 'o'], category: 'gu-qu', focus: 'qu', emoji: '🐠', hint: 'Casa dos peixinhos.', rule: 'a-QUÁ-ri-o: aqui o U do QUA aparece no som!' },
  { word: 'preguiça', syllables: ['pre', 'gui', 'ça'], category: 'gu-qu', focus: 'gu', emoji: '🦥', hint: 'Animal bem lento.', rule: 'pre-GUI-ça: três sílabas.' },

  // === SEPARAÇÃO ESPECIAL: HIATOS E PALAVRAS LONGAS ===
  { word: 'saúde', syllables: ['sa', 'ú', 'de'], category: 'silabas', focus: 'hiato', emoji: '💪', hint: 'Estar bem e forte.', rule: 'sa-Ú-de: o A e o Ú ficam em sílabas separadas (hiato).' },
  { word: 'poeta', syllables: ['po', 'e', 'ta'], category: 'silabas', focus: 'hiato', emoji: '✍️', hint: 'Quem escreve poesias.', rule: 'po-E-ta: o O e o E se separam.' },
  { word: 'país', syllables: ['pa', 'ís'], category: 'silabas', focus: 'hiato', emoji: '🗺️', hint: 'O Brasil é um.', rule: 'pa-ÍS: duas sílabas.' },
  { word: 'baú', syllables: ['ba', 'ú'], category: 'silabas', focus: 'hiato', emoji: '🧰', hint: 'Caixa grande para guardar coisas.', rule: 'ba-Ú: duas sílabas.' },
  { word: 'violão', syllables: ['vi', 'o', 'lão'], category: 'silabas', focus: 'hiato', emoji: '🪕', hint: 'Instrumento de cordas.', rule: 'vi-o-LÃO: três palmas.' },
  { word: 'dia', syllables: ['di', 'a'], category: 'silabas', focus: 'hiato', emoji: '🌞', hint: 'Quando o sol está no céu.', rule: 'DI-a: duas sílabas.' },
  { word: 'lua', syllables: ['lu', 'a'], category: 'silabas', focus: 'hiato', emoji: '🌙', hint: 'Brilha no céu à noite.', rule: 'LU-a: duas sílabas.' },
  { word: 'piano', syllables: ['pi', 'a', 'no'], category: 'silabas', focus: 'hiato', emoji: '🎹', hint: 'Instrumento de teclas.', rule: 'pi-A-no: três sílabas.' },
  { word: 'leão', syllables: ['le', 'ão'], category: 'silabas', focus: 'hiato', emoji: '🦁', hint: 'O rei da selva.', rule: 'le-ÃO: duas sílabas.' },
  { word: 'canoa', syllables: ['ca', 'no', 'a'], category: 'silabas', focus: 'hiato', emoji: '🛶', hint: 'Barquinho de remo.', rule: 'ca-NO-a: três sílabas.' },
  { word: 'coruja', syllables: ['co', 'ru', 'ja'], category: 'silabas', focus: 'co-ru-ja', emoji: '🦉', hint: 'Ave que fica acordada à noite.', rule: 'co-RU-ja: três palmas.' },
  { word: 'hipopótamo', syllables: ['hi', 'po', 'pó', 'ta', 'mo'], category: 'silabas', focus: 'longa', emoji: '🦛', hint: 'Animal enorme que vive no rio.', rule: 'hi-po-PÓ-ta-mo: cinco palmas! O H do começo não tem som.' },
  { word: 'jacaré', syllables: ['ja', 'ca', 'ré'], category: 'silabas', focus: 'ja-ca-ré', emoji: '🐊', hint: 'Réptil de dentes grandes.', rule: 'ja-ca-RÉ: três palmas.' },
  { word: 'dinossauro', syllables: ['di', 'nos', 'sau', 'ro'], category: 'silabas', focus: 'longa', emoji: '🦖', hint: 'Animal gigante que viveu há muito tempo.', rule: 'di-nos-SAU-ro: o SS se separa e o AU fica junto.' },
  { word: 'televisão', syllables: ['te', 'le', 'vi', 'são'], category: 'silabas', focus: 'longa', emoji: '📺', hint: 'Aparelho de ver desenhos.', rule: 'te-le-vi-SÃO: quatro palmas.' },
  { word: 'abacate', syllables: ['a', 'ba', 'ca', 'te'], category: 'silabas', focus: 'longa', emoji: '🥑', hint: 'Fruta verde por dentro.', rule: 'a-ba-CA-te: quatro palmas.' },
  { word: 'helicóptero', syllables: ['he', 'li', 'cóp', 'te', 'ro'], category: 'silabas', focus: 'longa', emoji: '🚁', hint: 'Voa com hélices.', rule: 'he-li-CÓP-te-ro: o P fica na sílaba de antes.' },
  { word: 'pipoca', syllables: ['pi', 'po', 'ca'], category: 'silabas', focus: 'pi-po-ca', emoji: '🍿', hint: 'Milho estourado.', rule: 'pi-PO-ca: três palmas.' },
  { word: 'macaco', syllables: ['ma', 'ca', 'co'], category: 'silabas', focus: 'ma-ca-co', emoji: '🐒', hint: 'Animal que pula nas árvores.', rule: 'ma-CA-co: três palmas.' },
  { word: 'girafa', syllables: ['gi', 'ra', 'fa'], category: 'silabas', focus: 'gi-ra-fa', emoji: '🦒', hint: 'Animal de pescoço comprido.', rule: 'gi-RA-fa: três palmas.' },
  { word: 'boneca', syllables: ['bo', 'ne', 'ca'], category: 'silabas', focus: 'bo-ne-ca', emoji: '🪆', hint: 'Brinquedo em forma de pessoa.', rule: 'bo-NE-ca: três palmas.' },
  { word: 'tomate', syllables: ['to', 'ma', 'te'], category: 'silabas', focus: 'to-ma-te', emoji: '🍅', hint: 'Fruto vermelho da salada.', rule: 'to-MA-te: três palmas.' }
];

/**
 * Pares mínimos para discriminação auditiva no Radar de Sons.
 * A criança ouve UMA das palavras e escolhe qual foi falada!
 */
export const MINIMAL_PAIRS = [
  // Contraste L/R (omissão ou troca)
  { group: 'lr', a: { word: 'prato', emoji: '🍽️', highlight: 'pr' }, b: { word: 'pato', emoji: '🦆', highlight: 'p' }, tip: 'Ouça o R vibrando bem rapidinho em PRATO.' },
  { group: 'lr', a: { word: 'placa', emoji: '🪧', highlight: 'pl' }, b: { word: 'paca', emoji: '🐾', highlight: 'p' }, tip: 'PLACA tem o som do L logo depois do P.' },
  { group: 'lr', a: { word: 'clara', emoji: '☀️', highlight: 'cl' }, b: { word: 'cara', emoji: '😊', highlight: 'c' }, tip: 'CLARA tem o L escondido no começo!' },
  { group: 'lr', a: { word: 'troca', emoji: '🔄', highlight: 'tr' }, b: { word: 'toca', emoji: '🕳️', highlight: 't' }, tip: 'TROCA tem o R logo depois do T.' },
  { group: 'lr', a: { word: 'plano', emoji: '🗺️', highlight: 'pl' }, b: { word: 'pano', emoji: '🧺', highlight: 'p' }, tip: 'Sinta a língua subir para o L em PLANO.' },
  { group: 'lr', a: { word: 'frio', emoji: '❄️', highlight: 'fr' }, b: { word: 'fio', emoji: '🧵', highlight: 'f' }, tip: 'FRIO tem o R juntinho do F.' },
  { group: 'lr', a: { word: 'cravo', emoji: '🌺', highlight: 'cr' }, b: { word: 'cavo', emoji: '⛏️', highlight: 'c' }, tip: 'CRAVO tem o R vibrando com o C.' },
  { group: 'lr', a: { word: 'grama', emoji: '🌿', highlight: 'gr' }, b: { word: 'gama', emoji: '🎨', highlight: 'g' }, tip: 'GRAMA tem o R logo após o G.' },
  { group: 'lr', a: { word: 'trio', emoji: '🎶', highlight: 'tr' }, b: { word: 'tio', emoji: '👨', highlight: 't' }, tip: 'TRIO tem o R junto com o T.' },
  { group: 'lr', a: { word: 'preso', emoji: '🔒', highlight: 'pr' }, b: { word: 'peso', emoji: '⚖️', highlight: 'p' }, tip: 'PRESO tem o R depois do P.' },
  { group: 'lr', a: { word: 'brota', emoji: '🌱', highlight: 'br' }, b: { word: 'bota', emoji: '🥾', highlight: 'b' }, tip: 'BROTA tem o R junto com o B.' },
  { group: 'lr', a: { word: 'fraca', emoji: '🪫', highlight: 'fr' }, b: { word: 'faca', emoji: '🔪', highlight: 'f' }, tip: 'FRACA tem o R junto com o F.' },

  // Contraste LH vs L
  { group: 'lh', a: { word: 'bolha', emoji: '🫧', highlight: 'lh' }, b: { word: 'bola', emoji: '⚽', highlight: 'l' }, tip: 'BOLHA tem o som molhadinho do LH; BOLA tem só L.' },
  { group: 'lh', a: { word: 'malha', emoji: '🧶', highlight: 'lh' }, b: { word: 'mala', emoji: '🧳', highlight: 'l' }, tip: 'Preste atenção no final: ma-LHA ou ma-LA?' },
  { group: 'lh', a: { word: 'velha', emoji: '🕰️', highlight: 'lh' }, b: { word: 'vela', emoji: '🕯️', highlight: 'l' }, tip: 'VELHA usa LH; VELA usa apenas L.' },
  { group: 'lh', a: { word: 'falha', emoji: '⚠️', highlight: 'lh' }, b: { word: 'fala', emoji: '🗣️', highlight: 'l' }, tip: 'FALHA tem LH; FALA tem só L.' },
  { group: 'lh', a: { word: 'galho', emoji: '🌿', highlight: 'lh' }, b: { word: 'galo', emoji: '🐓', highlight: 'l' }, tip: 'GALHO (da árvore) tem LH; GALO tem só L.' },
  { group: 'lh', a: { word: 'telha', emoji: '🏠', highlight: 'lh' }, b: { word: 'tela', emoji: '🖼️', highlight: 'l' }, tip: 'TELHA tem LH; TELA tem só L.' },
  { group: 'lh', a: { word: 'filha', emoji: '👧', highlight: 'lh' }, b: { word: 'fila', emoji: '🚶', highlight: 'l' }, tip: 'FILHA tem LH; FILA tem só L.' },
  { group: 'lh', a: { word: 'pilha', emoji: '🔋', highlight: 'lh' }, b: { word: 'pila', emoji: '🪙', highlight: 'l' }, tip: 'PILHA tem o som suave do LH.' },

  // Contraste NH vs N
  { group: 'lh', a: { word: 'sonho', emoji: '💭', highlight: 'nh' }, b: { word: 'sono', emoji: '😴', highlight: 'n' }, tip: 'SONHO tem NH; SONO tem só N.' },
  { group: 'lh', a: { word: 'pinho', emoji: '🌲', highlight: 'nh' }, b: { word: 'pino', emoji: '📍', highlight: 'n' }, tip: 'PINHO (a árvore) tem NH; PINO tem só N.' },

  // R fraco x R forte (RR)
  { group: 'rr', a: { word: 'carro', emoji: '🚗', highlight: 'rr' }, b: { word: 'caro', emoji: '🏷️', highlight: 'r' }, tip: 'CARRO tem RR, com som forte; CARO tem um R só, com som fraquinho.' },
  { group: 'rr', a: { word: 'murro', emoji: '👊', highlight: 'rr' }, b: { word: 'muro', emoji: '🧱', highlight: 'r' }, tip: 'MURRO tem o R forte; MURO tem o R fraco.' },
  { group: 'rr', a: { word: 'morro', emoji: '⛰️', highlight: 'rr' }, b: { word: 'moro', emoji: '🏠', highlight: 'r' }, tip: 'MORRO é o monte (R forte); MORO é onde eu moro (R fraco).' },
  { group: 'rr', a: { word: 'corro', emoji: '🏃', highlight: 'rr' }, b: { word: 'coro', emoji: '🎤', highlight: 'r' }, tip: 'CORRO (de correr) tem R forte; CORO (de cantar) tem R fraco.' },

  // Sons surdos x sonoros (P/B, F/V, T/D, C/G, S/Z)
  { group: 'surdas', a: { word: 'faca', emoji: '🔪', highlight: 'f' }, b: { word: 'vaca', emoji: '🐄', highlight: 'v' }, tip: 'Encoste a mão no pescoço: no V ele vibra, no F não vibra!' },
  { group: 'surdas', a: { word: 'fila', emoji: '🚶', highlight: 'f' }, b: { word: 'vila', emoji: '🏘️', highlight: 'v' }, tip: 'F é só um sopro; V faz o pescoço vibrar.' },
  { group: 'surdas', a: { word: 'foto', emoji: '📷', highlight: 'f' }, b: { word: 'voto', emoji: '🗳️', highlight: 'v' }, tip: 'FOTO começa com sopro; VOTO começa vibrando.' },
  { group: 'surdas', a: { word: 'pote', emoji: '🫙', highlight: 'p' }, b: { word: 'bote', emoji: '🚤', highlight: 'b' }, tip: 'P é um estourinho de ar; no B a garganta vibra.' },
  { group: 'surdas', a: { word: 'pomba', emoji: '🕊️', highlight: 'p' }, b: { word: 'bomba', emoji: '💣', highlight: 'b' }, tip: 'POMBA começa com P; BOMBA começa com B.' },
  { group: 'surdas', a: { word: 'tia', emoji: '👩', highlight: 't' }, b: { word: 'dia', emoji: '🌞', highlight: 'd' }, tip: 'T não vibra; D vibra. Ponha a mão no pescoço e compare.' },
  { group: 'surdas', a: { word: 'cola', emoji: '🧴', highlight: 'c' }, b: { word: 'gola', emoji: '👔', highlight: 'g' }, tip: 'COLA começa com C (sem vibrar); GOLA começa com G (vibrando).' },
  { group: 'surdas', a: { word: 'caça', emoji: '🏹', highlight: 'ç' }, b: { word: 'casa', emoji: '🏠', highlight: 's' }, tip: 'Em CAÇA o som é de S; em CASA o S entre vogais tem som de Z.' },
  { group: 'surdas', a: { word: 'roça', emoji: '🌽', highlight: 'ç' }, b: { word: 'rosa', emoji: '🌹', highlight: 's' }, tip: 'ROÇA tem som de S; ROSA tem som de Z.' }
];

/**
 * Desafios de completar lacuna: CH vs X, Encontros com L/R e LH.
 */
export const FILL_CHALLENGES = [
  // CH vs X (som /ʃ/)
  { mode: 'ch-x', word: 'peixe', before: 'pei', answer: 'x', after: 'e', options: ['x', 'ch'], emoji: '🐟', rule: 'Depois de ditongo (ei, ai, ou), usamos X!' },
  { mode: 'ch-x', word: 'caixa', before: 'cai', answer: 'x', after: 'a', options: ['x', 'ch'], emoji: '📦', rule: 'Depois do ditongo "ai", usamos X!' },
  { mode: 'ch-x', word: 'chuva', before: '', answer: 'ch', after: 'uva', options: ['ch', 'x'], emoji: '🌧️', rule: 'Chuva se escreve com CH.' },
  { mode: 'ch-x', word: 'cachorro', before: 'ca', answer: 'ch', after: 'orro', options: ['ch', 'x'], emoji: '🐶', rule: 'Cachorro se escreve com CH.' },
  { mode: 'ch-x', word: 'abacaxi', before: 'abaca', answer: 'x', after: 'i', options: ['x', 'ch'], emoji: '🍍', rule: 'Palavras indígenas (tupi), como abacaxi, usam X!' },
  { mode: 'ch-x', word: 'mochila', before: 'mo', answer: 'ch', after: 'ila', options: ['ch', 'x'], emoji: '🎒', rule: 'Mochila se escreve com CH.' },
  { mode: 'ch-x', word: 'enxada', before: 'en', answer: 'x', after: 'ada', options: ['x', 'ch'], emoji: '🌱', rule: 'Depois de "en-" no início, geralmente usamos X!' },
  { mode: 'ch-x', word: 'mexer', before: 'me', answer: 'x', after: 'er', options: ['x', 'ch'], emoji: '🥄', rule: 'Depois de "me-" no começo da palavra, quase sempre usamos X!' },
  { mode: 'ch-x', word: 'chocolate', before: '', answer: 'ch', after: 'ocolate', options: ['ch', 'x'], emoji: '🍫', rule: 'Chocolate começa com CH.' },
  { mode: 'ch-x', word: 'xícara', before: '', answer: 'x', after: 'ícara', options: ['x', 'ch'], emoji: '☕', rule: 'Xícara começa com X.' },
  { mode: 'ch-x', word: 'bolacha', before: 'bola', answer: 'ch', after: 'a', options: ['ch', 'x'], emoji: '🍪', rule: 'Bolacha termina com CH.' },
  { mode: 'ch-x', word: 'ameixa', before: 'amei', answer: 'x', after: 'a', options: ['x', 'ch'], emoji: '🫐', rule: 'Depois do ditongo "ei", usamos X!' },
  { mode: 'ch-x', word: 'chave', before: '', answer: 'ch', after: 'ave', options: ['ch', 'x'], emoji: '🔑', rule: 'Chave começa com CH.' },
  { mode: 'ch-x', word: 'bruxa', before: 'bru', answer: 'x', after: 'a', options: ['x', 'ch'], emoji: '🧙‍♀️', rule: 'Bruxa se escreve com X.' },
  { mode: 'ch-x', word: 'faixa', before: 'fai', answer: 'x', after: 'a', options: ['x', 'ch'], emoji: '🎗️', rule: 'Depois do ditongo "ai", usamos X!' },
  { mode: 'ch-x', word: 'chinelo', before: '', answer: 'ch', after: 'inelo', options: ['ch', 'x'], emoji: '🩴', rule: 'Chinelo começa com CH.' },
  { mode: 'ch-x', word: 'enxugar', before: 'en', answer: 'x', after: 'ugar', options: ['x', 'ch'], emoji: '🧽', rule: 'Depois de "en-" no começo, geralmente usamos X!' },
  { mode: 'ch-x', word: 'lanche', before: 'lan', answer: 'ch', after: 'e', options: ['ch', 'x'], emoji: '🥪', rule: 'Lanche se escreve com CH.' },

  // Encontros com L e R (não "engolir" a letra!)
  { mode: 'lr', word: 'simples', before: 'sim', answer: 'pl', after: 'es', options: ['pl', 'p', 'pr'], emoji: '✨', rule: 'Não deixe o L sumir: sim-PLES!' },
  { mode: 'lr', word: 'placa', before: '', answer: 'pl', after: 'aca', options: ['pl', 'p', 'pr'], emoji: '🪧', rule: 'PLA-ca leva o L logo depois do P.' },
  { mode: 'lr', word: 'prato', before: '', answer: 'pr', after: 'ato', options: ['pr', 'p', 'pl'], emoji: '🍽️', rule: 'PRA-to leva o R logo depois do P.' },
  { mode: 'lr', word: 'blusa', before: '', answer: 'bl', after: 'usa', options: ['bl', 'b', 'br'], emoji: '👕', rule: 'BLU-sa leva BL.' },
  { mode: 'lr', word: 'estrela', before: 'es', answer: 'tr', after: 'ela', options: ['tr', 't', 'tl'], emoji: '⭐', rule: 'es-TRE-la leva TR.' },
  { mode: 'lr', word: 'bicicleta', before: 'bici', answer: 'cl', after: 'eta', options: ['cl', 'c', 'cr'], emoji: '🚲', rule: 'bi-ci-CLE-ta leva CL.' },
  { mode: 'lr', word: 'flor', before: '', answer: 'fl', after: 'or', options: ['fl', 'f', 'fr'], emoji: '🌸', rule: 'FLOR começa com FL.' },
  { mode: 'lr', word: 'fruta', before: '', answer: 'fr', after: 'uta', options: ['fr', 'f', 'fl'], emoji: '🍓', rule: 'FRU-ta começa com FR.' },
  { mode: 'lr', word: 'livro', before: 'li', answer: 'vr', after: 'o', options: ['vr', 'v', 'vl'], emoji: '📖', rule: 'li-VRO leva VR no final.' },
  { mode: 'lr', word: 'problema', before: 'pro', answer: 'bl', after: 'ema', options: ['bl', 'b', 'br'], emoji: '🧩', rule: 'pro-BLE-ma leva BL no meio!' },
  { mode: 'lr', word: 'completo', before: 'com', answer: 'pl', after: 'eto', options: ['pl', 'p', 'pr'], emoji: '✅', rule: 'com-PLE-to leva PL.' },
  { mode: 'lr', word: 'alegre', before: 'ale', answer: 'gr', after: 'e', options: ['gr', 'g', 'gl'], emoji: '😄', rule: 'a-le-GRE leva GR no final.' },
  { mode: 'lr', word: 'globo', before: '', answer: 'gl', after: 'obo', options: ['gl', 'g', 'gr'], emoji: '🌍', rule: 'GLO-bo começa com GL.' },
  { mode: 'lr', word: 'atleta', before: 'a', answer: 'tl', after: 'eta', options: ['tl', 't', 'tr'], emoji: '🏃', rule: 'a-TLE-ta leva TL.' },
  { mode: 'lr', word: 'palavra', before: 'pala', answer: 'vr', after: 'a', options: ['vr', 'v', 'vl'], emoji: '💬', rule: 'pa-la-VRA termina com VR.' },

  // LH vs L
  { mode: 'lh', word: 'coelho', before: 'coe', answer: 'lh', after: 'o', options: ['lh', 'l'], emoji: '🐰', rule: 'co-e-LHO tem o som suave do LH.' },
  { mode: 'lh', word: 'folha', before: 'fo', answer: 'lh', after: 'a', options: ['lh', 'l'], emoji: '🍃', rule: 'fo-LHA se escreve com LH.' },
  { mode: 'lh', word: 'bolha', before: 'bo', answer: 'lh', after: 'a', options: ['lh', 'l'], emoji: '🫧', rule: 'bo-LHA (de sabão) usa LH.' },
  { mode: 'lh', word: 'bola', before: 'bo', answer: 'l', after: 'a', options: ['l', 'lh'], emoji: '⚽', rule: 'bo-LA (de futebol) usa apenas L.' },
  { mode: 'lh', word: 'palhaço', before: 'pa', answer: 'lh', after: 'aço', options: ['lh', 'l'], emoji: '🤡', rule: 'pa-LHA-ço usa LH.' },
  { mode: 'lh', word: 'toalha', before: 'toa', answer: 'lh', after: 'a', options: ['lh', 'l'], emoji: '🛁', rule: 'to-a-LHA usa LH.' },
  { mode: 'lh', word: 'espelho', before: 'espe', answer: 'lh', after: 'o', options: ['lh', 'l'], emoji: '🪞', rule: 'es-pe-LHO usa LH.' },
  { mode: 'lh', word: 'mala', before: 'ma', answer: 'l', after: 'a', options: ['l', 'lh'], emoji: '🧳', rule: 'ma-LA (de viagem) usa apenas L.' },
  { mode: 'lh', word: 'orelha', before: 'ore', answer: 'lh', after: 'a', options: ['lh', 'l'], emoji: '👂', rule: 'o-re-LHA usa LH.' },
  { mode: 'lh', word: 'abelha', before: 'abe', answer: 'lh', after: 'a', options: ['lh', 'l'], emoji: '🐝', rule: 'a-be-LHA usa LH.' },
  { mode: 'lh', word: 'piolho', before: 'pio', answer: 'lh', after: 'o', options: ['lh', 'l'], emoji: '🔍', rule: 'pi-o-LHO usa LH.' },
  { mode: 'lh', word: 'ovelha', before: 'ove', answer: 'lh', after: 'a', options: ['lh', 'l'], emoji: '🐑', rule: 'o-ve-LHA usa LH.' },

  // R ou RR
  { mode: 'rr', word: 'terra', before: 'te', answer: 'rr', after: 'a', options: ['r', 'rr'], emoji: '🌎', rule: 'Entre duas vogais, para o som forte usamos RR: TER-RA.' },
  { mode: 'rr', word: 'garrafa', before: 'ga', answer: 'rr', after: 'afa', options: ['r', 'rr'], emoji: '🍾', rule: 'gar-RA-fa: som forte entre vogais pede RR.' },
  { mode: 'rr', word: 'cachorro', before: 'cacho', answer: 'rr', after: 'o', options: ['r', 'rr'], emoji: '🐶', rule: 'ca-chor-RO: som forte entre vogais pede RR.' },
  { mode: 'rr', word: 'arroz', before: 'a', answer: 'rr', after: 'oz', options: ['r', 'rr'], emoji: '🍚', rule: 'ar-ROZ: som forte entre vogais pede RR.' },
  { mode: 'rr', word: 'gorro', before: 'go', answer: 'rr', after: 'o', options: ['r', 'rr'], emoji: '🧢', rule: 'GOR-RO: som forte pede RR.' },
  { mode: 'rr', word: 'torre', before: 'to', answer: 'rr', after: 'e', options: ['r', 'rr'], emoji: '🗼', rule: 'TOR-RE: som forte pede RR.' },
  { mode: 'rr', word: 'barata', before: 'ba', answer: 'r', after: 'ata', options: ['r', 'rr'], emoji: '🪳', rule: 'ba-RA-ta: o som é fraquinho, então é um R só.' },
  { mode: 'rr', word: 'pera', before: 'pe', answer: 'r', after: 'a', options: ['r', 'rr'], emoji: '🍐', rule: 'PE-ra: som fraco entre vogais, um R só.' },
  { mode: 'rr', word: 'girafa', before: 'gi', answer: 'r', after: 'afa', options: ['r', 'rr'], emoji: '🦒', rule: 'gi-RA-fa: som fraco, um R só.' },
  { mode: 'rr', word: 'buraco', before: 'bu', answer: 'r', after: 'aco', options: ['r', 'rr'], emoji: '🕳️', rule: 'bu-RA-co: som fraco, um R só.' },
  { mode: 'rr', word: 'coração', before: 'co', answer: 'r', after: 'ação', options: ['r', 'rr'], emoji: '❤️', rule: 'co-ra-ÇÃO: som fraco, um R só.' },
  { mode: 'rr', word: 'rato', before: '', answer: 'r', after: 'ato', options: ['r', 'rr'], emoji: '🐀', rule: 'No começo da palavra, nunca usamos RR: um R só já é forte!' },
  { mode: 'rr', word: 'enrolado', before: 'en', answer: 'r', after: 'olado', options: ['r', 'rr'], emoji: '🌀', rule: 'Depois de N, um R só já tem som forte: en-RO-la-do.' },
  { mode: 'rr', word: 'carroça', before: 'ca', answer: 'rr', after: 'oça', options: ['r', 'rr'], emoji: '🛒', rule: 'car-RO-ça: som forte entre vogais pede RR.' },

  // Som de S: S, SS, C ou Ç
  { mode: 'som-s', word: 'pássaro', before: 'pá', answer: 'ss', after: 'aro', options: ['s', 'ss', 'ç'], emoji: '🐦', rule: 'Entre vogais, um S só vira som de Z. Para som de S, use SS!' },
  { mode: 'som-s', word: 'osso', before: 'o', answer: 'ss', after: 'o', options: ['s', 'ss', 'ç'], emoji: '🦴', rule: 'OS-SO: entre vogais, som de S pede SS.' },
  { mode: 'som-s', word: 'maçã', before: 'ma', answer: 'ç', after: 'ã', options: ['s', 'ss', 'ç'], emoji: '🍎', rule: 'ma-ÇÃ se escreve com Ç.' },
  { mode: 'som-s', word: 'cebola', before: '', answer: 'c', after: 'ebola', options: ['s', 'c', 'ç'], emoji: '🧅', rule: 'CEBOLA começa com C (C antes de E tem som de S).' },
  { mode: 'som-s', word: 'sapato', before: '', answer: 's', after: 'apato', options: ['s', 'c', 'ç'], emoji: '👞', rule: 'SAPATO começa com S.' },
  { mode: 'som-s', word: 'pescoço', before: 'pesco', answer: 'ç', after: 'o', options: ['s', 'ss', 'ç'], emoji: '🦒', rule: 'pes-CO-ço termina com Ç.' },
  { mode: 'som-s', word: 'açúcar', before: 'a', answer: 'ç', after: 'úcar', options: ['s', 'ss', 'ç'], emoji: '🍯', rule: 'a-ÇÚ-car se escreve com Ç.' },
  { mode: 'som-s', word: 'cinema', before: '', answer: 'c', after: 'inema', options: ['s', 'c', 'ç'], emoji: '🎬', rule: 'CINEMA começa com C. Lembre: Ç nunca vem antes de E ou I!' },
  { mode: 'som-s', word: 'travesseiro', before: 'trave', answer: 'ss', after: 'eiro', options: ['s', 'ss', 'ç'], emoji: '🛏️', rule: 'tra-ves-SEI-ro: som de S entre vogais pede SS.' },
  { mode: 'som-s', word: 'cansado', before: 'can', answer: 's', after: 'ado', options: ['s', 'ss', 'ç'], emoji: '😮‍💨', rule: 'Depois de consoante (N), um S só já tem som de S.' },
  { mode: 'som-s', word: 'dança', before: 'dan', answer: 'ç', after: 'a', options: ['s', 'ss', 'ç'], emoji: '💃', rule: 'DAN-ça se escreve com Ç.' },
  { mode: 'som-s', word: 'assobio', before: 'a', answer: 'ss', after: 'obio', options: ['s', 'ss', 'ç'], emoji: '😗', rule: 'as-so-BI-o: som de S entre vogais pede SS.' },
  { mode: 'som-s', word: 'cenoura', before: '', answer: 'c', after: 'enoura', options: ['s', 'c', 'ç'], emoji: '🥕', rule: 'CENOURA começa com C.' },
  { mode: 'som-s', word: 'passear', before: 'pa', answer: 'ss', after: 'ear', options: ['s', 'ss', 'ç'], emoji: '🚶', rule: 'pas-se-AR: som de S entre vogais pede SS.' },

  // M ou N
  { mode: 'm-n', word: 'campo', before: 'ca', answer: 'm', after: 'po', options: ['m', 'n'], emoji: '🌾', rule: 'Antes de P e B, sempre M!' },
  { mode: 'm-n', word: 'bomba', before: 'bo', answer: 'm', after: 'ba', options: ['m', 'n'], emoji: '💣', rule: 'Antes de B, sempre M!' },
  { mode: 'm-n', word: 'tempo', before: 'te', answer: 'm', after: 'po', options: ['m', 'n'], emoji: '⏳', rule: 'Antes de P, sempre M!' },
  { mode: 'm-n', word: 'sempre', before: 'se', answer: 'm', after: 'pre', options: ['m', 'n'], emoji: '🔁', rule: 'Antes de P, sempre M!' },
  { mode: 'm-n', word: 'limpo', before: 'li', answer: 'm', after: 'po', options: ['m', 'n'], emoji: '🧼', rule: 'Antes de P, sempre M!' },
  { mode: 'm-n', word: 'tambor', before: 'ta', answer: 'm', after: 'bor', options: ['m', 'n'], emoji: '🥁', rule: 'Antes de B, sempre M!' },
  { mode: 'm-n', word: 'empada', before: 'e', answer: 'm', after: 'pada', options: ['m', 'n'], emoji: '🥟', rule: 'Antes de P, sempre M!' },
  { mode: 'm-n', word: 'ponte', before: 'po', answer: 'n', after: 'te', options: ['m', 'n'], emoji: '🌉', rule: 'Antes de T, usamos N.' },
  { mode: 'm-n', word: 'onda', before: 'o', answer: 'n', after: 'da', options: ['m', 'n'], emoji: '🌊', rule: 'Antes de D, usamos N.' },
  { mode: 'm-n', word: 'banco', before: 'ba', answer: 'n', after: 'co', options: ['m', 'n'], emoji: '🪑', rule: 'Antes de C, usamos N.' },
  { mode: 'm-n', word: 'cinto', before: 'ci', answer: 'n', after: 'to', options: ['m', 'n'], emoji: '👖', rule: 'Antes de T, usamos N.' },
  { mode: 'm-n', word: 'pente', before: 'pe', answer: 'n', after: 'te', options: ['m', 'n'], emoji: '🪮', rule: 'Antes de T, usamos N.' },
  { mode: 'm-n', word: 'manga', before: 'ma', answer: 'n', after: 'ga', options: ['m', 'n'], emoji: '🥭', rule: 'Antes de G, usamos N.' },
  { mode: 'm-n', word: 'lenço', before: 'le', answer: 'n', after: 'ço', options: ['m', 'n'], emoji: '🤧', rule: 'Antes de Ç, usamos N.' },

  // NH ou LH
  { mode: 'nh', word: 'ninho', before: 'ni', answer: 'nh', after: 'o', options: ['nh', 'lh', 'n'], emoji: '🪺', rule: 'ni-NHO usa NH.' },
  { mode: 'nh', word: 'galinha', before: 'gali', answer: 'nh', after: 'a', options: ['nh', 'lh', 'n'], emoji: '🐔', rule: 'ga-li-NHA usa NH.' },
  { mode: 'nh', word: 'aranha', before: 'ara', answer: 'nh', after: 'a', options: ['nh', 'lh', 'n'], emoji: '🕷️', rule: 'a-ra-NHA usa NH.' },
  { mode: 'nh', word: 'minhoca', before: 'mi', answer: 'nh', after: 'oca', options: ['nh', 'lh', 'n'], emoji: '🪱', rule: 'mi-NHO-ca usa NH.' },
  { mode: 'nh', word: 'montanha', before: 'monta', answer: 'nh', after: 'a', options: ['nh', 'lh', 'n'], emoji: '🏔️', rule: 'mon-ta-NHA usa NH.' },
  { mode: 'nh', word: 'cozinha', before: 'cozi', answer: 'nh', after: 'a', options: ['nh', 'lh', 'n'], emoji: '🍳', rule: 'co-zi-NHA usa NH.' },
  { mode: 'nh', word: 'banheiro', before: 'ba', answer: 'nh', after: 'eiro', options: ['nh', 'lh', 'n'], emoji: '🚽', rule: 'ba-NHEI-ro usa NH.' },
  { mode: 'nh', word: 'joaninha', before: 'joani', answer: 'nh', after: 'a', options: ['nh', 'lh', 'n'], emoji: '🐞', rule: 'jo-a-ni-NHA usa NH.' },
  { mode: 'nh', word: 'agulha', before: 'agu', answer: 'lh', after: 'a', options: ['nh', 'lh', 'l'], emoji: '🪡', rule: 'a-gu-LHA usa LH.' },
  { mode: 'nh', word: 'ilha', before: 'i', answer: 'lh', after: 'a', options: ['nh', 'lh', 'l'], emoji: '🏝️', rule: 'i-LHA usa LH.' },
  { mode: 'nh', word: 'repolho', before: 'repo', answer: 'lh', after: 'o', options: ['nh', 'lh', 'l'], emoji: '🥬', rule: 're-po-LHO usa LH.' },
  { mode: 'nh', word: 'vermelho', before: 'verme', answer: 'lh', after: 'o', options: ['nh', 'lh', 'l'], emoji: '🟥', rule: 'ver-me-LHO usa LH.' },

  // Sons surdos x sonoros (P/B, T/D, F/V, C/G)
  { mode: 'surdas', word: 'boneca', before: '', answer: 'b', after: 'oneca', options: ['p', 'b'], emoji: '🪆', rule: 'BONECA começa com B: a garganta vibra!' },
  { mode: 'surdas', word: 'pipoca', before: '', answer: 'p', after: 'ipoca', options: ['p', 'b'], emoji: '🍿', rule: 'PIPOCA começa com P: um estourinho de ar, sem vibrar.' },
  { mode: 'surdas', word: 'cabelo', before: 'ca', answer: 'b', after: 'elo', options: ['p', 'b'], emoji: '💇', rule: 'ca-BE-lo usa B.' },
  { mode: 'surdas', word: 'sapato', before: 'sa', answer: 'p', after: 'ato', options: ['p', 'b'], emoji: '👞', rule: 'sa-PA-to usa P.' },
  { mode: 'surdas', word: 'telefone', before: '', answer: 't', after: 'elefone', options: ['t', 'd'], emoji: '📞', rule: 'TELEFONE começa com T (sem vibrar).' },
  { mode: 'surdas', word: 'dinossauro', before: '', answer: 'd', after: 'inossauro', options: ['t', 'd'], emoji: '🦖', rule: 'DINOSSAURO começa com D (vibrando).' },
  { mode: 'surdas', word: 'dado', before: '', answer: 'd', after: 'ado', options: ['t', 'd'], emoji: '🎲', rule: 'DADO começa com D.' },
  { mode: 'surdas', word: 'fogueira', before: '', answer: 'f', after: 'ogueira', options: ['f', 'v'], emoji: '🔥', rule: 'FOGUEIRA começa com F: só um sopro.' },
  { mode: 'surdas', word: 'vassoura', before: '', answer: 'v', after: 'assoura', options: ['f', 'v'], emoji: '🧹', rule: 'VASSOURA começa com V: o pescoço vibra.' },
  { mode: 'surdas', word: 'escova', before: 'esco', answer: 'v', after: 'a', options: ['f', 'v'], emoji: '🪥', rule: 'es-CO-va usa V.' },
  { mode: 'surdas', word: 'fruta', before: '', answer: 'f', after: 'ruta', options: ['f', 'v'], emoji: '🍓', rule: 'FRUTA começa com F.' },
  { mode: 'surdas', word: 'girafa', before: '', answer: 'g', after: 'irafa', options: ['c', 'g'], emoji: '🦒', rule: 'GIRAFA começa com G.' },
  { mode: 'surdas', word: 'jacaré', before: 'ja', answer: 'c', after: 'aré', options: ['c', 'g'], emoji: '🐊', rule: 'ja-ca-RÉ usa C.' },
  { mode: 'surdas', word: 'macaco', before: 'ma', answer: 'c', after: 'aco', options: ['c', 'g'], emoji: '🐒', rule: 'ma-CA-co usa C.' }
];

/**
 * Trava-línguas para treinar a fala (articulação) com áudio normal e devagar.
 * "focus" = grupos de letras destacados no texto.
 */
export const TONGUE_TWISTERS = [
  { text: 'O rato roeu a roupa do rei de Roma.', focus: ['r'], emoji: '🐀', skill: 'R forte' },
  { text: 'Três pratos de trigo para três tigres tristes.', focus: ['tr', 'pr', 'gr'], emoji: '🐯', skill: 'TR, PR e GR' },
  { text: 'Pedro pregou um prego na porta preta.', focus: ['pr'], emoji: '🔨', skill: 'PR' },
  { text: 'O peito do pé do Pedro é preto.', focus: ['p'], emoji: '🦶', skill: 'P' },
  { text: 'A aranha arranha a rã. A rã arranha a aranha.', focus: ['nh', 'rr'], emoji: '🕷️', skill: 'NH e RR' },
  { text: 'Bagre branco, branco bagre.', focus: ['br', 'gr'], emoji: '🐟', skill: 'BR e GR' },
  { text: 'A pia perto do pinto, o pinto perto da pia.', focus: ['p'], emoji: '🐥', skill: 'P' },
  { text: 'Fia, fio a fio, fino fio, frio a frio.', focus: ['fr', 'f'], emoji: '🧵', skill: 'F e FR' },
  { text: 'Num ninho de mafagafos há sete mafagafinhos.', focus: ['nh'], emoji: '🪺', skill: 'NH' },
  { text: 'Olha o sapo dentro do saco, o saco com o sapo dentro.', focus: ['s'], emoji: '🐸', skill: 'S' },
  { text: 'A vaca malhada foi molhada por outra vaca molhada e malhada.', focus: ['lh'], emoji: '🐄', skill: 'LH' },
  { text: 'O sabiá não sabia que o sábio sabia que o sabiá não sabia assobiar.', focus: ['s'], emoji: '🐦', skill: 'S' },
  { text: 'Clara clareou o claro clarão.', focus: ['cl'], emoji: '💡', skill: 'CL' },
  { text: 'Plínio planta plantas na planície.', focus: ['pl'], emoji: '🪴', skill: 'PL' },
  { text: 'Glória gosta de globo e de glacê.', focus: ['gl'], emoji: '🌍', skill: 'GL' },
  { text: 'Chico chegou com chuva, chinelo e chocolate.', focus: ['ch'], emoji: '🌧️', skill: 'CH' },
  { text: 'Bruno brinca com o brinquedo brilhante.', focus: ['br', 'lh'], emoji: '🧸', skill: 'BR e LH' },
  { text: 'Flávia faz flores de flanela.', focus: ['fl'], emoji: '🌸', skill: 'FL' }
];
