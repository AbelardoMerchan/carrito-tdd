// redondeo a 2 decimales porque en JS 0.1 + 0.2 da 0.30000000000000004
// y la prueba CP-08 me fallo por eso
export function redondear(valor) {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}
