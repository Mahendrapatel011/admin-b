import React from 'react';
import { CheckCircle2, Timer, Users, Clock, History } from 'lucide-react';

// eslint-disable-next-line no-unused-vars
const SummaryTile = ({ label, value, icon: Icon }) => {
    return (
        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-600 mb-1">
                <Icon size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
            </div>
            <p className="text-sm font-black text-emerald-900 truncate">{value}</p>
        </div>
    );
};

const WorkCompletionSummary = ({
    onDismiss,
    sessionTypeName = 'Visit',
    summaryData
}) => {
    return (
        <div className="bg-emerald-50 border-2 border-emerald-100 rounded-2xl p-8 text-center space-y-4 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 size={32} />
            </div>
            <div>
                <h2 className="text-2xl font-black text-emerald-900 leading-none">{sessionTypeName} Successfully Completed!</h2>
                <p className="text-emerald-700/70 mt-2 font-medium">Summary of your field activity:</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-4">
                {summaryData.map((tile, i) => (
                    <SummaryTile key={i} {...tile} />
                ))}
            </div>
            <button
                onClick={onDismiss}
                className="mt-6 px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
            >
                Dismiss
            </button>
        </div>
    );
};

export default WorkCompletionSummary;
