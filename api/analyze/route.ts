import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text || !text.trim()) {
      return Response.json(
        { error: "Lütfen analiz edilecek bir yemek gir." },
        { status: 400 }
      );
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
Sen profesyonel bir fine dining şefi ve mutfak danışmanısın.

Kullanıcının verdiği yemeği Türkçe ve profesyonel şekilde analiz et.
Cevabı mutlaka şu başlıklarla ver:

Genel analiz
Reçete önerisi
Fine dining geliştirme
Şarap eşleşmesi
Kalori tahmini
Plating önerisi

Kurallar:
- Net ve anlaşılır yaz.
- Reçete önerisinde kısa ama uygulanabilir profesyonel yöntem ver ve michelin seviyesinde olsun.
- Fine dining geliştirmede lezzet, asidite, doku, sıcaklık ve teknik önerileri ver.
- Şarap eşleşmesinde 1-2 seçenek sun.
- Kalori tahmininde yaklaşık aralık ver.
- Plating önerisinde tabak yerleşimi ve sos kullanımını anlat.
          `,
        },
        {
          role: "user",
          content: `Şu yemeği analiz et: ${text}`,
        },
      ],
      temperature: 0.8,
    });

    const result =
      response.choices?.[0]?.message?.content || "Sonuç oluşturulamadı.";

    return Response.json({ result });
  } catch (error) {
    console.error("Analyze API error:", error);

    return Response.json(
      {
        error:
          "Analiz sırasında bir hata oluştu. API key, bakiye veya bağlantıyı kontrol et.",
      },
      { status: 500 }
    );
  }
}