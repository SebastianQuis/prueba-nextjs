import { Suspense } from "react";
import TableVentas from "./table";

interface Props {
    searchParams: Promise<{
        search?: string;
        page?: string;
        from?: string;
        to?: string;
    }>;
}


export default async function TablePage(props: Props) {

    const searchParams = await props.searchParams;


    const search = searchParams?.search || "";
    const currentPage = Number(searchParams?.page) || 1;
    const from = searchParams?.from || "";
    const to = searchParams?.to || "";

    return (
        <div className="flex flex-col gap-5">
            {/* <SearchOutlook /> */}

            <Suspense key={search + currentPage} fallback={<p>Loading...</p>}>
                <TableVentas currentPage={currentPage} search={search} from={from} to={to} />
            </Suspense>
        </div>
    )
}
