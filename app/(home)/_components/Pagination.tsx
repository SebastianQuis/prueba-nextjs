"use client";

// import { generatePaginationNumbers } from "@/utils/cadenas";
import Link from "next/link";
import clsx from "clsx";
import { redirect, usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, TestTubeDiagonal } from "lucide-react";
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";
// import { Button } from "./button";
import { type FormEvent, useState } from "react";
import { generatePaginationNumbers } from "@/src/helpers/cadena";
import { Card } from "@/components/ui/card";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./dialog";
// import { Input } from "./input";
// import { Label } from "./label";
// import { toast } from "sonner";
// import { useRouter } from "nextjs-toploader/app";
// import { sleep } from "@/utils/numeros";
// import { Card } from "./card";

interface Props {
    totalPages: number;
    totalCount?: number;
}

export const Pagination = ({ totalPages, totalCount = 0 }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPage, setSelectedPage] = useState("");
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    const pageString = searchParams.get("page") ?? 1;
    const currentPage = Number.isNaN(+pageString) ? 1 : +pageString;

    if (currentPage < 1 || Number.isNaN(+pageString)) {
        redirect(pathname);
    }

    const allPages = generatePaginationNumbers(currentPage, totalPages);

    const createPageUrl = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams);

        if (pageNumber > totalPages) {
            return `${pathname}?${params.toString()}`;
        }
        params.set("page", pageNumber.toString());
        return `${pathname}?${params.toString()}`;
    };

    const handlePageSelect = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (
            (selectedPage && Number.parseInt(selectedPage) > totalPages) ||
            Number.parseInt(selectedPage) < 1
        ) {
            // toast.error("La página seleccionada no existe");
            return;
        }

        if (selectedPage && !Number.isNaN(Number(selectedPage))) {
            const newPageUrl = createPageUrl(Number(selectedPage));
            setIsModalOpen(false); // Cierra el modal después de la selección
            // window.location.href = newPageUrl; // Redirige a la página seleccionada
            //remplazamos con useRouter para no recargar la pagina
            console.log(newPageUrl);
            // await sleep(0.2);
            router.push(newPageUrl);
        }
    };

    const handleModalOpen = () => {
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="flex flex-col sm:flex-row text-center justify-center items-center gap-2 text-xs">
                <Card aria-label="Page navigation example" className="bg-gray-900 p-2  dark:border ">
                    <ul className="flex  gap-1 list-style-none items-center">
                        <li>
                            <Link
                                scroll={false}
                                className="rounded-full  relative block  py-1.5 px-3 border-0 bg-transparent outline-hidden transition-all duration-300  dark:text-white dark:hover:text-black  focus:shadow-none"
                                href={createPageUrl(currentPage - 1)}
                            >
                                <ChevronLeft size={22} />
                            </Link>
                        </li>

                        {allPages.map((page, index) => (
                            // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                            <li key={`${page}-${index}`}>
                                {page === "..." ? (
                                    <button
                                        type="button"
                                        onClick={handleModalOpen}
                                        className="dark:bg-gray-400 text-white cursor-pointer bg-primary/30  relative block py-1.5 px-3 border-0 outline-hidden transition-all duration-300 w-max rounded-full  focus:shadow-none"
                                    >
                                        ...
                                    </button>
                                ) : (
                                    <Link
                                        key={page}
                                        scroll={false}
                                        className={clsx(
                                            " dark:text-black hover:scale-90 flex items-center justify-center  relative py-1.5 px-3 border-0 outline-hidden transition-all duration-300 w-[35px] h-[35px] rounded-full text-gray-800 hover:text-gray-800 focus:shadow-none",
                                            {
                                                "bg-gray-500": page === currentPage,
                                            },
                                            {
                                                "bg-cs-gainsboro-100 hover:bg-gray-200 dark:bg-cs-gainsboro-800 dark:text-white":
                                                    page !== currentPage,
                                            },
                                        )}
                                        href={createPageUrl(page as number)}
                                    >
                                        {page}
                                    </Link>
                                )}
                            </li>
                        ))}

                        <li>
                            <Link
                                scroll={false}
                                className=" relative block py-1.5 px-3 border-0 bg-transparent outline-hidden transition-all duration-300 rounded-full dark:text-white dark:hover:text-black  focus:shadow-none"
                                href={createPageUrl(currentPage + 1)}
                            >
                                <ChevronRight size={22} />
                            </Link>
                        </li>
                    </ul>
                </Card>

                {/* Tooltip */}
                {/* <Tooltip delayDuration={100}>
                    <TooltipTrigger asChild>
                        <Button
                            size="icon"
                            className="bg-gray-100 dark:bg-transparent dark:border dark:border-current dark:text-primary hover:bg-cs-blue-400 rounded-full"
                        >
                            <TestTubeDiagonal size={20} fill="#444" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <div>
                            <p className="text-xs ">Total de registros</p>
                            <p className="text-xs text-center ">{totalCount}</p>
                        </div>
                    </TooltipContent>
                </Tooltip> */}

                {/* Modal para seleccionar página */}
                {/* <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Navegacion de Pagina</DialogTitle>
                            <DialogDescription>
                                Navega directamente a la pagina que necesites ir
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handlePageSelect} className="flex flex-col gap-2">
                            <Label htmlFor="page">Ingresa numero..</Label>
                            <Input
                                type="number"
                                placeholder="Ejemplo: 12"
                                name="paginaSolicitada"
                                value={selectedPage}
                                onChange={(e) => setSelectedPage(e.target.value)}
                                className="w-full"
                            />
                            <Button className="bg-cs-blue-500 hover:bg-cs-blue-600 " type="submit">
                                Ir
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog> */}
            </div>
        </>
    );
};
