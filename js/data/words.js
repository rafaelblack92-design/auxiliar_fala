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
  { word: 'janela', syllables: ['ja', 'ne', 'la'], category: 'silabas', focus: 'ja-ne-la', emoji: '🪟', hint: 'Por onde entra luz e vento.', rule: 'Três palmas: JA - NE - LA.' }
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
  { group: 'lh', a: { word: 'pilha', emoji: '🔋', highlight: 'lh' }, b: { word: 'pila', emoji: '🪙', highlight: 'l' }, tip: 'PILHA tem o som suave do LH.' }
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
  { mode: 'lh', word: 'abelha', before: 'abe', answer: 'lh', after: 'a', options: ['lh', 'l'], emoji: '🐝', rule: 'a-be-LHA usa LH.' }
];
