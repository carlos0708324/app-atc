import React from 'react';

export const KPICard = ({ title, value, icon: Icon, trend, status, suffix = '' }) => {
    const statusColors = {
        up: 'text-emerald-600 bg-emerald-50',
        down: 'text-red-600 bg-red-50',
        stable: 'text-slate-600 bg-slate-50'
    };

    const statusIcons = {
        up: '↑',
        down: '↓',
        stable: '→'
    };

    return (
        <div className="bg-white rounded-2xl p-6 border border-slate-100 card-shadow hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary/10 rounded-xl">
                    <Icon className="text-primary" size={24} />
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold ${statusColors[status]}`}>
                    {statusIcons[status]} {Math.abs(trend)}%
                </div>
            </div>

            <div className="text-3xl font-bold text-slate-900 mb-2">
                {value}{suffix}
            </div>

            <div className="text-sm font-medium text-slate-500">
                {title}
            </div>
        </div>
    );
};

export const ChartCard = ({ title, subtitle, children }) => {
    return (
        <div className="bg-white rounded-2xl p-6 border border-slate-100 card-shadow">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
            </div>
            <div style={{ height: '300px' }}>
                {children}
            </div>
        </div>
    );
};

export const InsightBox = ({ insight }) => {
    const typeStyles = {
        success: {
            bg: 'bg-emerald-50',
            border: 'border-emerald-200',
            icon: 'text-emerald-600',
            text: 'text-emerald-900'
        },
        warning: {
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            icon: 'text-amber-600',
            text: 'text-amber-900'
        },
        info: {
            bg: 'bg-blue-50',
            border: 'border-blue-200',
            icon: 'text-blue-600',
            text: 'text-blue-900'
        },
        opportunity: {
            bg: 'bg-purple-50',
            border: 'border-purple-200',
            icon: 'text-purple-600',
            text: 'text-purple-900'
        }
    };

    const style = typeStyles[insight.type] || typeStyles.info;

    return (
        <div className={`${style.bg} border ${style.border} rounded-xl p-4`}>
            <div className="flex items-start gap-3">
                <div className={`${style.icon} mt-1`}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                </div>
                <div className="flex-1">
                    <h4 className={`font-bold text-sm ${style.text} mb-1`}>
                        {insight.title}
                    </h4>
                    <p className={`text-xs ${style.text} opacity-90 leading-relaxed`}>
                        {insight.message}
                    </p>
                    {insight.action && (
                        <div className="mt-2 text-xs font-semibold ${style.text}">
                            → {insight.action}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export const RecommendationCard = ({ insight, index }) => {
    const priorityColors = {
        high: 'bg-red-500',
        medium: 'bg-amber-500',
        low: 'bg-slate-400'
    };

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full ${priorityColors[insight.priority]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                    {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-slate-900 mb-1">
                        {insight.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                        {insight.message}
                    </p>
                    {insight.action && (
                        <div className="mt-2 text-xs font-semibold text-primary">
                            → {insight.action}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};