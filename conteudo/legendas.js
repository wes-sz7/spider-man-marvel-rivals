// Transforma o nome original do arquivo em uma legenda em português.
const PALAVRAS = {
  ult: "ultimate", ults: "ultimate", cc: "controle", stun: "atordoamento", stunned: "atordoado", freeze: "congelamento",
  overshield: "escudo extra", overshielf: "escudo extra", shield: "escudo", hield: "escudo", hook: "fisgada", grab: "agarrão",
  gtab: "agarrão", slow: "lentidão", pull: "puxão", dash: "avanço", bubble: "bolha", bubbble: "bolha", tp: "teleporte",
  trap: "armadilha", bullet: "bala", combo: "combo", sokkombo: "sokkombo", yoyo: "yoyo", yoy: "yoyo", hydro: "hydro",
  sleep: "sono", lamps: "lâmpadas", recognition: "reconhecer o verdadeiro", radius: "alcance", dodge: "esquiva", cancel: "cancelamento",
  cancels: "cancelamento", cancerl: "cancelamento", cacnel: "cancelamento", double: "dupla", jump: "pulo", uppercut: "gancho", punch: "soco", kick: "chute",
  block: "bloqueio", def: "defesa", deflect: "deflexão", defelct: "deflexão", ground: "aterrar", minions: "lacaios", fade: "sumiço",
  nest: "ninho", mines: "minas", wall: "parede", turret: "torreta", shotgun: "escopeta", gun: "arma", bird: "ave", squid: "polvo",
  squids: "polvos", ice: "gelo", revive: "reviver", res: "sinalizador", prism: "prisma", dive: "mergulho", flight: "voo", cape: "capa",
  float: "flutuar", spit: "cuspe", cleanse: "remover controles", cleasne: "remover controles", crystal: "cristal", diamond: "diamante", invs: "invisibilidade",
  immune: "imunidade", immunity: "imunidade", enchanced: "aprimorado", enchacned: "aprimorado", unenchanced: "versão normal", fake: "falso",
  opener: "opener", downslam: "pancada", cluster: "teia", recharge: "recarga", voiceline: "fala", break: "quebrar", kill: "eliminação",
  dmg: "dano", push: "empurrão", mark: "marca", multi: "múltipla", ladder: "the ladder", bnb: "BNB", stuff: "geral", method: "método", methods: "formas",
  self: "própria", heal: "cura", heals: "cura", healing: "cura", team: "team-up", hood: "Capuz", example: "exemplo", tank: "tanque",
  counter: "resposta", gamma: "gama", burst: "explosão", histcan: "hitscan", lightining: "raio", shift: "shift", fire: "fogo",
  dp: "Deadpool", venom: "Venom", adam: "Adam", mk: "Cavaleiro da Lua", demon: "demônio", symbiote: "Simbionte", ghost: "fantasma", hop: "pulo",
  peni: "Peni", gambit: "Gambit", baiting: "isca", bypass: "atravessar", teammate: "aliado", e: "habilidade E", f: "habilidade F",
};
// Casos em que a tradução palavra por palavra ficaria confusa.
const FRASES = {
  self_heal: "cura própria", team_up: "team-up", team_u: "team-up", soul_bond: "elo de almas", wall_hacks: "ver através das paredes",
  damage_reduction: "redução de dano", right_click: "botão direito", double_jump: "pulo duplo", earth_bound: "aterrado",
  cc_immune: "imunidade a controle", cc_immunity: "imunidade a controle", animation_cancels: "cancelamento de animação",
};
const LEGENDAS = {
  luna_adam: "Team-up com Adam", luna_self_heal_methods: "Formas de se curar", soul_bond_adam: "Elo de almas",
  adam_heals_and_ult: "Cura e ultimate", adam_kill_combo: "Combo de eliminação", adam_combo: "Combo", jeff_spit_2: "Cancelar a ultimate no cuspe",
  jeff_yoy: "Yoyo contra o Jeff", jeff_venom: "Team-up com Venom", jeff_DP_team_up: "Team-up com Deadpool", jeff_hydro: "Hydro",
  loki_recognition: "Reconhecer o verdadeiro", yoyo_white_fox_method: "Yoyo", fox_shield_thingy: "Escudo do teleporte", fox_ult_break: "Quebrar a ultimate",
  fox_ult_heal: "Cura na ultimate", DPcombo: "Combo", DPSPool_E: "Deadpool na área", DPSPool_ult: "Ultimate", DP_Pierce: "Tiros perfurantes",
  DP_gambit_team_up: "Team-up com Gambit", DP_ult: "Ultimate", DP_overshield: "Escudo extra", DP_self_heal: "Cura própria",
  DP_overshield_from_bounce: "Escudo ao pular na cabeça", DP_ults_1: "Ultimates, parte 1", DP_ults_2: "Ultimates, parte 2",
  blade_anti: "Impede cura", blade_mk_team_up: "Team-up com Cavaleiro da Lua", elsa_bullet: "Bala", Elsa_DP_bullet: "Bala do team-up com Deadpool",
  cyclops_team_up_E: "Team-up, habilidade E", cyclops_ult_double: "Ultimate, explosão dupla", cyclops_ult_dodge: "Desviar da ultimate",
  fanta_team_up_CC: "Controle do team-up", torch_overshield_team_up: "Escudo do team-up", psy_cnd_team_up: "Team-up com Manto e Adaga",
  psy_emma_team_up: "Team-up com Emma Frost", psylocke_combo: "Combo", wolv_revive: "Voltar da morte", CC_cacnel_wolvirne: "Cancelar o agarrão",
  Iron_fist_punch_CC: "Controle dos socos", ironfist_uppercut: "Gancho", pucnh_heal_iron_fist: "Cura dos socos", bucky_uppercut_cancel: "Cancelar o soco ascendente",
  bucky_hook: "Fisgada", star_revive: "Reviver", star_lord_combo: "Combo", star_trap: "Raízes do Groot", namor_squids_2: "Polvos",
  iron_man_team_up_gamma: "Team-up com Hulk", thor_team_up_iron_man: "Team-up com Thor", iron_man_gamma_burst: "Explosão gama",
  magik_ult_avoid: "Evitar a ultimate", magik_demon_team_up: "Team-up com Capuz", mk_ghost_dash_team_up: "Team-up com Manto e Adaga",
  mk_team_up: "Team-up", better_MK_combo: "Combo", hela_venom_team_up: "Team-up com Venom", hela_squid_team_up: "Team-up com Namor",
  hela_ult_voiceline: "Fala da ultimate", hela_ult_2_tap: "Ultimate, eliminação em 2 tiros", storm_histcan: "Ataque hitscan", storm_lightining_combo: "Combo de raios",
  puni_turret_combo: "Combo contra a torreta", puni_gun_team_up: "Arma do team-up", DD_overshield__slow: "Escudo extra e lentidão", DD_def: "Deflexão",
  DD_defelct: "Deflexão por trás", spidey_ult_cancel: "Cancelar a ultimate", spidey_SS_combo: "Combo simple swing", spidey_275: "Combo de 275",
  cap_shield_throw: "Arremesso do escudo", cap_shield_block: "Bloqueio do escudo", groot_bubbble_1: "Bolha, parte 1", groot_bubbble_2: "Bolha, parte 2",
  groot_wall: "Muralha", venom_cancel: "Cancelar o balanço", Mag_pull_glictj: "Falha do puxão", mag_float_2: "Flutuar", mag_ult_2: "Ultimate, exemplo 2",
  Thor_1: "Exemplo 1", Thor_2: "Exemplo 2", peni_2: "Exemplo", peni_mines_break: "Quebrar minas", peni_mines_pull_cancel: "Minas cancelam o puxão",
  hulk_team_up_wolv: "Team-up com Wolverine", hulk_team_up_caap: "Team-up com Capitão América", Hulk_CC_immune_state_monster_form_stun: "Congelar na ultimate",
  hulk_bubble_1: "Bolha, exemplo 2", thing_base_overshield: "Escudo extra", thing_stuff: "Visão geral", thing_cancel_team_up: "Cancelar o team-up",
  emma_matnis: "Team-up com Mantis", emma_crystal: "Alcance da lança", angela: "Exemplo", angela_star_lord: "Team-up com Senhor das Estrelas",
  angela_ult_jump: "Pular na ultimate", angela_shield_block: "Bloqueio do escudo", rogue_cc3_4: "Outros controles", rogue_block: "Bloqueio",
  hood_shield_self_shield: "Bolha própria", hood_enchacned_tp: "Teleporte aprimorado", hood_mk_team_upp: "Team-up com Cavaleiro da Lua", hood_ult_kill: "Eliminar na ultimate",
  strange_cape: "Cor da capa", stranges_hield: "Escudo", BC_invs: "Invisibilidade", black_cat_ground: "Aterrar", BC_wall_hacks: "Ver através das paredes",
  BC_CC_immunity: "Imunidade a controle", namor_gamma: "Polvo gama", Namor_Ice_Squids: "Polvos de gelo", Wanda_multi_mark: "Várias marcas",
  wanda_fade_bypass: "Atravessar a projeção", wanda_fade: "Projeção mística", Wanda_CC_Immunity: "Imunidade a controle", gambit_jubilee: "Team-up com Jubileu",
  gambit_FF: "Exemplo", gambit_baiting_method_combo: "Como gastar os recursos", gambit_bubble: "Bolha do Magneto",
  ultron_self_heal_stuff_1: "Cura própria, exemplo 1", ultron_iron_man_team_u: "Team-up com Homem de Ferro", ultron_peni: "Team-up com Peni",
  Gorr_Fade: "Avanço imune", Gorr_CC__slow: "Controle e lentidão", Gorr_Pull__slow: "Puxão e lentidão", phoenix_stun_team_up: "Atordoamento do team-up", phoenix_vs_overshild: "Contra escudo extra",
  hawkeye_CC_ult: "Controle e ultimate", hawkeye_enchanced: "Team-up aprimorado", Jubilee_Self_heal_new: "Cura própria", vampire_jubilee: "Roubo de vida",
  jubilee_blade: "Team-up com Blade", Jubilee_enchanced_hood: "Team-up aprimorado com Capuz", widow_kick_cancerl: "Cancelar o chute", widow_kick_ult: "Chute e ultimate",
  widow_right_click_slow: "Lentidão do canhão", sg_iron_man_team_up: "Team-up com Homem de Ferro", sg_spidey_team_up: "Team-up com Homem-Aranha",
  SG_right_click: "Botão direito", SG_E: "Habilidade E", SG_combo_2: "Combo", cnd: "Exemplo", cnd_enchanced_hood: "Team-up aprimorado com Capuz",
  cnd_pospcile: "Team-up com Luna", cnd_blind_thingy: "Cegueira", cnd_fade_yoy: "Yoyo e sumiço", cnd_ult_cancel: "Cancelar a ultimate",
  invs_shield: "Escudo", invs_push: "Empurrão", invs_fire_shield: "Escudo com o Tocha", invs_fanta_team_up: "Team-up com Senhor Fantástico",
  invs_shift_slow: "Lentidão do escudo", invs_ult: "Ultimate", invs_combo: "Combo", Invs_double_jump: "Pulo duplo", rocket_team_up: "Team-up",
  rocket_healing_team_up: "Team-up de cura", rocket_SG_team_up: "Team-up com Garota-Esquilo", rocket_res: "Sinalizador de reviver",
  rocket_ult_dmg: "Dano na ultimate", Rocket_new_combo: "Combo", NC_tp_to_teammate: "Teleporte até aliado", NC_tp_teammate: "Teleporte do aliado",
  NC_tp_me: "Teleporte de aliados até ele", NC_tp_E: "Teleporte, habilidade E", NC_CC_E: "Controle, habilidade E", NC_Magik_team_up: "Team-up com Magia",
  NC_tp_ult_cancel: "Cancelar a ultimate", Night_crawler_combo: "Combo", devil_dino_overshield: "Escudo extra", Rogue_damage_reduction: "Redução de dano",
  opener: "Opener", downslam_drive_by: "Downslam drive by", fake_yoyo: "Yoyo falso", fake_sokkombo: "Sokkombo falso",
  thing_stunned_combo: "Contra o Coisa congelado", tank_combo: "Contra tanque", Luna_yoyo_dodge: "Yoyo com esquiva na Luna", mantis_sokkombo: "Sokkombo na Mantis",
  bnb_cluster_cluster: "Versão só teias", bnb_downslam: "Versão pancada", ladder: "The Ladder", yoyo: "Yoyo", 275: "Combo de 275",
  example: "Exemplo", example_2: "Exemplo 2", symbiote_team_up_sokkombo: "No Sokkombo", ladder_combo: "The Ladder", sokkombo_team_up_no_pull: "Sokkombo sem puxão",
  symbiote_combo_ender: "Para terminar o combo", Starnge_flight_vs_symbiote: "Contra o voo do Doutor Estranho", spidey_team_up: "Team-up do Homem-Aranha",
  iron_man_ult: "Contra a ultimate do Homem de Ferro", namor_ult: "Contra a ultimate do Namor", ghost_hop_meh_ver: "Pulo fantasma",
  symbiote_unenchanced: "Versão normal", symbiote_enchanced: "Versão aprimorada", symbiote_slow: "Lentidão", peni_team_up_combo: "Combo",
  cluster_recharge_peni: "Recarregar as teias", peni_team_up_overshield: "Escudo extra", CC_counter: "Responder ao controle",
};
for (const n of [1, 2, 3]) {
  LEGENDAS[`symbiote_animation_cancels_${n}`] = `Cancelamento ${n}`;
  LEGENDAS[`peni_team_up_animation_cancels_${n}`] = `Cancelamento ${n}`;
}

// Legenda no idioma escolhido
function rotulo(canal, nome) {
  const r = rotuloPt(canal, nome);
  const traducao = TRADUCOES[IDIOMA]?.legendas[r.texto];
  return traducao ? { ...r, texto: traducao } : r;
}

function rotuloPt(canal, nome) {
  if (canal === "rollouts") {
    if (nome === "tokyo_def_prt_v2") nome = "tokyo_def_prt_2_v2"; // o número do trecho faltou no original
    const trecho = Number(nome.match(/(?:prt|part|atk|def)_?(\d)/i)?.[1] || 0);
    const versao = Number(nome.match(/(?:ver_?|v)(\d)/i)?.[1] || 0);
    const texto = trecho ? `${T.trecho} ${trecho}${versao ? `, ${T.versao} ${versao}` : ""}` : "";
    return { texto, ordem: (trecho || 9) * 10 + versao };
  }
  const base = nome.replace(/(_-_Copy)+$/i, "").replace(/_+$/, "");
  if (/^Marvel_Rivals_\d/.test(base)) return { texto: "" };
  if (LEGENDAS[base]) return { texto: LEGENDAS[base] };
  let resto = base.toLowerCase();
  for (const [de, para] of Object.entries(FRASES)) resto = resto.replace(de, para.replace(/ /g, "~"));
  let partes = resto.split("_").filter(Boolean);
  // O começo do nome costuma ser o personagem, que já é o título da ficha.
  while (partes.length > 1 && !PALAVRAS[partes[0]] && !partes[0].includes("~") && !partes[0].includes("-")) partes.shift();
  if (partes.length > 1 && ["venom", "adam", "peni", "gambit", "hood", "mk", "dp"].includes(partes[0])) partes.shift();
  const texto = partes.map((p) => PALAVRAS[p] || p).join(" ").replace(/~/g, " ");
  return { texto: texto.charAt(0).toUpperCase() + texto.slice(1) };
}
