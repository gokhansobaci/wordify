import { useState } from "react";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function LearnWordsPage({ onBackHome }) {
    const [selectedLevel, setSelectedLevel] = useState("A1");

    // Şimdilik dummy kelime, sonra backend'den çekeriz
    const sampleWord = {
        english: "apple",
        turkish: "elma",
        example: "I eat an apple every morning.",
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
            {/* Üst bar */}
            <header className="w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={onBackHome}
                            className="mr-2 text-xs text-slate-400 hover:text-slate-200"
                        >
                            ← Geri
                        </button>
                        <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/60 flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-400">W</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold tracking-tight">
                                Wordify · Kelime Öğren
                            </h1>
                            <p className="text-xs text-slate-400">
                                Seviyeni seç ve kelimeleri çalışmaya başla.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* İçerik */}
            <main className="flex-1">
                <div className="max-w-5xl mx-auto px-4 py-8 md:py-10 space-y-6">
                    {/* Seviye seçimi */}
                    <section>
                        <h2 className="text-sm font-semibold mb-3">
                            Seviyeni seç:
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {LEVELS.map((level) => (
                                <button
                                    key={level}
                                    onClick={() => setSelectedLevel(level)}
                                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${selectedLevel === level
                                        ? "bg-blue-500 text-white border-blue-500"
                                        : "bg-slate-900 text-slate-200 border-slate-700 hover:border-blue-500/70"
                                        }`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                        <p className="mt-2 text-[11px] text-slate-400">
                            Şu anda seçili seviye:{" "}
                            <span className="text-blue-400 font-semibold">
                                {selectedLevel}
                            </span>
                        </p>
                    </section>

                    {/* Kelime kartı */}
                    <section className="grid gap-6 md:grid-cols-[2fr,1.1fr]">
                        {/* Sol: aktif kelime kartı */}
                        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
                            <div>
                                <p className="text-xs text-slate-400 mb-1">Kelime</p>
                                <h2 className="text-4xl font-bold tracking-tight mb-3">
                                    {sampleWord.english}
                                </h2>
                                <p className="text-sm text-slate-200 mb-1">
                                    <span className="font-semibold text-slate-300">
                                        Türkçe:
                                    </span>{" "}
                                    {sampleWord.turkish}
                                </p>
                                <p className="text-xs text-slate-400 italic">
                                    “{sampleWord.example}”
                                </p>
                            </div>

                            <div className="mt-6 flex flex-col md:flex-row gap-3">
                                <button className="flex-1 inline-flex items-center justify-center rounded-xl bg-emerald-500 text-white text-sm font-medium py-2 hover:bg-emerald-600 transition">
                                    Biliyorum
                                </button>
                                <button className="flex-1 inline-flex items-center justify-center rounded-xl bg-rose-500 text-white text-sm font-medium py-2 hover:bg-rose-600 transition">
                                    Bilmiyorum
                                </button>
                            </div>
                        </div>

                        {/* Sağ: küçük istatistik / açıklama */}
                        <aside className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-lg">
                            <h3 className="text-sm font-semibold mb-3">
                                {selectedLevel} seviye hakkında
                            </h3>
                            <p className="text-xs text-slate-300 mb-3">
                                Bu seviyede temel kelimeleri çalışırsın. Günlük hayatta sık
                                kullanılan kelimelere odaklanarak, yavaş yavaş kelime
                                hazneni büyütürsün.
                            </p>
                            <ul className="text-[11px] text-slate-300 space-y-1.5">
                                <li>• Hedef: günde 15–20 kelime</li>
                                <li>• Tekrar sayısını yüksek tut</li>
                                <li>• Bilmiyorum dediğin kelimeleri sık tekrar et</li>
                            </ul>
                        </aside>
                    </section>
                </div>
            </main>
        </div>
    );
}
