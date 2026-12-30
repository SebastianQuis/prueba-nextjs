
import { getPaginationVentas } from "@/app/actions/venta/get";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Pagination } from "../../_components/Pagination";
import { formatearNumero } from "@/src/helpers/formatearNumero";
import { formatInTimeZone } from "date-fns-tz";



interface Params {
    search: string;
    currentPage: number;
    from: string;
    to: string;
}

async function fetchingData(
    search: string,
    currentPage: number,
    from: string,
    to: string,
) {
    const dbData = await getPaginationVentas({
        page: currentPage,
        search,
        from,
        to,
    });

    return dbData;
}


async function TableVentas({ search, currentPage, from, to, }: Params) {

    const { totalPages, ventas } = await fetchingData(search, currentPage, from, to);


    return (
        <>
            <div className="flex justify-center items-center w-full">
                <Pagination totalPages={totalPages} totalCount={ventas.length} />
            </div>


            <Table className="mt-4">
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-center">
                            <span>Fecha</span>
                        </TableHead>

                        <TableHead className="text-center">
                            <span>Cliente</span>
                        </TableHead>

                        <TableHead className="text-center">
                            <span>Pedido</span>
                        </TableHead>

                        <TableHead className="text-center">
                            <span>Producto</span>
                        </TableHead>

                        <TableHead className="text-center">
                            <span>Cantidad</span>
                        </TableHead>

                        <TableHead className="text-center">
                            <span>Precio unitario</span>
                        </TableHead>

                        <TableHead className="text-center">
                            <span>Total</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {ventas.map((venta) => {
                        return (
                            <TableRow key={venta.id} className="hover:bg-transparent">
                                <TableCell className="text-center">
                                    <p className="font-extralight">
                                        {formatInTimeZone(venta.fecha, "America/Lima", "dd/MM/yyyy")}

                                    </p>
                                </TableCell>
                                <TableCell className="text-center">
                                    <p className="font-extralight">{venta.cliente}</p>
                                </TableCell>
                                <TableCell className="text-center">
                                    <p className="font-extralight">{venta.pedido}</p>
                                </TableCell>
                                <TableCell className="text-start w-10">
                                    <p className="font-extralight">{venta.producto}</p>
                                </TableCell>
                                <TableCell className="text-center">
                                    <p className="font-extralight">{venta.cantidad}</p>
                                </TableCell>
                                <TableCell className="text-center">
                                    <p className="font-extralight">S/ {formatearNumero(venta.precio_unit.toNumber())}</p>
                                </TableCell>
                                <TableCell className="text-center">
                                    <p className="font-extralight">S/ {formatearNumero(venta.total_pen.toNumber())}</p>
                                </TableCell>

                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </>
    )
}

export default TableVentas;
