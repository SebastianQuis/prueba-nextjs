import { getTotalVentas, getVentasPorMes } from "@/app/actions/venta/get";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { formatearNumero } from "@/src/helpers/formatearNumero";
import { ChartApex } from "@/components/ui/chart-apex";
import { getVendedorvendedores } from "@/app/actions/vendedor/get";


async function DashboardVentas() {

    const { ok, ventas } = await getTotalVentas();
    const { data } = await getVentasPorMes();
    const { vendedores } = await getVendedorvendedores();


    if (!ok) {
        return <p>Error al cargar las ventas</p>;
    }

    const totalVentas = ventas.reduce((acc, venta) => acc + venta.total_pen.toNumber(), 0);

    const skuMasVendido = ventas.reduce((acc, venta) => {
        const cantidadActual = acc[venta.sku ?? ''] ?? 0;

        acc[venta.sku ?? ''] = cantidadActual + venta.cantidad;

        return acc;
    }, {} as Record<string, number>);


    const mejorSku = Object.entries(skuMasVendido).sort(
        (a, b) => b[1] - a[1]
    )[0];



    return (
        <div className="flex flex-col gap-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card >
                    <CardHeader>
                        <CardTitle>Total Ventas</CardTitle>
                        <CardDescription>
                            Descripción de las ventas
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{formatearNumero(totalVentas)}</p>
                    </CardContent>
                </Card>

                <Card >
                    <CardHeader>
                        <CardTitle>SKU más vendido</CardTitle>
                        <CardDescription>
                            Descripción del SKU más vendido
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{skuMasVendido[mejorSku[0]]} unidades</p>
                        <p>SKU: {`${mejorSku[0]}`}</p>
                    </CardContent>
                </Card>
            </div>

            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Ventas por mes</CardTitle>
                        <CardDescription>
                            Descripción de las ventas por mes
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="">
                        <ChartApex
                            options={{
                                colors: ["#A020F0"],
                                stroke: {
                                    width: 2,
                                    curve: "smooth",
                                },
                                chart: {
                                    type: "area",
                                    stacked: false,
                                    height: 200,
                                    zoom: {
                                        type: "x",
                                        enabled: true,
                                        autoScaleYaxis: true,
                                    },
                                    toolbar: {
                                        autoSelected: "zoom",
                                    },
                                },
                                dataLabels: {
                                    enabled: false,
                                },

                                markers: {
                                    size: 0,
                                },
                                fill: {
                                    type: "gradient",
                                    gradient: {
                                        inverseColors: true,
                                        opacityFrom: 0.8,
                                        opacityTo: 0.3,
                                    },
                                },
                                xaxis: {
                                    type: "datetime",
                                },
                                yaxis: {
                                    show: false,
                                },
                                tooltip: {
                                    enabled: true,
                                    theme: "dark",
                                    x: {
                                        format: "dd MMM yyyy",
                                    },
                                },
                                grid: {
                                    show: false,
                                },
                            }}
                            series={[
                                {
                                    name: "Ventas",
                                    data: data,
                                },
                            ]}
                            type="area"
                            height={200}
                        />
                    </CardContent>
                </Card>
            </div>

            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Ventas por vendedor</CardTitle>
                        <CardDescription>
                            Descripción de las ventas por vendedor
                        </CardDescription>
                    </CardHeader>
                    <CardContent>

                        <div className="flex gap-3 flex-wrap justify-center">
                            {vendedores.map((vendedor) => {
                                const totalVentas = vendedor.ventas.reduce((acc, venta) => acc + venta.total_pen.toNumber(), 0);

                                return (
                                    <div
                                        key={vendedor.id}
                                        className="flex flex-wrap gap-3 border px-4 py-2 rounded-xl shadow-md items-center justify-center"
                                    >
                                        <div>
                                            <h1 className="text-xs capitalize">{vendedor.vendedor}</h1>
                                            <p className="font-bold text-lg">S/ {formatearNumero(totalVentas)}</p>
                                            <span className="text-xs text-muted-foreground">Total ventas</span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>

                </Card>
            </div>

        </div>
    )
}

export default DashboardVentas;

