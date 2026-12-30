
export const formatearNumero = (n: number, maxDecimalAcepted?: number) => {
    // return new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
    return new Intl.NumberFormat("es-US", {
        minimumFractionDigits: maxDecimalAcepted ?? 2,
        maximumFractionDigits: maxDecimalAcepted ?? 2,
    }).format(n);
};
