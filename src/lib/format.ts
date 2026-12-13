const crc = new Intl.NumberFormat("es-CR", { maximumFractionDigits: 0 });

/** Formatea un precio en colones: 1700 → "₡1 700". */
export const formatCRC = (value: number) => `₡${crc.format(value)}`;
