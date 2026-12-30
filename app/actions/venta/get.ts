'use server';

import prisma from "@/src/lib/prisma";


export const getTotalVentas = async () => {

    try {


        const pedidos = await prisma.venta.findMany({});


    } catch (error) {
        console.log("error: ", error);
        return {
            ok: false,
            msg: error,
            pedidos: []
        }
    }

}

