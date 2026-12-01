import { Head } from '@inertiajs/react';
import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// typy props – to, co przychodzi z kontrolera przez Inertia::render
type TStats = {
    attemptId: number,
    quizTitle: string,
    percent: number,
    score: number,
    total: number,
    correct: number,
    wrong: number,
    empty: number,
    average: number,
    best: number,
}

export default function Stats({ attemptId, quizTitle, percent, score, total, correct, wrong, empty, average, best }: TStats) {
    const chartData = [
        { name: 'Dobrze', value: correct, fill: '#16a34a' },
        { name: 'Źle', value: wrong, fill: '#dc2626' },
        { name: 'Brak odpowiedzi', value: empty, fill: '#9ca3af' },
    ].filter((item) => item.value > 0);

    const comparison = [
        { label: 'Twój wynik', value: percent, color: 'bg-blue-600' },
        { label: 'Średnia wszystkich', value: average, color: 'bg-gray-400' },
        { label: 'Najlepszy wynik', value: best, color: 'bg-green-600' },
    ];

    return (
        <>
            <Head title="Statystyki" />

            <div className="max-w-3xl mx-auto p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Statystyki: {quizTitle}</h1>
                    <a href={`/attempts/${attemptId}/result`} className="text-blue-600 hover:underline">
                        ← Wróć do wyniku
                    </a>
                </div>
              
                <div className="bg-white rounded shadow p-6">
                    <h2 className="text-lg font-semibold">Twoje odpowiedzi</h2>
                    <p className="text-gray-600 mb-4">
                        {score} z {total} poprawnych ({percent}%)
                    </p>

                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} label>
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded shadow p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Twój wynik na tle innych</h2>

                    {comparison.map((item) => (
                        <div key={item.label}>
                            <div className="flex justify-between text-sm mb-1">
                                <span>{item.label}</span>
                                <span className="font-medium">{item.value}%</span>
                            </div>
                            <div className="h-3 bg-gray-200 rounded">
                                <div className={`h-3 rounded ${item.color}`} style={{ width: `${item.value}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}