import { useState } from "react";

export default function AddWordPage({ onBackHome }) {
    const [form, setForm] = useState({
        word: "",
        meaning: "",
        example: "",
        note: "",
    });

    const [status, setStatus] = useState(null); // "success" | "error" | null

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Şimdilik sadece console.log – sonra buraya backend (Mongo API) çağrısı koyarız
        console.log("Yeni kelime kaydedilecek:", form);

        // Basit demo: formu sıfırla ve bildirim göster
        setForm({
            word: "",
            meaning: "",
            example: "",
            note: "",
        });
        setStatus("success");

        // Eğer backend'den hata gelseydi:
        // setStatus("error");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 flex flex-col">
            {/* Üst bar */}
            <header className="w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur">
                <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={onBackHome}
                            className="mr-2 text-xs text-slate-400 hover:text-slate-200"
                        >
                            ← Geri
                        </button>
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/60 flex items-center justify-center">
                            <span className="text-sm font-bold text-emerald-400">W</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold tracking-tight">
                                Wordify · Yeni kelime ekle
                            </h1>
                            <p className="text-xs text-slate-400">
                                Öğrendiğin kelimeleri kaydet, sonra tekrar et.
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* İçerik */}
            <main className="flex-1">
                <div className="max-w-4xl mx-auto px-4 py-8 md:py-10">
                    <section className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl p-6 md:p-7">
                        <h2 className="text-lg md:text-xl font-semibold mb-2">
                            Yeni kelime ekle
                        </h2>
                        <p className="text-xs md:text-sm text-slate-300 mb-6">
                            Kelimeyi, Türkçe karşılığını, örnek cümlesini ve kendi notlarını
                            gir. Wordify bunları senin için saklasın.
                        </p>

                        {status === "success" && (
                            <div className="mb-4 text-xs md:text-sm rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 px-3 py-2">
                                ✅ Kelime başarıyla eklendi (şimdilik sadece konsola yazdık, bir
                                sonraki adımda veritabanına kaydedeceğiz).
                            </div>
                        )}

                        {status === "error" && (
                            <div className="mb-4 text-xs md:text-sm rounded-xl border border-rose-500/50 bg-rose-500/10 text-rose-200 px-3 py-2">
                                ❌ Bir hata oluştu. Lütfen tekrar deneyin.
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4 text-xs md:text-sm">
                            {/* Kelime */}
                            <div>
                                <label className="block mb-1 text-slate-200">
                                    Kelime <span className="text-rose-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="word"
                                    value={form.word}
                                    onChange={handleChange}
                                    required
                                    placeholder="Örn: apple"
                                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                                />
                            </div>

                            {/* Karşılığı */}
                            <div>
                                <label className="block mb-1 text-slate-200">
                                    Karşılığı <span className="text-rose-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="meaning"
                                    value={form.meaning}
                                    onChange={handleChange}
                                    required
                                    placeholder="Örn: elma"
                                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                                />
                            </div>

                            {/* Örnek cümle */}
                            <div>
                                <label className="block mb-1 text-slate-200">
                                    Örnek cümle
                                </label>
                                <textarea
                                    name="example"
                                    value={form.example}
                                    onChange={handleChange}
                                    rows={2}
                                    placeholder="Örn: I eat an apple every morning."
                                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
                                />
                            </div>

                            {/* Kelime ile ilgili not */}
                            <div>
                                <label className="block mb-1 text-slate-200">
                                    Kelime ile ilgili not
                                </label>
                                <textarea
                                    name="note"
                                    value={form.note}
                                    onChange={handleChange}
                                    rows={2}
                                    placeholder="Örn: Çok karıştırıyorum, tekrar etmem lazım."
                                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
                                />
                            </div>

                            <div className="flex flex-col md:flex-row gap-3 pt-2">
                                <button
                                    type="submit"
                                    className="flex-1 inline-flex items-center justify-center rounded-xl bg-emerald-500 text-white font-medium py-2 hover:bg-emerald-600 transition"
                                >
                                    Kelimeyi kaydet
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setForm({ word: "", meaning: "", example: "", note: "" })
                                    }
                                    className="flex-1 inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-900 text-slate-200 font-medium py-2 hover:bg-slate-800 transition"
                                >
                                    Temizle
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </main>
        </div>
    );
}
