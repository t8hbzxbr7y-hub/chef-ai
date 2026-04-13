"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim()) {
      setResult("Lütfen bir yemek adı veya açıklaması gir.");
      return;
    }

    try {
      setLoading(true);
      setResult("");

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      setResult(data.result || data.error || "Sonuç alınamadı.");
    } catch {
      setResult("İstek sırasında bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const generateImage = async () => {
    if (!text.trim()) {
      setResult("Önce yemek açıklaması gir.");
      return;
    }

    try {
      setImageLoading(true);
      setImageUrl("");

      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      if (data.imageUrl) {
        setImageUrl(data.imageUrl);
      } else {
        setResult(data.error || "Görsel üretilemedi.");
      }
    } catch {
      setResult("Görsel oluşturulurken hata oluştu.");
    } finally {
      setImageLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden text-white">
      <div className="absolute inset-0 -z-10">
        <img
          src="/restaurant.jpg"
          alt="restaurant background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">
        <div className="mb-10">
          <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-sm">
            Chef AI • Fine Dining Assistant
          </p>

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
            Profesyonel yemek analizi,
            <span className="block text-white/70">
              reçete ve görsel üretimi
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
            Yemeklerini profesyonel şef bakışıyla analiz et. Reçete önerisi,
            fine dining geliştirme, şarap eşleşmesi, kalori tahmini ve plating
            görseli oluştur.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
            <h2 className="mb-5 text-2xl font-semibold">Yemek Analizi</h2>

            <label className="mb-2 block text-sm text-white/70">
              Yemek adı veya detaylı açıklama
            </label>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Örn: Köz patlıcan püresi üzerinde kuzu sırt, nar ekşili jus, çıtır pazı ve tütsülenmiş yoğurt"
              className="min-h-[220px] w-full rounded-2xl border border-white/15 bg-black/30 p-4 text-white outline-none placeholder:text-white/35"
            />

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                onClick={analyze}
                disabled={loading}
                className="w-full rounded-2xl bg-white px-5 py-3 font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Analiz ediliyor..." : "Analiz Et"}
              </button>

              <button
                onClick={generateImage}
                disabled={imageLoading}
                className="w-full rounded-2xl border border-white/20 bg-black/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {imageLoading ? "Görsel oluşturuluyor..." : "Görsel Oluştur"}
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-white/75">
                Genel analiz
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-white/75">
                Reçete önerisi
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-white/75">
                Şarap eşleşmesi
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-white/75">
                Plating önerisi
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/15 bg-white/95 p-6 text-black shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Analiz Sonucu</h2>
                <span className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-700">
                  AI Output
                </span>
              </div>

              <div className="min-h-[320px] rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-sm leading-7 whitespace-pre-line">
                {result || "Burada analiz sonucu görünecek."}
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/95 p-6 text-black shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Üretilen Görsel</h2>
                <span className="rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-700">
                  Image
                </span>
              </div>

              <div className="min-h-[320px] rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Generated dish"
                    className="h-full w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex min-h-[280px] items-center justify-center text-sm text-neutral-500">
                    Burada oluşturulan plating görseli görünecek.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}