'use server';

import prisma from "@/src/lib/prisma";


export const getTotalVentas = async () => {

    try {

        const ventas = await prisma.venta.findMany({
            select: {
                total_pen: true,
                sku: true,
                cantidad: true,
                producto: true,
                vendedor: {
                    select: {
                        id: true,
                        vendedor: true,
                        codigo: true
                    }
                }
            },
        });


        // console.log("ventas: ", ventas);

        return {
            ok: true,
            msg: "Ventas obtenidas correctamente",
            ventas: ventas
        };

    } catch (error) {
        console.log("error: ", error);
        return {
            ok: false,
            msg: error,
            ventas: []
        }
    }

}



export const getVentasPorMes = async () => {
    try {
        const ventas = await prisma.$queryRaw<
            { mes: string; total: number }[]
        >`
            SELECT
                TO_CHAR(DATE_TRUNC('month', "fecha"), 'YYYY-MM-DD') AS mes,
                SUM("total_pen") AS total
            FROM "Venta"
            GROUP BY DATE_TRUNC('month', "fecha")
            ORDER BY DATE_TRUNC('month', "fecha") ASC
        `;

        return {
            ok: true,
            data: ventas.map((venta) => ({
                x: `${venta.mes}T00:00:00`,
                y: Number(venta.total),
            })),
        };
    } catch (error) {
        console.error('Error obteniendo ventas por mes:', error);

        return {
            ok: false,
            data: [],
        };
    }
};