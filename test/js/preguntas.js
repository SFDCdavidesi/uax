export async function leer(archivo) {
  const res = await fetch(new URL("../datos/" + archivo, import.meta.url));
  if (!res.ok) throw Error(res.status);
  return res.json();
}
export async function cargar(archivo) {
  return (await leer(archivo)).map(
    ({ unidad, tema, pregunta, respuestas, correcta, explicacion }) => [
      String(unidad),
      tema,
      pregunta,
      respuestas,
      correcta,
      explicacion,
    ],
  );
}
