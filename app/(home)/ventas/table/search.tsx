'use client';

import { Input } from '@/components/ui/input';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from "use-debounce";


export default function SearchVentas() {

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((value: string) => {
        const params = new URLSearchParams(searchParams);

        if (value) {
            params.set("search", value);
        } else {
            console.log(params.get("page"));

            params.delete("search");
            params.delete("page");
        }
        replace(`${pathname}?${params.toString()}`);
    }, 150);


    return (
        <div className="flex justify-between gap-3 mb-3 flex-col lg:flex-row ">
            <Input
                autoFocus
                className="w-full"
                onChange={(e) => handleSearch(e.target.value.trim())}
                defaultValue={searchParams.get("search") ?? ""}
                placeholder="Busca un pedido por cliente, pedido, marca, estado, sku, categoria o distrito"
            />


        </div>
    )
}
