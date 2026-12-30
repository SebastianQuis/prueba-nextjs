import { getPaginationVentas } from "@/app/actions/venta/get";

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




    return (
        <>

        </>
    )
}

export default TableVentas;
