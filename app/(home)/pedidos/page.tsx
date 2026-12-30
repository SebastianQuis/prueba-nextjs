import CardTotalVentas from '../_components/CardTotalVentas'

export default function PedidosPage() {




    return (
        <div className='flex flex-col gap-4'>

            <section>

                <CardTotalVentas value={100} title="Total Ventas" description="Descripción de las ventas" />
            </section>

        </div>
    )
}
