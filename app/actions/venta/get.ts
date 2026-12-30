'use server';

import { Prisma } from "@/src/generated/prisma/client";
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


interface PaginationOtions {
    page?: number;
    take?: number;
    search?: string;
    from?: string;
    to?: string;
}

export const getPaginationVentas = async ({
    page = 1,
    take = 30,
    search = "",
    from = "",
    to = "",
}: PaginationOtions) => {


    if (Number.isNaN(Number(page))) page = 1;
    if (page < 1) page = 1;


    const toMasUnDia = to ? new Date(to).setDate(new Date(to).getDate() + 1) : null;


    try {
        const whereCondition: Prisma.VentaWhereInput = {
            OR: [
                { pedido: { contains: search, mode: "insensitive" } },
                { marca: { contains: search, mode: "insensitive" } },
                { estado: { contains: search, mode: "insensitive" } },
                { sku: { contains: search, mode: "insensitive" } },
                { categoria: { contains: search, mode: "insensitive" } },
                { distrito: { contains: search, mode: "insensitive" } },
                { cliente: { contains: search, mode: "insensitive" } },
            ],
            AND: [
                ...(from
                    ? [
                        {
                            fecha: {
                                gte: new Date(from),
                            },
                        },
                    ]
                    : []),
                ...(to
                    ? [
                        {
                            fecha: {
                                lte: toMasUnDia ? new Date(toMasUnDia) : new Date(to),
                            },
                        },
                    ]
                    : []),
            ]
        };

        const ventas = await prisma.venta.findMany({
            take: take,
            skip: (page - 1) * take,
            where: whereCondition,
            // orderBy: [
            //     { fecha: 'desc' },
            // ],
            // include: {

            // }
        });

        const totalVentas = await prisma.venta.count({
            where: whereCondition,
        });

        const totalPages = Math.ceil(totalVentas / take);

        return {
            currentPage: page,
            totalPages: totalPages,
            ventas: ventas,
        }


    } catch (error) {
        throw new Error(`No se puede obtener las ventas: ${error}`);

    }

}