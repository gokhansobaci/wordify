export default function HomePage({ onStartLearning, onGoToAddWord }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 flex flex-col">
            {/* Üst bar */}
            <header className="w-full border-b border-slate-800 bg-slate-950/70 backdrop-blur">
                <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/60 flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-400">W</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold tracking-tight">
                                Wordify
                            </h1>
                            <p className="text-xs text-slate-400">
                                İngilizce kelime öğrenmenin tek adresi.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* İçerik */}
            <main className="flex-1">
                <div className="max-w-5xl mx-auto px-4 py-10 md:py-14">
                    {/* Hero */}
                    <section className="text-center mb-10 md:mb-14">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400 mb-3">
                            İngilizce Kelime Uygulaması
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                            Wordify&apos;a Hoş Geldiniz
                        </h2>
                        <p className="max-w-2xl mx-auto text-sm md:text-base text-slate-300">
                            İster <span className="font-semibold text-blue-400">seviye seviye</span>
                            ister <span className="font-semibold text-purple-400">karışık</span>
                            modda öğren; dilersen <span className="font-semibold text-emerald-400">
                                kendi kelimeni ekle</span> ve tekrar et.
                            İngilizce kelime öğrenmenin tek adresi.
                        </p>
                    </section>

                    {/* İki ana blok */}
                    <section className="grid gap-6 md:gap-8 md:grid-cols-2">
                        {/* Kelime Öğren */}
                        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl p-6 md:p-7 flex flex-col">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-blue-500/15 text-blue-400 text-lg">
                                    📚
                                </span>
                                <h3 className="text-lg font-semibold">Kelime Öğren</h3>
                            </div>
                            <p className="text-sm text-slate-300 mb-4">
                                Seviyeni seç, Wordify senin için veritabanındaki kelimeleri sıraya koysun.
                                <span className="text-blue-400"> A1&apos;den C2&apos;ye</span> kadar adım adım ilerle veya
                                karışık modda kendini test et.
                            </p>

                            <ul className="text-xs text-slate-300 space-y-2 mb-5">
                                <li className="flex items-start gap-2">
                                    <span className="mt-[3px] text-blue-400">•</span>
                                    <span>Seviye bazlı çalışma (A1, A2, B1, B2, C1, C2)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-[3px] text-blue-400">•</span>
                                    <span>Karışık mod ile hızlı tekrar</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-[3px] text-blue-400">•</span>
                                    <span>Günlük hedef ve ilerleme takibi</span>
                                </li>
                            </ul>

                            <button
                                onClick={onStartLearning}
                                className="mt-auto inline-flex items-center justify-center w-full md:w-auto px-4 py-2.5 rounded-xl bg-blue-500 text-sm font-medium text-white hover:bg-blue-600 transition"
                            >
                                Kelime öğrenmeye başla
                            </button>
                        </div>

                        {/* Kelime Ekle */}
                        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl p-6 md:p-7 flex flex-col">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 text-lg">
                                    ✏️
                                </span>
                                <h3 className="text-lg font-semibold">Kelime Ekle</h3>
                            </div>
                            <p className="text-sm text-slate-300 mb-4">
                                Yeni öğrendiğin kelimeleri kaybetme.
                                Kendi kelime listeni oluştur; anlamını, seviyesini ve örnek cümlesini ekle, Wordify bunları senin için saklasın.
                            </p>

                            <ul className="text-xs text-slate-300 space-y-2 mb-5">
                                <li className="flex items-start gap-2">
                                    <span className="mt-[3px] text-emerald-400">•</span>
                                    <span>Kendi kelime hazneni oluştur</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-[3px] text-emerald-400">•</span>
                                    <span>Anlam ve seviye ile birlikte kaydet</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="mt-[3px] text-emerald-400">•</span>
                                    <span>Sonradan tekrar et ve düzenle</span>
                                </li>
                            </ul>

                            <button className="mt-auto inline-flex items-center justify-center w-full md:w-auto px-4 py-2.5 rounded-xl bg-emerald-500 text-sm font-medium text-white hover:bg-emerald-600 transition" onClick={onGoToAddWord}>
                                Yeni kelime ekle
                            </button>
                        </div>
                    </section>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-800 py-4">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <p className="text-[11px] text-slate-500">
                        © {new Date().getFullYear()} Wordify · İngilizce kelime öğrenmenin tek adresi
                    </p>
                </div>
            </footer>
        </div>
    );
}
