'use server';

import prisma from "@/src/lib/prisma";

export const getVendedorvendedores = async () => {

    try {

        const vendedores = await prisma.vendedor.findMany({
            include: {
                ventas: {
                    select: {
                        total_pen: true,
                    }
                }
            },
            orderBy: {
                vendedor: 'asc'
            }
        });


        return {
            ok: true,
            msg: "vendedores obtenidos correctamente",
            vendedores: vendedores
        };

    } catch (error) {
        console.log("error: ", error);
        return {
            ok: false,
            msg: error,
            vendedores: []
        }
    }

}
