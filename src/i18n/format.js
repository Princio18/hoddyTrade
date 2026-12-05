// Price formatting is identical in both languages: "24 500 CFA"
// with a plain space as the thousands separator (never a narrow no-break space).
export const formatNumber = (value) =>
  value.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ')

export const formatPrice = (value) => `${formatNumber(value)} CFA`
