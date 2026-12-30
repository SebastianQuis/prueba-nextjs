
export default function PedidosLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="p-6">
            {children}
        </div>
    );
}