import { Suspense } from 'react';
import DashboardVentas from '../_components/DashboardVentas';

export default async function VentasPage() {


    return (
        <div className='flex flex-col gap-4'>
            <section>
                <Suspense fallback={<p>Cargando ventas...</p>}>
                    <DashboardVentas />
                </Suspense>
            </section>

        </div>
    )
}
