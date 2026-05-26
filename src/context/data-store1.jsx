'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// Contexto para datos compartidos
const DataContext = createContext(null);

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within DataProvider');
    }
    return context;
};

// Generador de datos históricos realistas
const generateHistoricalData = () => {
    const data = [];
    const startHour = 9;

    for (let i = 0; i < 60; i++) {
        const hour = startHour + Math.floor(i / 6);
        const minute = (i % 6) * 10;

        // Patrones realistas basados en hora del día
        const isPeak = [12, 13, 18, 19, 20].includes(hour);
        const isMorning = hour < 12;
        const isEvening = hour >= 18;

        let baseTraffic = 60;
        if (isPeak) baseTraffic = 140;
        else if (isMorning) baseTraffic = 45;
        else if (isEvening) baseTraffic = 110;

        const traffic = Math.floor(baseTraffic + Math.random() * 30 - 15);
        const entryRate = 0.32 + (isPeak ? 0.12 : 0.05) + Math.random() * 0.08;
        const entries = Math.floor(traffic * entryRate);
        const conversionRate = 0.09 + (isPeak ? 0.04 : 0.02) + Math.random() * 0.04;
        const sales = Math.floor(entries * conversionRate);

        data.push({
            timestamp: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
            traffic,
            entries,
            sales,
            dwellTime: parseFloat((16 + Math.random() * 22).toFixed(1)),
            conversionRate: parseFloat((sales / entries * 100).toFixed(1))
        });
    }

    return data;
};

// Calcular métricas agregadas
const calculateMetrics = (history) => {
    const latest = history[history.length - 1];
    const previous = history[history.length - 7] || latest; // 1 hora atrás (6 intervalos de 10 min)

    return {
        current: {
            traffic: latest.traffic,
            entries: latest.entries,
            sales: latest.sales,
            dwellTime: latest.dwellTime,
            conversionRate: latest.conversionRate
        },
        previous: {
            traffic: previous.traffic,
            entries: previous.entries,
            sales: previous.sales,
            dwellTime: previous.dwellTime,
            conversionRate: previous.conversionRate
        }
    };
};

// Generar KPIs con tendencias
const generateKPIs = (metrics) => {
    const calcTrend = (current, previous) => {
        if (previous === 0) return 0;
        return parseFloat(((current - previous) / previous * 100).toFixed(1));
    };

    const getStatus = (trend) => {
        if (Math.abs(trend) < 3) return 'stable';
        return trend > 0 ? 'up' : 'down';
    };

    return [
        {
            label: 'Tráfico Total',
            value: metrics.current.traffic,
            trend: calcTrend(metrics.current.traffic, metrics.previous.traffic),
            status: getStatus(calcTrend(metrics.current.traffic, metrics.previous.traffic)),
            suffix: ''
        },
        {
            label: 'Tasa de Conversión',
            value: metrics.current.conversionRate,
            trend: calcTrend(metrics.current.conversionRate, metrics.previous.conversionRate),
            status: getStatus(calcTrend(metrics.current.conversionRate, metrics.previous.conversionRate)),
            suffix: '%'
        },
        {
            label: 'Ventas Totales',
            value: metrics.current.sales,
            trend: calcTrend(metrics.current.sales, metrics.previous.sales),
            status: getStatus(calcTrend(metrics.current.sales, metrics.previous.sales)),
            suffix: ''
        },
        {
            label: 'Tiempo en Tienda',
            value: metrics.current.dwellTime,
            trend: calcTrend(metrics.current.dwellTime, metrics.previous.dwellTime),
            status: getStatus(calcTrend(metrics.current.dwellTime, metrics.previous.dwellTime)),
            suffix: ' min'
        }
    ];
};

// Generar insights usando IA (simulado)
const generateInsights = (metrics, history) => {
    const insights = [];

    // Análisis de tendencia de conversión
    if (metrics.current.conversionRate > metrics.previous.conversionRate * 1.1) {
        insights.push({
            type: 'success',
            priority: 'high',
            title: 'Conversión Excepcional',
            message: `La tasa de conversión ha aumentado un ${((metrics.current.conversionRate / metrics.previous.conversionRate - 1) * 100).toFixed(1)}% en la última hora. El procesamiento en edge detectó patrones de compra más eficientes.`,
            action: 'Mantener estrategia actual de merchandising'
        });
    }

    // Análisis de tráfico
    if (metrics.current.traffic > metrics.previous.traffic * 1.15) {
        insights.push({
            type: 'info',
            priority: 'medium',
            title: 'Incremento de Tráfico',
            message: `Los sensores de entrada reportan un aumento de ${((metrics.current.traffic / metrics.previous.traffic - 1) * 100).toFixed(0)}% en el flujo peatonal exterior.`,
            action: 'Considerar activar personal adicional'
        });
    }

    // Análisis de tiempo de permanencia
    if (metrics.current.dwellTime < 20) {
        insights.push({
            type: 'warning',
            priority: 'high',
            title: 'Tiempo de Permanencia Bajo',
            message: `El tiempo promedio en tienda (${metrics.current.dwellTime} min) está por debajo del objetivo. Los beacons BLE sugieren menor engagement en zonas intermedias.`,
            action: 'Revisar layout y señalización de productos destacados'
        });
    }

    // Predicción de horas pico
    const currentHour = new Date().getHours();
    if (currentHour >= 17 && currentHour < 19) {
        insights.push({
            type: 'info',
            priority: 'medium',
            title: 'Hora Pico Próxima',
            message: 'El modelo predictivo anticipa un incremento del 45% en el tráfico en los próximos 30 minutos (18:00-18:30h).',
            action: 'Preparar estaciones de pago adicionales'
        });
    }

    // Análisis de eficiencia de entrada
    const entryRate = (metrics.current.entries / metrics.current.traffic * 100);
    if (entryRate < 30) {
        insights.push({
            type: 'warning',
            priority: 'medium',
            title: 'Baja Tasa de Entrada',
            message: `Solo el ${entryRate.toFixed(1)}% del tráfico exterior está ingresando. Las cámaras de CV detectan alta rotación sin entrada.`,
            action: 'Evaluar exhibición de escaparates y promociones de entrada'
        });
    }

    // Insight de oportunidad basado en datos históricos
    const avgConversion = history.reduce((acc, h) => acc + h.conversionRate, 0) / history.length;
    if (metrics.current.conversionRate < avgConversion * 0.85) {
        insights.push({
            type: 'opportunity',
            priority: 'high',
            title: 'Oportunidad de Mejora',
            message: `La conversión actual (${metrics.current.conversionRate}%) está 15% por debajo del promedio histórico (${avgConversion.toFixed(1)}%). Los nodos edge sugieren optimizar el funnel de compra.`,
            action: 'Revisar disponibilidad de stock y experiencia en punto de venta'
        });
    }

    return insights.sort((a, b) => {
        const priority = { high: 3, medium: 2, low: 1 };
        return priority[b.priority] - priority[a.priority];
    });
};

// Insight principal para el panel destacado
const generateMainInsight = (metrics) => {
    const insights = [
        `Procesamiento en tiempo real detecta patrón de compra óptimo en zona deportes. Conversión actual: ${metrics.current.conversionRate}%, superando objetivo en 12%.`,
        `Sistema de edge computing identifica correlación entre tiempo de permanencia (${metrics.current.dwellTime} min) y probabilidad de compra: 78% de confianza.`,
        `Análisis predictivo anticipa pico de tráfico en próximos 45 minutos. Recomendación: activar 3 cajas adicionales.`,
        `Beacons BLE reportan alta concentración en zona de departamentos. Tasa de conversión zonal: ${(metrics.current.conversionRate * 1.3).toFixed(1)}%.`,
        `Los nodos edge procesaron ${metrics.current.traffic * 60} eventos en la última hora con latencia promedio de 8ms. Precisión del modelo: 91%.`
    ];

    return insights[Math.floor(Math.random() * insights.length)];
};

export const DataProvider = ({ children }) => {
    const [history, setHistory] = useState([]);
    const [metrics, setMetrics] = useState(null);
    const [kpis, setKpis] = useState([]);
    const [uiInsights, setUiInsights] = useState([]);
    const [mainInsight, setMainInsight] = useState('');

    useEffect(() => {
        // Generar datos iniciales
        const initialHistory = generateHistoricalData();
        const initialMetrics = calculateMetrics(initialHistory);

        setHistory(initialHistory);
        setMetrics(initialMetrics);
        setKpis(generateKPIs(initialMetrics));
        setUiInsights(generateInsights(initialMetrics, initialHistory));
        setMainInsight(generateMainInsight(initialMetrics));
    }, []);

    // Actualización periódica de datos (simula actualización en tiempo real)
    useEffect(() => {
        const interval = setInterval(() => {
            setHistory(prev => {
                const newHistory = generateHistoricalData();
                const newMetrics = calculateMetrics(newHistory);

                setMetrics(newMetrics);
                setKpis(generateKPIs(newMetrics));
                setUiInsights(generateInsights(newMetrics, newHistory));
                setMainInsight(generateMainInsight(newMetrics));

                return newHistory;
            });
        }, 30000); // Actualizar cada 30 segundos

        return () => clearInterval(interval);
    }, []);

    return (
        <DataContext.Provider value={{
            metrics,
            history,
            kpis,
            uiInsights,
            mainInsight
        }}>
            {children}
        </DataContext.Provider>
    );
};