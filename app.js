const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const principal = $("#principal");
// Endereço dos vídeos quando o guia está publicado na internet. Aberto do computador, usa a pasta videos/.
const VIDEOS_NA_INTERNET = "https://videos-guia-homem-aranha.pages.dev/";
const REMOTO = location.protocol !== "file:" && VIDEOS_NA_INTERNET !== "";
const PASTA_VIDEOS = REMOTO ? VIDEOS_NA_INTERNET : "videos/";

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const rico = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const limpo = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- Vídeos ---------- */

function videosDe(canal, mensagens, contexto) {
  const lista = [].concat(mensagens).flatMap((m) => VIDEOS[`${canal}|${m}`] || [])
    .map(([id, nome]) => ({ id, nome, ...rotulo(canal, nome) }));
  if (canal === "rollouts") lista.sort((a, b) => a.ordem - b.ordem);
  lista.forEach((v, i) => {
    const repetido = lista.filter((o) => o.texto === v.texto).length > 1;
    v.legenda = !v.texto ? (lista.length > 1 ? `${T.video} ${i + 1}` : contexto) : v.texto;
    if (v.texto && repetido) v.legenda += ` (${lista.slice(0, i + 1).filter((o) => o.texto === v.texto).length})`;
    v.contexto = contexto;
  });
  return lista;
}

const grupos = [];
function miniaturas(lista, classe = "") {
  if (!lista.length) return "";
  const g = grupos.push(lista) - 1;
  return `<div class="videos ${classe}">${lista.map((v, i) => `
    <button class="video" type="button" data-id="${v.id}" data-grupo="${g}" data-indice="${i}">
      <img src="capas/${v.id}.jpg" alt="" loading="lazy" width="480" height="270">
      <span>${esc(v.legenda)}</span>
    </button>`).join("")}</div>`;
}

const tocador = $("#tocador");
const video = $("#tocador video");
let atual = { lista: [], indice: 0 };
let velocidade = 1;

function soltarVideo() {
  download?.abort();
  if (video.src.startsWith("blob:")) URL.revokeObjectURL(video.src);
  video.removeAttribute("src");
  video.load();
}

// A hospedagem dos vídeos não entrega pedaços do arquivo, e sem isso não dá para voltar nem avançar.
// Por isso, na internet, o vídeo é baixado inteiro antes de tocar.
let download;
async function baixarVideo(v) {
  soltarVideo();
  const { signal } = download = new AbortController();
  const contexto = $("#tocador .contexto");
  const antes = contexto.textContent;
  video.poster = `capas/${v.id}.jpg`;
  contexto.textContent = T.carregando;
  try {
    const resposta = await fetch(`${PASTA_VIDEOS}${v.id}.mp4`, { signal });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const total = Number(resposta.headers.get("content-length"));
    const partes = [];
    let recebido = 0;
    for (const leitor = resposta.body.getReader(); ;) {
      const { done, value } = await leitor.read();
      if (done) break;
      partes.push(value);
      recebido += value.length;
      if (total) contexto.textContent = `${T.carregando} ${Math.round(recebido / total * 100)}%`;
    }
    if (signal.aborted) return;
    video.src = URL.createObjectURL(new Blob(partes, { type: "video/mp4" }));
    contexto.textContent = antes;
    video.play().catch(() => {});
  } catch {
    if (!signal.aborted) contexto.textContent = T.falhaVideo;
  }
}

function tocar(lista, indice) {
  atual = { lista, indice };
  const v = lista[indice];
  $("#tocador h2").textContent = v.legenda;
  $("#tocador .contexto").textContent = v.contexto === v.legenda ? "" : v.contexto;
  $("#tocador .ficha-combo").innerHTML = v.combo ? dadosCombo(v.combo) : "";
  $("#tocador .golpes").innerHTML = v.seq ? sequencia(v.seq) : "";
  $("#tocador .posicao").textContent = lista.length > 1 ? `${indice + 1} ${T.de} ${lista.length}` : "";
  $("#anterior").parentElement.hidden = lista.length < 2;
  $("#anterior").disabled = indice === 0;
  $("#proximo").disabled = indice === lista.length - 1;
  if (REMOTO) baixarVideo(v);
  else video.src = `${PASTA_VIDEOS}${v.id}.mp4`;
  video.playbackRate = video.defaultPlaybackRate = velocidade;
  if (tocador.hidden) mostrarPainel(true);
  $(".moldura").scrollTop = 0;
  marcarTocando();
  if (!REMOTO) video.play().catch(() => {});
}

// Mexer no painel muda a largura do texto: segura no lugar o que estava sendo lido.
// Prefere o título do combo ou técnica do vídeo aberto; se não estiver na tela, o primeiro texto visível.
function primeiroVisivel() {
  const naTela = (e) => { const { top } = e.getBoundingClientRect(); return top >= 0 && top < innerHeight; };
  const titulo = $("h2, h3", $(".video[aria-current]")?.closest("article:not(.ficha)") || document.createElement("i"));
  if (titulo && naTela(titulo)) return titulo;
  return [...principal.querySelectorAll("h1, h2, h3, p, li, dt, .video")].find(naTela);
}
function semPular(referencia, acao) {
  const antes = referencia?.getBoundingClientRect().top;
  acao();
  if (referencia) window.scrollBy(0, referencia.getBoundingClientRect().top - antes);
}

function mostrarPainel(aberto, referencia = primeiroVisivel()) {
  semPular(referencia, () => {
    tocador.hidden = !aberto;
    document.body.classList.toggle("com-video", aberto);
  });
}

/* Largura do painel: arrastar a borda, setas do teclado ou dois cliques para voltar ao padrão */
const alca = $("#alca");
const LARGURA = "--largura-video";
const definirLargura = (px, referencia = primeiroVisivel()) =>
  semPular(referencia, () => document.body.style.setProperty(LARGURA, `${px}px`));
function guardarLargura() {
  try { localStorage.setItem("largura-video", tocador.offsetWidth); } catch {}
}
try {
  const guardada = Number(localStorage.getItem("largura-video"));
  if (guardada) document.body.style.setProperty(LARGURA, `${guardada}px`);
} catch {}

alca.addEventListener("pointerdown", (e) => {
  if (e.button) return;
  e.preventDefault();
  alca.setPointerCapture(e.pointerId);
  const referencia = primeiroVisivel();
  const inicio = e.clientX + tocador.offsetWidth;
  const mover = (m) => definirLargura(inicio - m.clientX, referencia);
  alca.classList.add("arrastando");
  alca.addEventListener("pointermove", mover);
  alca.addEventListener("lostpointercapture", () => {
    alca.removeEventListener("pointermove", mover);
    alca.classList.remove("arrastando");
    guardarLargura();
  }, { once: true });
});
alca.addEventListener("dblclick", () => {
  semPular(primeiroVisivel(), () => document.body.style.removeProperty(LARGURA));
  try { localStorage.removeItem("largura-video"); } catch {}
});
alca.addEventListener("keydown", (e) => {
  const passo = { ArrowLeft: 32, ArrowRight: -32 }[e.key];
  if (!passo) return;
  e.preventDefault();
  e.stopPropagation(); // fora da alça, as setas trocam de vídeo
  definirLargura(tocador.offsetWidth + passo);
  guardarLargura();
});

function marcarTocando() {
  const id = tocador.hidden ? null : atual.lista[atual.indice].id;
  document.querySelectorAll(".video").forEach((b) => b.toggleAttribute("aria-current", b.dataset.id === id));
}

function fechar() {
  const comFoco = tocador.contains(document.activeElement);
  mostrarPainel(false);
  video.pause();
  soltarVideo();
  if (comFoco) ($(".video[aria-current]") || principal).focus({ preventScroll: true });
  marcarTocando();
}

function mudarVelocidade(valor) {
  velocidade = valor;
  video.playbackRate = video.defaultPlaybackRate = valor;
  document.querySelectorAll("[data-velocidade]").forEach((b) =>
    b.setAttribute("aria-pressed", String(Number(b.dataset.velocidade) === valor)));
}

function quadro(passo) {
  video.pause();
  video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + passo / 30));
}

function trocar(passo) {
  const novo = atual.indice + passo;
  if (novo >= 0 && novo < atual.lista.length) tocar(atual.lista, novo);
}

tocador.addEventListener("click", (e) => {
  const botao = e.target.closest("button");
  if (!botao) return;
  if (botao.dataset.velocidade) mudarVelocidade(Number(botao.dataset.velocidade));
  if (botao.dataset.quadro) quadro(Number(botao.dataset.quadro));
  if (botao.id === "anterior") trocar(-1);
  if (botao.id === "proximo") trocar(1);
  if (botao.id === "fechar") fechar();
});
document.addEventListener("keydown", (e) => {
  const acoes = { ",": () => quadro(-1), ".": () => quadro(1), ArrowLeft: () => trocar(-1), ArrowRight: () => trocar(1), Escape: fechar };
  if (tocador.hidden || !acoes[e.key] || e.target.matches("input") || e.altKey || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  acoes[e.key]();
});

/* ---------- Peças ---------- */

const icone = (nome) => nome ? `<img class="icone" src="icones/${nome}.png" alt="">` : "";
const sequencia = (golpes) => `<ol class="sequencia">${golpes.map((g) => {
  const [nome, termo, desenho] = GOLPES[g];
  return `<li>${icone(desenho)}<span><b>${esc(nome)}</b><i>${esc(termo)}</i></span></li>`;
}).join("")}</ol>`;

const nivel = (dif) => `<span class="nivel"><span class="pontos" aria-hidden="true">${[1, 2, 3].map((n) =>
  `<s class="${n <= dif ? "cheio" : ""}"></s>`).join("")}</span>${T.dificuldades[dif]}</span>`;

const dadosCombo = (c) => `${c.semdif ? "" : nivel(c.dif)}<span class="dano">${T.dano} <b>${esc(c.dano)}</b></span>`;

const cabecalho = (titulo, texto) => `<header class="topo"><h1>${titulo}</h1><p>${texto}</p></header>`;

const filtros = (nome, opcoes, escolhido) => `<div class="filtros" role="group" aria-label="${nome}">${opcoes.map(([v, t]) =>
  `<button type="button" data-filtro="${v}" aria-pressed="${v === escolhido}">${t}</button>`).join("")}</div>`;

/* ---------- Telas ---------- */

const miudo = (t) => (t ? ` <small>${esc(t)}</small>` : "");

function telaInicio() {
  return `
  <a class="tira" href="#combo-gkr" aria-label="${T.verGkr}">${[1, 2, 3].map((n) => `<span><img src="icones/capa-${n}.jpg" alt=""></span>`).join("")}</a>
  <header class="abertura">
    <h1>${T.titulo}</h1>
    <p>${T.abertura(Object.values(VIDEOS).flat().length)}</p>
  </header>
  <section>
    <h2>${T.porOnde}</h2>
    <p class="nota">${T.notaOrdem}</p>
    <ol class="trilha">${TREINO.map(([t, d, link]) => `<li><a href="${link}">${esc(t)}</a><p>${esc(d)}</p></li>`).join("")}</ol>
  </section>
  <section id="config">
    <h2>${T.configure}</h2>
    <p>${T.configureTexto}</p>
    <dl class="tabela">${CONFIG.map(([n, v, en]) => `<div><dt>${esc(n)}${miudo(en)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
  </section>
  <section id="glossario">
    <h2>${T.glossario}</h2>
    <p>${T.glossarioTexto}</p>
    <dl class="tabela">${GLOSSARIO.map(([n, en, d, desenho]) => `<div><dt>${icone(desenho)}${esc(n)}${miudo(en)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>
  </section>
  <footer class="creditos">
    <h2>${T.creditos}</h2>
    ${T.creditosTexto.map((p) => `<p>${p}</p>`).join("")}
  </footer>`;
}

const telaFundamentos = () => cabecalho(T.fundamentos, T.fundamentosTexto) +
  FUNDAMENTOS.map((parte) => `<section id="${parte.id}" class="fundamento"><h2>${esc(parte.titulo)}</h2><div>${parte.blocos.map(([t, itens]) =>
    `<h3>${esc(t)}</h3><ul>${itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("")}</div></section>`).join("");

const telaTecnicas = () => cabecalho(T.tecnicas, T.tecnicasTexto) +
  TECNICAS.map((g) => `<section><h2>${esc(g.grupo)}</h2>${g.itens.map((t) => {
    const lista = videosDe("techs", t.msg, t.nome);
    return `<article class="tecnica" id="tec-${t.id}"><div><h3>${esc(t.nome)}${miudo(t.en)}</h3>${t.texto.map((p) => `<p>${rico(p)}</p>`).join("")}</div>${miniaturas(lista, lista.length === 1 ? "um" : "")}</article>`;
  }).join("")}</section>`).join("");

let filtroCombo = "0";
function telaCombos() {
  const lista = COMBOS.filter((c) => filtroCombo === "0" || String(c.dif) === filtroCombo);
  return cabecalho(T.combos, T.combosTexto) +
    filtros(T.dificuldade, [["0", T.todos], ...Object.entries(T.dificuldades)], filtroCombo) +
    lista.map((c) => {
      const videos = videosDe("combos", c.msg, c.nome);
      // o BNB tem duas versões, cada uma com seu vídeo, sequência e dano
      videos.forEach((v) => {
        const segunda = c.seq2 && v.nome === c.video2;
        v.seq = segunda ? c.seq2 : c.seq;
        v.combo = c.seq2 ? { ...c, dano: segunda ? c.dano2 : c.dano1 } : c;
      });
      return `<article class="combo" id="combo-${c.id}">
      <div class="combo-texto">
        <h2>${esc(c.nome)}${miudo(c.en)}</h2>
        <p class="ficha-combo">${dadosCombo(c)}</p>
        ${c.seq ? (c.rot ? `<h3>${esc(c.rot)}</h3>` : "") + sequencia(c.seq) : ""}
        ${c.seq2 ? `<h3>${esc(c.rot2)}</h3>${sequencia(c.seq2)}` : ""}
        <p>${esc(c.uso)}</p>
        ${c.credito ? `<p class="nota">${T.criadoPor} ${esc(c.credito)}.</p>` : ""}
      </div>${miniaturas(videos, videos.length === 1 ? "um" : "")}</article>`;
    }).join("");
}

let filtroFuncao = "";
let buscaPersonagem = "";
const ordenados = [...PERSONAGENS].sort((a, b) => a.n.localeCompare(b.n, IDIOMA));
const acharPersonagem = (id) => ordenados.find((p) => p.id === id);

function listaPersonagens(escolhido) {
  const termo = limpo(buscaPersonagem);
  const lista = ordenados.filter((p) => (!filtroFuncao || p.f === filtroFuncao) && limpo(`${p.n} ${p.alt || ""}`).includes(termo));
  return lista.length
    ? lista.map((p) => `<li><a href="#p-${p.id}"${p === escolhido ? ' aria-current="true"' : ""}>${esc(p.n)}</a></li>`).join("")
    : `<li class="vazio">${T.ninguem}${termo.startsWith("dra") ? ` ${T.semDracula}` : ""}</li>`;
}

function fichaPersonagem(p) {
  const linha = (t, d) => `<div><dt>${t}</dt><dd>${esc(d)}</dd></div>`;
  const combos = p.combo.map((id) => COMBOS.find((c) => c.id === id));
  return `<article class="ficha">
    <header><h1>${esc(p.n)}</h1>${p.alt ? `<p class="alt">${esc(p.alt)}</p>` : ""}
      <p class="resumo"><span>${T.funcoes[p.f]}</span><span>${esc(p.t)}</span><span><b>${p.hp}</b> ${T.vida}</span></p></header>
    <section class="vencer"><h2>${T.vencer}</h2>
      <h3>${T.melhores}</h3>
      ${combos.length ? `<p class="atalhos">${combos.map((c) => `<a href="#combo-${c.id}">${esc(c.nome)}</a>`).join("")}</p>` : `<p>${T.nenhumCombo}</p>`}
      <h3>${T.forcar}</h3><p>${esc(p.isca)}</p>
      ${p.obs ? `<h3>${T.atento}</h3><p>${esc(p.obs)}</p>` : ""}</section>
    <section><h2>${T.parar}</h2><dl class="tabela">
      ${linha(T.cc, p.cc)}${linha(T.fuga, p.fuga)}${linha(T.cura, p.cura)}${linha(T.esc, p.esc)}${linha(T.ult, p.ult)}${linha(T.ef, p.ef)}
    </dl></section>
    <section><h2>${T.teamups}</h2><dl class="tabela">${p.tu.map(([n, d]) => linha(esc(n), d)).join("")}</dl></section>
    <section><h2>${T.videos}</h2>${miniaturas(videosDe("against", p.msg, p.n))}</section>
  </article>`;
}

function telaPersonagens(id) {
  const p = acharPersonagem(id);
  return `<div class="dividido${p ? " aberto" : ""}">
    <aside class="lista">
      <label for="busca-p">${T.buscarPersonagem}</label>
      <input id="busca-p" type="search" value="${esc(buscaPersonagem)}" placeholder="${T.exemploPersonagem}" autocomplete="off">
      ${filtros(T.funcao, [["", T.todos], ...["V", "D", "E"].map((f) => [f, T.funcoes[f]])], filtroFuncao)}
      <ul id="lista-p">${listaPersonagens(p)}</ul>
    </aside>
    <div class="detalhe">${p ? `<a class="voltar" href="#personagens">${T.todosPersonagens}</a>${fichaPersonagem(p)}` :
      cabecalho(T.personagens, T.personagensTexto) + `<p>${T.fichas}</p>`}</div>
  </div>`;
}

function telaMapas(id) {
  const m = MAPAS.find((x) => slug(x.n) === id);
  const escolha = `<nav class="mapas" aria-label="${T.mapas}">${MAPAS.map((x) =>
    `<a href="#m-${slug(x.n)}"${x === m ? ' aria-current="true"' : ""}>${esc(x.n)}</a>`).join("")}</nav>`;
  if (!m) return cabecalho(T.mapas, T.mapasTexto) + escolha +
    `<section class="dicas"><h2>${T.antesRotas}</h2><ul>${T.dicasRotas.map((d) => `<li>${d}</li>`).join("")}</ul></section>`;
  return cabecalho(esc(m.n), T.mapaTexto) + escolha +
    m.r.map(([rota, msg, dica]) => `<section><h2>${esc(rota)}</h2>${dica ? `<p>${esc(dica)}</p>` : ""}${miniaturas(videosDe("rollouts", msg, `${m.n}, ${rota}`))}</section>`).join("");
}

/* ---------- Navegação ---------- */

const TELAS = { inicio: telaInicio, fundamentos: telaFundamentos, tecnicas: telaTecnicas, combos: telaCombos, personagens: telaPersonagens, mapas: telaMapas };

function destino(hash) {
  const h = decodeURIComponent(hash.slice(1)) || "inicio";
  if (h.startsWith("tec-")) return { tela: "tecnicas", ancora: h };
  if (h.startsWith("combo-")) return { tela: "combos", ancora: h };
  if (h.startsWith("p-")) return { tela: "personagens", id: h.slice(2) };
  if (h.startsWith("m-")) return { tela: "mapas", id: h.slice(2) };
  if (["glossario", "config"].includes(h)) return { tela: "inicio", ancora: h };
  if (FUNDAMENTOS.some((f) => f.id === h)) return { tela: "fundamentos", ancora: h };
  return { tela: TELAS[h] ? h : "inicio" };
}

function mostrar() {
  const { tela, id, ancora } = destino(location.hash);
  if (ancora?.startsWith("combo-")) filtroCombo = "0";
  const rolagem = $("#lista-p")?.scrollTop || 0;
  grupos.length = 0;
  principal.innerHTML = TELAS[tela](id);
  principal.dataset.tela = tela;
  marcarTocando();
  document.querySelectorAll("#menu a").forEach((a) =>
    a.toggleAttribute("aria-current", a.getAttribute("href") === `#${tela}`));
  descerAranha();
  document.title = `${$("h1", principal).textContent} | ${T.guia}`;
  if ($("#lista-p")) $("#lista-p").scrollTop = rolagem;
  const alvo = ancora && document.getElementById(ancora);
  if (alvo) alvo.scrollIntoView(); else window.scrollTo(0, 0);
}

principal.addEventListener("click", (e) => {
  const miniatura = e.target.closest(".video");
  if (miniatura) {
    if (tocador.hidden) mostrarPainel(true, miniatura);
    return tocar(grupos[miniatura.dataset.grupo], Number(miniatura.dataset.indice));
  }
  const filtro = e.target.closest("[data-filtro]");
  if (!filtro) return;
  const valor = filtro.dataset.filtro;
  if (principal.dataset.tela === "combos") {
    filtroCombo = valor;
    grupos.length = 0;
    principal.innerHTML = telaCombos();
    marcarTocando();
    $(`[data-filtro="${valor}"]`, principal).focus();
  } else {
    filtroFuncao = valor;
    document.querySelectorAll(".lista [data-filtro]").forEach((b) => b.setAttribute("aria-pressed", String(b === filtro)));
    $("#lista-p").innerHTML = listaPersonagens(acharPersonagem(destino(location.hash).id));
  }
});
principal.addEventListener("input", (e) => {
  if (e.target.id !== "busca-p") return;
  buscaPersonagem = e.target.value;
  $("#lista-p").innerHTML = listaPersonagens(acharPersonagem(destino(location.hash).id));
});

/* ---------- Busca geral ---------- */

const INDICE = [
  ...PERSONAGENS.map((p) => [p.n, T.tipos[0], `#p-${p.id}`, p.alt || ""]),
  ...COMBOS.map((c) => [c.nome, T.tipos[1], `#combo-${c.id}`, c.en || ""]),
  ...TECNICAS.flatMap((g) => g.itens.map((t) => [t.nome, T.tipos[2], `#tec-${t.id}`, t.en])),
  ...MAPAS.map((m) => [m.n, T.tipos[3], `#m-${slug(m.n)}`, m.r.map((r) => r[0]).join(" ")]),
  ...GLOSSARIO.map(([n, en]) => [n, T.tipos[4], "#glossario", en]),
].map((item) => [...item, limpo(`${item[0]} ${item[3]}`)]);

const busca = $("#busca");
const resultados = $("#resultados");
busca.addEventListener("input", () => {
  const termo = limpo(busca.value.trim());
  const achados = termo ? INDICE.filter((i) => i[4].includes(termo)).slice(0, 8) : [];
  resultados.hidden = !termo;
  resultados.innerHTML = achados.length
    ? achados.map(([n, tipo, link]) => `<li><a href="${link}">${esc(n)}<small>${tipo}</small></a></li>`).join("")
    : `<li class="vazio">${T.nada}</li>`;
});
busca.addEventListener("keydown", (e) => {
  if (e.key === "Enter") $("a", resultados)?.click();
  if (e.key === "Escape") limparBusca();
});
function limparBusca() { busca.value = ""; resultados.hidden = true; }
resultados.addEventListener("click", (e) => { if (e.target.closest("a")) limparBusca(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !e.target.matches("input")) { e.preventDefault(); busca.focus(); }
});

// A aranha do menu desce pelo fio até a seção aberta
function descerAranha() {
  const item = $("#menu a[aria-current]");
  if (item) $(".descida").style.setProperty("--queda", `${item.offsetTop + item.offsetHeight / 2 + 18}px`);
}
addEventListener("resize", descerAranha);
document.fonts.ready.then(descerAranha);

// Trocar de idioma recarrega a página no mesmo lugar
document.querySelectorAll(".idiomas a").forEach((a) => {
  a.toggleAttribute("aria-current", a.search === `?lang=${IDIOMA}`);
  a.addEventListener("click", () => { a.hash = location.hash; });
});

window.addEventListener("hashchange", mostrar);
mostrar();
