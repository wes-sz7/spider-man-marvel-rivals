// Escolhe o idioma (?lang=en no endereço, a última escolha ou o idioma do navegador) e aplica a tradução sobre o conteúdo em português.
const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function escolherIdioma() {
  let salvo = null;
  const pedido = new URLSearchParams(location.search).get("lang");
  try {
    if (TEXTOS[pedido]) localStorage.setItem("idioma", pedido);
    salvo = localStorage.getItem("idioma");
  } catch {}
  return [pedido, salvo, navigator.language.slice(0, 2)].find((i) => TEXTOS[i]) || "en";
}

function traduzir(idioma) {
  // endereços e ícones saem do português, para os links valerem em qualquer idioma
  PERSONAGENS.forEach((p) => { p.id = slug(p.n); });
  GLOSSARIO.forEach((g) => { g[3] = ["Balanço", "Zip"].includes(g[0]) ? "balanco" : Object.values(GOLPES).find((o) => o[0] === g[0])?.[2]; });
  const t = TRADUCOES[idioma];
  if (!t) return;
  for (const g in GOLPES) GOLPES[g].splice(0, 2, ...t.golpes[g]);
  GLOSSARIO.forEach((g, i) => { [g[1], g[2]] = [t.glossario[i][1], t.glossario[i][2]]; g[0] = t.glossario[i][0]; });
  CONFIG.forEach((c, i) => c.splice(0, 3, ...t.config[i]));
  TREINO.forEach((c, i) => c.splice(0, 2, ...t.treino[i]));
  FUNDAMENTOS.forEach((f, i) => { [f.titulo, f.blocos] = t.fundamentos[i]; });
  TECNICAS.forEach((g, i) => {
    g.grupo = t.grupos[i];
    g.itens.forEach((x) => { [x.nome, x.texto] = t.tecnicas[x.id]; if (idioma === "en") x.en = ""; });
  });
  COMBOS.forEach((c) => Object.assign(c, t.combos[c.id]));
  COMBOS.forEach((c) => { if (c.dano2) [c.dano1, c.dano2] = c.dano.match(/\d+/g); });
  MAPAS.forEach((m) => m.r.forEach((r) => { r[0] = t.mapas[r[0]] || r[0]; if (r[2]) r[2] = t.mapas[r[2]]; }));
  PERSONAGENS.forEach((p) => { [p.n, p.alt, p.t, p.isca, p.cura, p.esc, p.cc, p.fuga, p.tu, p.ult, p.ef, p.obs] = t.personagens[p.id]; });
}

if (typeof document !== "undefined") {
  var IDIOMA = escolherIdioma();
  var T = TEXTOS[IDIOMA];
  traduzir(IDIOMA);
  document.documentElement.lang = IDIOMA === "pt" ? "pt-BR" : IDIOMA;
  document.querySelectorAll("[data-t]").forEach((e) => { e.innerHTML = T[e.dataset.t]; });
  for (const atributo of ["title", "placeholder", "aria-label"])
    document.querySelectorAll(`[data-t-${atributo}]`).forEach((e) => e.setAttribute(atributo, T[e.getAttribute(`data-t-${atributo}`)]));
}
