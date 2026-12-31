import { leer, cargar } from "./preguntas.js";
import { art } from "./interfaz.js";
import { shuffle, elegir } from "./examen.js";
import { historyList, guardar } from "./historial.js";
let catalog = [],
  names = [],
  data = [],
  revision = 0;
const app = document.querySelector("main"),
  selectNodes = (s) => [...document.querySelectorAll(s)],
  esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
let subject,
  queue,
  errors,
  pos,
  active = false;
function leave(fn) {
  if (!active || confirm("¿Salir del test? Se perderá el progreso actual.")) {
    active = false;
    fn();
  }
}
function show(html) {
  revision++;
  app.innerHTML = html;
  scrollTo(0, 0);
}
function home() {
  show(
    `<small>Ingeniería informática</small><h1>Elige tu asignatura</h1><p>Selecciona una asignatura para configurar tu test.</p><div class=grid>${names.map((n, i) => `<button class="box card" style="--bg:${i === 2 ? "#ffead6" : i ? "#d6f5ef" : "#e4e4ff"};--ink:${i === 2 ? "#993f12" : i ? "#006c62" : "#3836ba"}" onclick="config(${i})">${art(i)}<span class=pad><strong class=title>${n}</strong><span class=meta>${catalog[i].unidades} unidades　·　${catalog[i].total} preguntas</span><span class="line go">Configurar test <span class=arrow>→</span></span></button>`).join("")}</div><footer>${catalog.reduce((sum, c) => sum + c.total, 0)} preguntas con soluciones comentadas</footer>`,
  );
}
function panel(html) {
  show(
    '<div class=panel><button onclick="leave(home)">← Asignaturas</button><div class=box>' +
      html +
      "</div></div>",
  );
}
async function config(i) {
  if (!data[i]) {
    panel("<p>Cargando preguntas…</p>");
    const request = revision;
    try {
      data[i] = await cargar(catalog[i].archivo);
    } catch {
      if (request === revision)
        panel(
          '<p>No se han podido cargar las preguntas. Comprueba tu conexión.</p><button onclick="config(' +
            i +
            ')">Reintentar</button>',
        );
      return;
    }
    if (request !== revision) return;
  }
  subject = i;
  let units = new Map(data[i].map((q) => q.slice(0, 2)));
  panel(
    `<small>Configurar test</small><h2>${names[i]}</h2><hr><label><input id=every type=checkbox checked onchange="selectNodes('.unit').forEach(x=>x.checked=this.checked);sync()"><b>Todas las unidades</b></label>${[...units].map(([u, n]) => `<label><input class=unit type=checkbox checked value="${u}" onchange="sync()">UD${u} · ${esc(n)}</label>`).join("")}<hr><form onsubmit="event.preventDefault();start(pool().slice(0,+amount.value))"><div class=line><b>Número de preguntas</b><input aria-label="Número de preguntas" type=number min=1 value=10 id=amount required></div><p id=limit></p><button class=primary id=begin>Empezar test →</button></form>`,
  );
  sync();
}
function pool() {
  let units = selectNodes(".unit:checked").map((x) => x.value);
  return elegir(data[subject], units);
}
function sync() {
  let n = pool().length;
  every.checked = !selectNodes(".unit:not(:checked)").length;
  every.indeterminate = n > 0 && !every.checked;
  amount.max = n;
  if (n && amount.value > n) amount.value = n;
  begin.disabled = !n;
  limit.textContent = n
    ? "Hasta " + n + " preguntas sin repetir enunciados."
    : "Selecciona al menos una unidad.";
}
function start(q) {
  queue = q;
  pos = 0;
  errors = [];
  active = true;
  question();
}
function question() {
  let [u, n, t, a] = queue[pos];
  panel(
    `<div class=line><small>Unidad ${u}</small><b>Pregunta ${pos + 1} de ${queue.length}</b></div><progress max="${queue.length}" value="${pos + 1}"></progress><h2>${esc(t)}</h2><br>${a.map((v, j) => `<button class=answer onclick="answer(${j})"><b>${"ABCD"[j]}</b><span>${esc(v)}</span></button>`).join("")}<div id=result aria-live=polite></div>`,
  );
}
function answer(j) {
  let [, , , a, k, e] = queue[pos],
    ok = j === k;
  if (!ok) errors.push(queue[pos]);
  selectNodes(".answer").forEach((b, i) => {
    b.disabled = true;
    if (i === k) b.classList.add("ok");
    else if (i === j) b.classList.add("bad");
  });
  result.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}"><strong>${ok ? "✓ ¡Correcto!" : "Incorrecto. La respuesta correcta es la " + "ABCD"[k] + "."}</strong>${esc(e)}</div><button class=primary onclick="advance()">${pos + 1 === queue.length ? "Ver resultados" : "Siguiente pregunta"} →</button>`;
  result.scrollIntoView({ block: "nearest" });
}
function finish() {
  active = false;
  let n = queue.length,
    c = n - errors.length,
    score = ((10 * c) / n).toLocaleString("es", { maximumFractionDigits: 2 });
  guardar([subject, new Date().toLocaleString("es"), c, n, score]);
  panel(
    `<small>Resultados · ${names[subject]}</small><h1>${score} / 10</h1><p>${c} aciertos · ${n - c} errores · ${Math.round((c / n) * 100)} % de aciertos</p><div class=line>${errors.length ? '<button class=primary onclick="retry()">Repetir falladas</button>' : ""}<button onclick="newTest()">Nuevo test →</button></div>${errors.map((q) => `<hr><b>${esc(q[2])}</b><p>✓ ${esc(q[3][q[4]])}</p>${esc(q[5])}`).join("")}`,
  );
}
function historyView() {
  panel(
    "<h2>Historial</h2><p>Resultados guardados en este navegador.</p>" +
      (historyList
        .map(
          ([i, d, c, n, s]) =>
            `<hr><b>${names[i]}</b><div class=line>${d} · ${c} de ${n} aciertos <strong>${s} / 10</strong></div>`,
        )
        .join("") || "Todavía no has terminado ningún test."),
  );
}

Object.assign(window, {
  advance: () => (++pos === queue.length ? finish() : question()),
  retry: () => start(shuffle(errors)),
  newTest: () => config(subject),
  leave,
  home,
  historyView,
  config,
  sync,
  selectNodes,
  start,
  pool,
  answer,
  finish,
  question,
  shuffle,
});
async function init() {
  try {
    catalog = await leer("asignaturas.json");
    names = catalog.map((c) => c.nombre);
    home();
  } catch {
    show(
      '<p>No se ha podido cargar el catálogo.</p><button onclick="location.reload()">Reintentar</button>',
    );
  }
}
init();
