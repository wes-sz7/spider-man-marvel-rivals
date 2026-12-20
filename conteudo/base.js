// Golpes usados nas sequências: [nome em português, termo da comunidade, ícone da habilidade em icones/]
const GOLPES = {
  C: ["Teia", "cluster", "teia"], D: ["Pancada", "downslam", "soco"], U: ["Gancho", "uppercut", "gancho"],
  G: ["Puxão", "GOH", "puxao"], T: ["Voo até o alvo", "GOHT", "puxao"], M: ["Soco", "melee", "soco"],
  J: ["Pulo", "jump", "pulo"], S: ["Cancelar no balanço", "swing cancel", "balanco"], SS: ["Balanço simples", "simple swing", "balanco"],
  B: ["Balançar até o alvo", "swing", "balanco"], Z: ["Zip até os pés", "zip", "balanco"], Y: ["Simbionte", "team-up", "simbionte"], X: ["Sair", "escape"],
};

const GLOSSARIO = [
  ["Teia", "cluster", "O tiro de teia à distância. Marca o inimigo, e quase todo combo começa com ela."],
  ["Puxão", "GOH, Get Over Here", "Puxa o inimigo até você e o congela. Recarga: 8 s."],
  ["Voo até o alvo", "GOHT, Get Over Here Targeting", "Com o inimigo marcado pela teia, é você que voa até ele e chuta."],
  ["Gancho", "uppercut", "Soco de baixo para cima. Tem 2 cargas, com 6 s de recarga."],
  ["Pancada", "downslam", "Golpe de cima para baixo. Sai quando você está no ar depois de pulo duplo, balanço ou ao soltar a parede."],
  ["Soco", "melee, primary, punch", "O ataque básico corpo a corpo."],
  ["Balanço", "swing", "A teia de locomoção. Tem 3 cargas, com 6 s de recarga cada."],
  ["Balanço simples", "simple swing", "A versão automática do balanço. Usada para cortar animações, mas gasta 1 carga."],
  ["Cancelar animação", "animation cancel", "Usar um golpe para cortar o final da animação do anterior. Tudo sai mais rápido."],
  ["Cancelar no balanço", "swing cancel", "Tocar no balanço só para cortar a animação, sem sair voando."],
  ["Zip", "zip", "Puxar a si mesmo para o chão ou para uma superfície com a teia."],
  ["B-hop", "bunny hop", "Cancelar o zip com uma teia e emendar pulos sem perder a velocidade."],
  ["Yoyo", "yoyo", "Combo em que o inimigo é puxado para o alto e apanha no ar."],
  ["Controle", "CC, crowd control", "Qualquer efeito que empurra, puxa ou interrompe você."],
  ["Atordoamento", "stun", "Controle mais forte: você fica parado, sem agir."],
  ["Escudo extra", "overshield", "Vida temporária por cima da vida normal."],
  ["Entrada leve", "soft engage", "Entrar só para o inimigo gastar habilidades, e sair."],
  ["Entrada pesada", "hard engage", "Entrar de verdade, para eliminar."],
  ["Mergulho", "dive", "Atacar a linha de trás do time inimigo."],
  ["Proteção", "peel", "Quando o time inimigo gasta recursos para tirar você de cima do alvo."],
  ["Marcação", "marking", "Quando um inimigo vigia os pontos de onde você costuma atacar."],
  ["Aterrar", "ground", "Efeito que impede voar, balançar ou pular."],
  ["Versão aprimorada", "enhanced", "Versão mais forte do team-up, que depende do parceiro certo no time."],
];

const CONFIG = [
  ["Balanço automático", "Desligado", "auto swing"],
  ["Segurar para balançar", "Ligado", "hold to swing"],
  ["Segurar para escalar", "Ligado", "hold to crawl"],
  ["Balanço manual", "Com tecla própria", "manual swing"],
  ["Puxão e voo até o alvo", "Em botões diferentes", "GOH e GOHT"],
  ["Voo até o alvo + gancho", "No mesmo botão (opcional). Facilita o FFAME stack", "GOHT + uppercut"],
  ["Pulo na roda do mouse", "Opcional. Necessário para a escalada rápida e o downslam infinito", "jump no scroll"],
];

const TREINO = [
  ["Configure e aprenda os golpes", "Ajuste as opções mais abaixo, leia o glossário e teste cada golpe no modo treino até saber o que ele faz.", "#config"],
  ["Comece pelas entradas seguras", "Opener, Drive by e Downslam drive by. São curtas e ensinam a entrar, gastar o recurso do inimigo e sair.", "#combo-opener"],
  ["Domine o cancelamento de animação", "É a base de todos os combos rápidos. O input buffering deixa isso bem mais fácil.", "#tec-buffer"],
  ["Aprenda dois combos de eliminação", "O de 275 e o BNB. Os dois são fáceis e já resolvem boa parte das lutas.", "#combo-c275"],
  ["Estude quando entrar", "Um combo perfeito na hora errada não elimina ninguém. Leia os fundamentos.", "#fundamentos"],
  ["Suba para os combos médios", "Sokkombo, Simple swing e Hydro. Os pulos evitam que você seja atordoado no meio.", "#combo-sokkombo"],
  ["Por último, os difíceis", "Yoyo, GKR, The Ladder e o combo com Simbionte.", "#combo-yoyo"],
];

const FUNDAMENTOS = [
  { id: "onde", titulo: "De onde atacar", blocos: [
    ["Chegue por trás, sem ser visto", ["Vá por um ângulo para onde ninguém está olhando, ou atrás de cobertura. Se der, com vantagem de altura.", "Evite o caminho principal e não tome dano dos tanques e DPS no trajeto.", "Cuidado com o barulho: o balanço é silencioso, mas teia, pulo duplo e pancada fazem muito som."]],
    ["Um bom ponto tem três coisas", ["Um kit de vida por perto.", "Vantagem de altura.", "Cobertura contra a linha de frente e os DPS inimigos."]],
    ["Como saber se te descobriram", ["Se você espia e ninguém atira nem olha para você, ainda não sabem que está ali.", "Se atiraram na sua posição, saia e procure outro ângulo."]],
    ["Se o seu ponto está sempre ocupado", ["Vá para outro ângulo. Você é o personagem mais rápido do jogo e costuma chegar antes de eles reagirem.", "Ou vença o 1 contra 1. Se ele estiver recebendo cura ou ajuda, desista e troque de ângulo.", "Nunca entre duas vezes seguidas pelo mesmo lugar."]],
    ["Se te marcam o tempo todo", ["Provoque. Enquanto gastam tempo com você, não estão atirando no seu time, e isso já é valor.", "Para render mais, use puxões: para fora do mapa ou para o meio do seu time."]],
  ]},
  { id: "quem", titulo: "Quem atacar", blocos: [
    ["Ordem de prioridade", ["1º: suportes.", "2º: DPS.", "3º: tanques.", "É um guia geral, não vale para toda situação."]],
    ["Proteção e marcação são coisas diferentes", ["Proteção: você já entrou, e eles gastam bolhas e tiros para te tirar do alvo. É mais fácil de enfrentar, porque gastam recursos.", "Marcação: vigiam os pontos de onde você entra. É mais difícil, porque você entra menos e eles gastam pouco."]],
    ["O que fazer quando te marcam ou protegem muito", ["Impeça as jogadas deles: dispute os ângulos que os DPS querem e segure os mergulhos deles.", "Busque puxões para fora do mapa ou para a sua linha de trás.", "Provoque quem te marca até gastar os recursos, e então elimine. É o melhor método, segundo o autor.", "Faça entradas leves até desistirem ou até abrir espaço para um combo rápido.", "Peça um segundo mergulhador, ou ajuda para quebrar o que te atrapalha, como os polvos e a bolha do Namor."]],
  ]},
  { id: "quando", titulo: "Quando atacar", blocos: [
    ["Entrada leve: para gastar recursos", ["Serve para o inimigo usar as habilidades que te param. Entre, provoque e saia rápido.", "Suas recargas voltam antes das dos suportes e DPS, desde que você não gaste o puxão.", "Antes da luta: use um Drive by para arrancar uma habilidade de graça. Entre por onde não te vejam.", "Durante a luta: entre quando os tanques já estão brigando e seu time está avançando."]],
    ["Entrada pesada: para eliminar", ["Só entre de verdade depois que o alvo gastou 1 ou 2 habilidades de defesa e a luta está boa para o seu time.", "Separe o alvo do time com o puxão, ou atraia-o para trás de uma parede que bloqueie a cura do outro suporte.", "Não saia sem uma eliminação ou sem ter forçado uma ultimate."]],
    ["Na defesa", ["Deixe o time inimigo avançar. Os suportes costumam ficar na carga enquanto tanques e DPS sobem, e ficam sozinhos."]],
    ["Regra fácil de lembrar", ["Eles jogam recuados? Jogue agressivo e mergulhe bastante.", "Eles jogam agressivo? Segure, e use só puxões e entradas leves."]],
    ["Se alguém fica só te esperando", ["Contra Namor, Hela ou Bucky de guarda, use combos rápidos como o de 275.", "Se não der, continue nas entradas leves até cansarem, ou peça um segundo mergulhador."]],
    ["O que são habilidades de defesa", ["São as que param ou atrapalham sua entrada: o congelamento da Luna, o empurrão da Mulher Invisível, o teleporte da Raposa Branca, e também escudo extra e cura própria.", "Veja as de cada um na seção Personagens."]],
  ]},
];

const TECNICAS = [
  { grupo: "Essenciais", itens: [
    { id: "cancel", nome: "Cancelamento de animação", en: "Animation cancels", msg: "20/07/2025 10:43", texto: [
      "Corta a animação do golpe para o próximo sair mais cedo.",
      "**Soco:** segure o soco e solte as teias no tempo certo, uma entre cada soco.",
      "**Gancho, com teia:** gancho → balanço → teia → soco. A pancada sai na hora.",
      "**Gancho, sem teia:** gancho → cancelar no balanço → segurar o soco. A pancada sai quando a animação do balanço acaba. Se o balanço prender em algo, ela sai na hora, mas você gasta uma carga.",
      "**Gancho → puxão:** use se não quiser gastar teia ou se quiser puxar alguém para fora do mapa."] },
    { id: "buffer", nome: "Segurar o botão antes", en: "Input buffering", msg: "23/11/2025 11:02", texto: [
      "O jogo aceita o comando antes da hora. Se você segurar a teia durante o combo, ela sai assim que for possível. Isso deixa os cancelamentos mais fáceis e constantes.",
      "Para cancelar animações: segure o soco e toque na teia, ou toque no balanço e depois na teia.",
      "**Cuidado:** com soco e teia segurados juntos, só a teia sai, porque ela tem prioridade.",
      "**Exemplo do yoyo:** o autor segura a teia e só toca no balanço."] },
    { id: "saporen", nome: "Saporen e cancelamento do voo", en: "Saporen tech", msg: "20/07/2025 10:56", texto: [
      "**Versão fácil:** teia → pancada → voo até o alvo → gancho. Acerte o tempo para o voo conectar mesmo depois que a marca da teia some.",
      "**Versão difícil:** teia → gancho → cancelar no balanço → voo até o alvo.",
      "**Atenção:** cancelar o voo com o balanço tira o dano dele. Com o gancho não: ele espera o chute acertar e só então corta a animação."] },
    { id: "ffame", nome: "FFAME stack", en: "FFAME stack", msg: "22/11/2025 16:17", texto: ["Coloque o voo até o alvo e o gancho no mesmo botão. Os dois golpes saem quase juntos, e fica bem mais fácil de fazer."] },
    { id: "simples", nome: "Pancada e eliminação mais rápidas", en: "Simple swing", msg: "28/01/2026 09:46", texto: [
      "**Pancada mais rápida:** use o balanço simples para cancelar o gancho, ou qualquer golpe.",
      "**Eliminação mais rápida:** depois do primeiro soco, toque no balanço simples sem chegar a sair do chão. O soco e a teia saem quase como um só golpe.",
      "Dá para encaixar em qualquer combo, mas cada uso gasta 1 carga de balanço."] },
  ]},
  { grupo: "Movimentação", itens: [
    { id: "movimento", nome: "Todas as formas de se mover", en: "Movement", msg: "20/07/2025 11:49", texto: [
      "**Balanço:** as teclas de direção e a câmera mudam o ângulo. Não vá até o fim do arco: a animação final te deixa mais lento.",
      "**B-hop:** dê um zip para o chão, cancele com uma teia e acerte o tempo dos pulos para manter a velocidade.",
      "**B-hop com gancho:** emenda o gancho para levar o embalo sem precisar tocar o chão.",
      "**Balanço com gancho:** junta o embalo dos dois.",
      "**Como conseguir a pancada:** pulo duplo, soltar a parede ou balanço."] },
    { id: "embalo", nome: "Embalo do balanço com gancho e extras", en: "Swing uppercut momentum stack", msg: "20/07/2025 12:01", texto: [
      "**Embalo:** funciona também balançando em direção ao chão, se você estiver alguns metros acima dele.",
      "**Quique na parede:** toque no balanço mirando a parede à sua frente. Pouco útil.",
      "**Pancada infinita:** com o pulo na roda do mouse, gire e dê a pancada. Raramente funciona em luta.",
      "**Cancelar o puxão:** só dá depois que ele acerta alguém. Deixa o yoyo mais rápido."] },
    { id: "jitward", nome: "Quique do Jitward", en: "The Jitward bounce", msg: "28/01/2026 09:37", texto: ["Segure o soco enquanto faz B-hop. Se você errar o tempo, não perde toda a velocidade. Ótimo para treinar o B-hop."] },
    { id: "longo", nome: "Balanço longo", en: "Long swing", msg: "06/12/2025 14:01", texto: [
      "Olhe para o braço do Spider-Man. Quando a visão abrir, ou a teia estiver para soltar, vire cerca de 180°. Não precisa ser exato.",
      "É prática. **Evite:** balançar tão baixo que o pé toca o chão, balançar alto demais com teia curta, não olhar para o ponto de apoio e chegar perto demais dele."] },
    { id: "escalada", nome: "Escalada mais rápida", en: "Faster crawl", msg: "20/07/2025 12:11", texto: ["Coloque o pulo na roda do mouse e gire enquanto escala. A parede precisa ser reta, sem relevo."] },
    { id: "infinito", nome: "Balanço simples infinito", en: "Infinite simple swing", msg: "28/01/2026 09:48", texto: ["Onde a teia não tem onde prender, como em teto baixo ou área sem construções altas, o balanço simples não gasta carga. Use à vontade."] },
  ]},
  { grupo: "Puxões e respostas", itens: [
    { id: "foramapa", nome: "Puxar para fora do mapa", en: "Off-map pulls", msg: "20/07/2025 12:43", texto: [
      "Exige dominar a movimentação e o cancelamento do gancho. São cinco jeitos:",
      "**1. Da borda:** pulo → puxão → pulo.",
      "**2. Com B-hop:** inclua o puxão no meio do B-hop.",
      "**3. B-hop com gancho:** dê o gancho no B-hop e cancele no puxão, em vez da teia.",
      "**4. Embalo com gancho:** balanço com gancho, cancelando o gancho no puxão.",
      "**5. Na horizontal:** a versão deitada da anterior."] },
    { id: "time", nome: "Puxar para o time eliminar", en: "Pull para o time", msg: "15/09/2025 16:33", texto: ["O puxão congela o alvo por cerca de 2 segundos. É tempo de sobra para seu time acertar tiros na cabeça."] },
    { id: "resposta", nome: "Responder a um controle", en: "CC downslam answer", msg: "03/09/2026 12:16", texto: ["Tomou um controle longo, como o da Elsa, o gancho do Bucky ou o agarrão do Thor? Vá carregando uma teia. Você responde com dano enquanto o inimigo ainda está preso na animação."] },
  ]},
  { grupo: "Team-ups", itens: [
    { id: "simbionte", nome: "Simbionte: como usar", en: "Symbiote team-up", msg: "14/08/2026 06:57", texto: ["Pode ser cancelado como o gancho, inclusive com o balanço simples, para a teia sair mais rápido.", "Use para começar um combo, para escapar de atordoamentos no meio, ou no fim, para dar mais dano ou sair."] },
    { id: "simbdefesa", nome: "Simbionte: defesa", en: "Symbiote team-up", msg: "14/08/2026 06:59", texto: ["Durante o uso você fica imune a controle e recebe 90% menos dano. Serve para escapar de ultimates e atordoamentos, ou interrompê-los."] },
    { id: "fantasma", nome: "Pulo fantasma", en: "Ghost hop", msg: "14/08/2026 07:01", texto: ["Cancele o Simbionte muito rápido: balanço → teia → pulo, quase ao mesmo tempo. Ele não entra em recarga, e você ganha um pulo duplo com embalo extra."] },
    { id: "simbdano", nome: "Simbionte: dano e cancelamentos", en: "Symbiote team-up", msg: "14/08/2026 07:07", texto: ["O primeiro acerto dá 30 e o segundo 10, total de 40.", "A versão aprimorada aumenta o dano ao longo do tempo e deixa os inimigos lentos. Na ficha do Spider-Man, o autor fala em até 50 no total.", "Qualquer habilidade pode ser cancelada no Simbionte, do balanço ao gancho."] },
    { id: "peni", nome: "Peni: bomba de teia", en: "Peni team-up", msg: "14/08/2026 07:17", texto: ["Grudar a bomba não dá dano, mas a explosão dá 50.", "Qualquer golpe cancela nela, menos o gancho. Dá para fazer teia → bomba → teia muito rápido.", "Bater palma sem lançar a bomba dá 50 de escudo extra e recarrega todas as teias."] },
    { id: "peniescudo", nome: "Peni: escudo aprimorado", en: "Peni team-up", msg: "14/08/2026 07:21", texto: ["Na versão aprimorada, cada marca de teia estourada dá 40 de escudo extra, até 80. Ativando o team-up junto, vai a 130."] },
  ]},
];

// dif: 1 fácil, 2 médio, 3 difícil
const COMBOS = [
  { id: "opener", nome: "Opener", dif: 1, dano: "200", msg: "14/08/2026 05:47", seq: ["D","C","U","X"], uso: "Muito dano de uma vez, para forçar o inimigo a gastar habilidades. Entre, bata e saia." },
  { id: "driveby", nome: "Drive by", dif: 1, dano: "145", msg: "22/11/2025 11:25", seq: ["C","B","U","X"], uso: "Ótimo para forçar atordoamentos e controles. Passe pelo alvo, dê o gancho e deixe o embalo te levar embora." },
  { id: "c275", nome: "Combo de 275", dif: 1, dano: "275", msg: "22/11/2025 04:06", seq: ["C","D","C","U"], uso: "Pegar o inimigo de surpresa. É tão rápido que funciona mesmo quando estão te marcando." },
  { id: "bnb", nome: "BNB", en: "Bread and Butter", dif: 1, dano: "330 ou 260", msg: "09/12/2026 05:52", seq: ["C","T","S","C","D"], seq2: ["C","C","T","U","S","C"], rot: "Versão pancada: 330", rot2: "Versão só teias: 260", dano1: "330", dano2: "260", video2: "bnb_cluster_cluster", uso: "O combo do dia a dia, com dano rápido. Na versão só teias, você pode mudar a ordem delas como preferir." },
  { id: "rbnb", nome: "Reverse BNB", dif: 1, dano: "330", msg: "04/09/2026 13:46", seq: ["C","D","C","T","U"], uso: "Entrar e sair rápido. É o combo mais recomendado nas fichas, mas dá para curar através dele se o alvo não estiver sob foco." },
  { id: "rubnb", nome: "Reverse UBNB", en: "Reverse Uppercut BNB", dif: 1, dano: "345", msg: "03/10/2026 03:55", seq: ["C","U","C","T","U"], uso: "Versão com dois ganchos, que também controla o alvo. Também pode ser curado se o alvo não estiver sob foco." },
  { id: "fake", nome: "Combos falsos", en: "Fake combos", dif: 1, dano: "Varia", msg: "14/08/2026 05:56", uso: "Comece qualquer combo com o puxão e pare no meio, assim que o inimigo gastar a habilidade. Às vezes é o único jeito de arrancar, por exemplo, o teleporte da Raposa Branca." },
  { id: "tanque", nome: "Triturador de tanque", en: "Tank shredder", dif: 1, dano: "Varia", msg: "14/08/2026 06:01", uso: "Não existe sequência fixa. Improvise com o que tiver, sempre emendando teia com soco ou gancho. Se o tanque for imune a controle, mas não a atordoamento, encaixe um puxão para congelá-lo." },
  { id: "ddriveby", nome: "Downslam drive by", dif: 2, dano: "130", msg: "14/08/2026 05:49", seq: ["C","D","X"], uso: "Troca o Drive by sem gastar o gancho. É um pouco melhor contra personagens que voam." },
  { id: "saporeon", nome: "Saporeon + FFAME stack", dif: 2, dano: "255", msg: "22/11/2025 09:44", seq: ["C","D","T","U"], uso: "Muito rápido. Médio se o voo e o gancho estiverem no mesmo botão, difícil se não estiverem." },
  { id: "nostun", nome: "No stun", dif: 2, dano: "300", msg: "22/11/2025 16:06", seq: ["C","Z","U","S","C","G","D"], uso: "Depois do gancho, o inimigo tenta te atordoar. O puxão congela ele antes, e o atordoamento não acerta." },
  { id: "simpleswing", nome: "Simple swing", dif: 2, dano: "330", msg: "28/01/2026 09:52", seq: ["C","T","SS","D","C","U"], uso: "Dano alto e concentrado. O balanço simples te desloca um pouco e ajuda a escapar de controles." },
  { id: "sokkombo", nome: "Sokkombo", dif: 2, dano: "270", msg: "06/09/2026 16:05", seq: ["C","G","J","M","C","J","U"], uso: "Para fugir de atordoamentos como os de Luna e Mantis. Você quase não toca o chão, então os de área não te pegam." },
  { id: "weave", nome: "Quick weave", dif: 2, dano: "275", msg: "06/09/2026 16:02", seq: ["C","J","M","C","J","U","S","C"], uso: "Para quando o puxão está em recarga e o alvo não recebe cura. Não precisa de team-up." },
  { id: "extsokk", nome: "Extended sokkombo", dif: 2, dano: "370", msg: "03/09/2026 12:20", seq: ["C","G","M","C","M","J","C","J","U"], uso: "Supera a cura da bolha com mergulho do Jeff e a do drone do Ultron. Sem os pulos, você pode ser controlado no meio." },
  { id: "hydro", nome: "Hydro", dif: 2, dano: "370", msg: "03/09/2026 14:38", seq: ["C","G","M","C","SS","M","J","C","J","U"], uso: "Muito dano concentrado. Sem os pulos, você pode ser controlado no meio." },
  { id: "dodge", nome: "Combos com esquiva", en: "Dodge combos", dif: 2, semdif: true, dano: "Varia", msg: "03/09/2026 12:22", uso: "São os combos normais, mas segurando A ou D para se mover durante a execução. Também vale incluir pulos, como no Sokkombo, ou entrar várias vezes no mesmo mergulho." },
  { id: "yoyo", nome: "Swing cancel yoyo", dif: 3, dano: "300", msg: "22/11/2025 09:46", credito: "icegawd", seq: ["G","J","S","C","U","S","D"], uso: "Tira o alvo de dentro da ultimate de Manto e Adaga e da área das lâmpadas do Loki. Também dificulta a cura vinda do outro suporte. Se não conseguir o primeiro cancelamento, pule: o dano é o mesmo, só fica mais lento." },
  { id: "gkr", nome: "The GKR", dif: 3, dano: "285", msg: "06/09/2026 16:04", seq: ["M","M","C","G","M","C","U"], uso: "O combo ideal contra o Jeff: elimina mesmo com a cura da bolha. Não precisa de precisão, só segure o soco o tempo todo." },
  { id: "ladder", nome: "The Ladder", dif: 3, dano: "305", msg: "08/09/2026 04:12", seq: ["Y","S","C","U","S","C","D"], uso: "Leva o inimigo para o alto, onde ele não consegue usar habilidades de chão, como a bolha de Manto e Adaga. Precisa do Simbionte." },
  { id: "matchu", nome: "Matchuhydrokunsekkombiotombo", dif: 3, dano: "390 a 400", msg: "07/09/2026 02:33", credito: "Matchu", seq: ["C","G","M","C","Y","SS","M","C","U"], uso: "O maior dano da lista. Chega a 400 com os dois acertos do Simbionte. Sem pulos, você pode ser controlado no meio." },
];
