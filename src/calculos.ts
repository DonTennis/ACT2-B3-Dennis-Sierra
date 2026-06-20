/**
  Calcula el subtotal sumando todos los precios.
  @param precios: Lista de precios de los productos.
  @returns: Subtotal de la compra.
 */
export function subtotal(precios: number[]): number {
    return precios.reduce((total, precio) => total + precio, 0);
}

/**
  Calcula el IVA usando el subtotal y la tasa ingresada.
  @param sub: Subtotal de la compra.
  @param tasa: Porcentaje de IVA en decimal.
  @returns; Valor del IVA.
 */
export function iva(sub: number, tasa: number): number {
    return sub * tasa;
}

/**
  Calcula el total final de la compra.
  @param sub Subtotal de la compra.
  @param impuesto Valor del IVA calculado.
  @returns Total a pagar.
 */
export function total(sub: number, impuesto: number): number {
    return sub + impuesto;
}