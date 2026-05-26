"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
} from "recharts";

import {
    Play,
    RefreshCw,
    Users,
    ShoppingBag,
    Clock,
    Percent,
    TrendingUp,
    AlertTriangle,
    Brain,
    Cpu, Target, Zap,
} from "lucide-react";

const storesBase = [
    {
        name: "H&M",
        flow: 420,
        entries: 198,
        sales: 52,
        avgTime: 13.4,
    },
    {
        name: "Nike",
        flow: 390,
        entries: 164,
        sales: 49,
        avgTime: 11.2,
    },
    {
        name: "Adidas",
        flow: 360,
        entries: 142,
        sales: 38,
        avgTime: 10.8,
    },
    {
        name: "Topitop",
        flow: 450,
        entries: 221,
        sales: 44,
        avgTime: 15.1,
    },
    {
        name: "Marathon",
        flow: 310,
        entries: 132,
        sales: 36,
        avgTime: 9.7,
    },
    {
        name: "Oechsle",
        flow: 405,
        entries: 187,
        sales: 41,
        avgTime: 14.6,
    },
    {
        name: "Ripley",
        flow: 395,
        entries: 176,
        sales: 32,
        avgTime: 16.3,
    },
    {
        name: "Falabella",
        flow: 520,
        entries: 246,
        sales: 64,
        avgTime: 17.8,
    },
];

// Definir el tipo para el elemento de video
type VideoElement = HTMLVideoElement | null;

// Componente VideoPlayer corregido
interface VideoPlayerProps {
    onVideoReady?: (video: HTMLVideoElement) => void;
}

function VideoPlayer({ onVideoReady }: VideoPlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playbackSpeed, setPlaybackSpeed] = useState(1);

    useEffect(() => {
        if (videoRef.current && onVideoReady) {
            onVideoReady(videoRef.current);
        }
    }, [onVideoReady]);

    const cambiarVelocidad = (velocidad: number) => {
        if (videoRef.current) {
            videoRef.current.playbackRate = velocidad;
            setPlaybackSpeed(velocidad);
        }
    };

    return (
        <div>
            <video
                ref={videoRef}
                className="w-full h-full max-h-[600px] object-cover opacity-90"
                controls={false}
                muted
                loop={true}
                autoPlay={false}
            >
                <source src="/simulacion-centro-comercial.mp4" type="video/mp4" />
                Tu navegador no soporta video.
            </video>

            {/* Controles de velocidad */}
            <div className="flex gap-2 mt-4 flex-wrap">
                <button
                    onClick={() => cambiarVelocidad(0.5)}
                    className={`px-3 py-1 rounded transition ${
                        playbackSpeed === 0.5
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    0.5x
                </button>
                <button
                    onClick={() => cambiarVelocidad(0.75)}
                    className={`px-3 py-1 rounded transition ${
                        playbackSpeed === 0.75
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    0.75x
                </button>
                <button
                    onClick={() => cambiarVelocidad(1)}
                    className={`px-3 py-1 rounded transition ${
                        playbackSpeed === 1
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    1x
                </button>
                <button
                    onClick={() => cambiarVelocidad(1.25)}
                    className={`px-3 py-1 rounded transition ${
                        playbackSpeed === 1.25
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    1.25x
                </button>
                <button
                    onClick={() => cambiarVelocidad(1.5)}
                    className={`px-3 py-1 rounded transition ${
                        playbackSpeed === 1.5
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    1.5x
                </button>
                <button
                    onClick={() => cambiarVelocidad(2)}
                    className={`px-3 py-1 rounded transition ${
                        playbackSpeed === 2
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    2x
                </button>
            </div>

            <p className="mt-2 text-sm text-gray-600">
                Velocidad actual: {playbackSpeed}x
            </p>
        </div>
    );
}

export default function DashboardComparativoRetail() {
    const [stores, setStores] = useState(storesBase);
    const [isLive, setIsLive] = useState(false);
    const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const totalFlow = stores.reduce((sum, s) => sum + s.flow, 0);
    const totalEntries = stores.reduce((sum, s) => sum + s.entries, 0);
    const totalSales = stores.reduce((sum, s) => sum + s.sales, 0);
    const avgTime =
        stores.reduce((sum, s) => sum + s.avgTime, 0) / stores.length;

    const processedStores = stores.map((store) => ({
        ...store,
        entryRate: ((store.entries / store.flow) * 100).toFixed(1),
        conversionRate: ((store.sales / store.entries) * 100).toFixed(1),
    }));

    const topSales = [...processedStores].sort((a, b) => b.sales - a.sales)[0];
    const topConversion = [...processedStores].sort(
        (a, b) => Number(b.conversionRate) - Number(a.conversionRate)
    )[0];
    const highTime = [...processedStores].sort((a, b) => b.avgTime - a.avgTime)[0];
    const lowConversion = [...processedStores].sort(
        (a, b) => Number(a.conversionRate) - Number(b.conversionRate)
    )[0];

    const startSimulation = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);

        setIsLive(true);

        if (videoElement) {
            videoElement.currentTime = 0;
            videoElement.play().catch(error => {
                console.log("Error al reproducir video:", error);
            });
        }

        intervalRef.current = setInterval(() => {
            setStores((prev) =>
                prev.map((store) => ({
                    ...store,
                    flow: Math.max(0, store.flow + Math.floor(Math.random() * 40) - 20),
                    entries: Math.max(0, store.entries + Math.floor(Math.random() * 18) - 9),
                    sales: Math.max(0, store.sales + Math.floor(Math.random() * 7) - 3),
                    avgTime: Number(Math.max(0, (store.avgTime + (Math.random() * 0.7 - 0.35))).toFixed(1)),
                }))
            );
        }, 2500);
    };

    const resetSimulation = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        setIsLive(false);
        setStores(storesBase);

        if (videoElement) {
            videoElement.pause();
            videoElement.currentTime = 0;
        }
    };

    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    const kpis = [
        {
            title: "Flujo total de personas",
            value: totalFlow,
            icon: Users,
            color: "text-blue-600",
        },
        {
            title: "Personas que ingresan",
            value: totalEntries,
            icon: TrendingUp,
            color: "text-emerald-600",
        },
        {
            title: "Ventas totales",
            value: totalSales,
            icon: ShoppingBag,
            color: "text-orange-600",
        },
        {
            title: "Tiempo promedio",
            value: `${avgTime.toFixed(1)} min`,
            icon: Clock,
            color: "text-purple-600",
        },
    ];

    return (
        <div className="min-h-screen bg-white p-6">
            {/* HEADER */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl mb-6">
                <div className="flex justify-between items-center flex-wrap gap-4">
                    <div>
                        <div className="flex items-center gap-3">
                            <Cpu className="text-blue-600" size={36} />
                            <h1 className="text-3xl font-bold text-slate-800">
                                Dashboard Comparativo de Comportamiento del Consumidor
                            </h1>
                        </div>

                        <p className="text-slate-500 mt-2 max-w-4xl">
                            Análisis en tiempo real del flujo de personas, entradas por
                            tienda, ventas generadas, tasa de conversión y tiempo promedio de
                            permanencia usando IoT y analítica en el borde.
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={startSimulation}
                            disabled={isLive}
                            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold shadow-lg transition ${
                                isLive
                                    ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                                    : "bg-blue-600 hover:bg-blue-700 text-white"
                            }`}
                        >
                            <Play size={18} />
                            {isLive ? "Analizando en vivo" : "Reproducir análisis"}
                        </button>

                        <button
                            onClick={resetSimulation}
                            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold border transition"
                        >
                            <RefreshCw size={18} />
                            Reiniciar
                        </button>
                    </div>
                </div>
            </div>

            {/* KPIS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                {kpis.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white border border-slate-200 rounded-3xl p-5 shadow-lg hover:shadow-xl transition"
                    >
                        <div className="flex justify-between">
                            <item.icon className={item.color} size={30} />
                            <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                                Tiempo real
                            </span>
                        </div>

                        <h2 className="text-3xl font-bold text-slate-800 mt-4">
                            {item.value}
                        </h2>

                        <p className="text-slate-500">{item.title}</p>
                    </div>
                ))}
            </div>

            {/* VIDEO + TABLA - GRID DE 2 COLUMNAS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* VIDEO - COLUMNA IZQUIERDA */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-5">
                    <VideoPlayer onVideoReady={setVideoElement} />
                </div>

                {/* TABLA COMPARATIVA - COLUMNA DERECHA */}
                <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden">
                    <div className="p-5 border-b border-slate-200">
                        <h2 className="text-2xl font-bold text-slate-800">
                            Tabla comparativa por tienda
                        </h2>
                        <p className="text-slate-500">
                            Comparación del flujo, entradas, ventas, conversión y tiempo de
                            permanencia.
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-600 text-sm">
                            <tr>
                                <th className="p-4">Tienda</th>
                                <th className="p-4">Flujo de personas</th>
                                <th className="p-4">Ingresan a tienda</th>
                                <th className="p-4">% Entrada</th>
                                <th className="p-4">Ventas</th>
                                <th className="p-4">% Conversión</th>
                                <th className="p-4">Tiempo promedio</th>
                            </tr>
                            </thead>

                            <tbody>
                            {processedStores.map((store) => (
                                <tr
                                    key={store.name}
                                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                                >
                                    <td className="p-4 font-bold text-slate-800">
                                        {store.name}
                                    </td>
                                    <td className="p-4 text-slate-700">{store.flow}</td>
                                    <td className="p-4 text-slate-700">{store.entries}</td>
                                    <td className="p-4">
                                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {store.entryRate}%
                                        </span>
                                    </td>
                                    <td className="p-4 text-slate-700">{store.sales}</td>
                                    <td className="p-4">
                                        <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {store.conversionRate}%
                                        </span>
                                    </td>
                                    <td className="p-4 text-slate-700">
                                        {store.avgTime} min
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* GRÁFICOS */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xl">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                        Flujo vs personas que ingresan
                    </h3>

                    <ResponsiveContainer width="100%" height={330}>
                        <BarChart data={processedStores}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="flow" name="Flujo de personas" fill="#2563eb" />
                            <Bar dataKey="entries" name="Ingresan a tienda" fill="#10b981" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xl">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                        Ventas por tienda
                    </h3>

                    <ResponsiveContainer width="100%" height={330}>
                        <BarChart data={processedStores}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="sales" name="Ventas" fill="#f97316" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xl">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                        Tasa de conversión por tienda
                    </h3>

                    <ResponsiveContainer width="100%" height={330}>
                        <BarChart data={processedStores}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar
                                dataKey="conversionRate"
                                name="% Conversión"
                                fill="#7c3aed"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xl">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                        Tiempo promedio en tienda
                    </h3>

                    <ResponsiveContainer width="100%" height={330}>
                        <LineChart data={processedStores}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="avgTime"
                                name="Minutos"
                                stroke="#dc2626"
                                strokeWidth={3}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* RECOMENDACIONES TOP */}
            {/* RECOMENDACIONES TOP DEL MODELO EDGE AI - VERSIÓN MEJORADA */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                    <Brain className="text-blue-600" size={32} />
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            Recomendaciones TOP del modelo Edge AI
                        </h2>
                        <p className="text-slate-500">
                            Acciones sugeridas según el comportamiento de los consumidores
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
                    {/* Mayor venta */}
                    <div

                        className="group bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-blue-200"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-blue-100 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <ShoppingBag size={20} />
                            </div>
                            <span className="px-2 py-1 bg-red-50 text-red-600 rounded-md text-[10px] font-bold uppercase">
                    Alta prioridad
                </span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">Mayor venta</h3>
                        <p className="text-slate-700 text-sm mb-3">
                            {topSales.name} lidera con <span className="font-bold text-blue-600">{topSales.sales} ventas</span>
                        </p>
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-blue-100">
                            <Target size={14} className="text-blue-500" />
                            <p className="text-xs text-blue-700 font-medium">
                                Recomendación: reforzar inventario y atención en esta tienda
                            </p>
                        </div>
                        <button className="w-full mt-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Implementar acción
                        </button>
                    </div>

                    {/* Mejor conversión */}
                    <div

                        className="group bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-emerald-200"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                <Percent size={20} />
                            </div>
                            <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-md text-[10px] font-bold uppercase">
                    Alta prioridad
                </span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">Mejor conversión</h3>
                        <p className="text-slate-700 text-sm mb-3">
                            {topConversion.name} convierte el <span className="font-bold text-emerald-600">{topConversion.conversionRate}%</span> de visitantes
                        </p>
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-emerald-100">
                            <Zap size={14} className="text-emerald-500" />
                            <p className="text-xs text-emerald-700 font-medium">
                                Recomendación: replicar su estrategia comercial en otras tiendas
                            </p>
                        </div>
                        <button className="w-full mt-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Implementar acción
                        </button>
                    </div>

                    {/* Mayor permanencia */}
                    <div

                        className="group bg-gradient-to-br from-red-50 to-white border border-red-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-red-200"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-red-100 rounded-xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                <Clock size={20} />
                            </div>
                            <span className="px-2 py-1 bg-yellow-50 text-yellow-600 rounded-md text-[10px] font-bold uppercase">
                    Media prioridad
                </span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">Mayor permanencia</h3>
                        <p className="text-slate-700 text-sm mb-3">
                            {highTime.name} presenta <span className="font-bold text-red-600">{highTime.avgTime} minutos</span> promedio
                        </p>
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-red-100">
                            <Clock size={14} className="text-red-500" />
                            <p className="text-xs text-red-700 font-medium">
                                Recomendación: analizar saturación, colas o demora en atención
                            </p>
                        </div>
                        <button className="w-full mt-4 py-2 bg-red-600 text-white rounded-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Implementar acción
                        </button>
                    </div>

                    {/* Conversión crítica */}
                    <div

                        className="group bg-gradient-to-br from-yellow-50 to-white border border-yellow-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-yellow-200"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-yellow-100 rounded-xl text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white transition-colors">
                                <AlertTriangle size={20} />
                            </div>
                            <span className="px-2 py-1 bg-red-50 text-red-600 rounded-md text-[10px] font-bold uppercase">
                    Crítica
                </span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2">Conversión crítica</h3>
                        <p className="text-slate-700 text-sm mb-3">
                            {lowConversion.name} tiene solo <span className="font-bold text-yellow-600">{lowConversion.conversionRate}%</span> de conversión
                        </p>
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-yellow-100">
                            <AlertTriangle size={14} className="text-yellow-500" />
                            <p className="text-xs text-yellow-700 font-medium">
                                Recomendación: mejorar promociones, distribución o atención
                            </p>
                        </div>
                        <button className="w-full mt-4 py-2 bg-yellow-600 text-white rounded-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Implementar acción
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}