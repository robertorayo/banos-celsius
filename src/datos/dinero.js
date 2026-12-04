// Formatea céntimos con aritmética entera: el dinero nunca pasa por un número decimal.
export function formatearEuros(centimos) {
  if (!Number.isInteger(centimos)) throw new TypeError('El importe debe ir en céntimos enteros');
  const signo = centimos < 0 ? '-' : '';
  const absoluto = Math.abs(centimos);
  const euros = Math.trunc(absoluto / 100).toLocaleString('es-ES');
  const resto = absoluto % 100;
  return resto === 0 ? `${signo}${euros} €` : `${signo}${euros},${String(resto).padStart(2, '0')} €`;
}
