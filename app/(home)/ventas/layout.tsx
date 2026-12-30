import Link from "next/link";

export default function PedidosLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="p-6">
            <nav className="flex items-center gap-2 mb-6 border-b border-gray-200 pb-3">
                <Link
                    href="/ventas"
                    className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                    Resumen de ventas
                </Link>

                <Link
                    href="/ventas/table"
                    className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                    Tabla de ventas
                </Link>
            </nav>

            {children}
        </div>

    );
}