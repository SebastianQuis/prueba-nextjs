"use client";

import dynamic from "next/dynamic";
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
    ssr: false,
    loading: () => <p>Loading...</p>,
});

import { useState } from "react";
import type { ApexOptions } from "apexcharts";
import { formatearNumero } from "@/src/helpers/formatearNumero";


export type ApexTypes =
    | "line"
    | "area"
    | "bar"
    | "pie"
    | "donut"
    | "radialBar"
    | "scatter"
    | "bubble"
    | "heatmap"
    | "candlestick"
    | "boxPlot"
    | "radar"
    | "polarArea"
    | "rangeBar"
    | "rangeArea"
    | "treemap"
    | undefined;

interface Props {
    options: ApexOptions;
    series: ApexAxisChartSeries | ApexNonAxisChartSeries | undefined;
    type: ApexTypes;
    height: number;
    zoom?: boolean;
    toolTipFormater?: "FECHAS" | "NUMEROS" | "NONE";
    disableOriginalColors?: boolean;
}

export function ChartApex({
    options,
    series,
    type,
    height,
    zoom = false,
    disableOriginalColors = false,
    toolTipFormater = "NONE",
}: Props) {
    const [colors, setColors] = useState<string[]>([]);



    return (
        <div>
            <ReactApexChart
                options={{
                    ...options,

                    // colors: colors,
                    colors: disableOriginalColors ? options.colors : colors,

                    theme: {
                        mode: "light",
                    },

                    ...(toolTipFormater === "NUMEROS" && {
                        tooltip: {
                            y: {
                                formatter: (val: number) => formatearNumero(val),
                            },
                        },
                    }),
                    chart: {
                        background: "transparent",

                        zoom: {
                            enabled: zoom,
                        },
                        toolbar: {
                            show: false,
                            tools: {
                                download: false,
                                selection: false,
                                zoom: false,
                                zoomin: false,
                                zoomout: false,
                                pan: false,
                                reset: false,
                            },
                        },
                    },
                }}
                series={series}
                type={type}
                height={height}
                width={"100%"}
            />
        </div>
    );
}
