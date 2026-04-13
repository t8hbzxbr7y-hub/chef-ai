import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text || !text.trim()) {
      return Response.json(
        { error: "Görsel üretmek için yemek açıklaması gir." },
        { status: 400 }
      );
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const image = await client.images.generate({
      model: "gpt-image-1",
      prompt: `
Fine dining restaurant style, elegant professional food photography.
Create a realistic plated dish image for this description:
${text}

Style:
- Michelin-level plating
- dark luxury restaurant mood
- refined composition
- realistic gourmet presentation
- cinematic light
      `,
      size: "1024x1024",
    });

    const b64 = image.data?.[0]?.b64_json;

    if (!b64) {
      return Response.json(
        { error: "Görsel oluşturulamadı." },
        { status: 500 }
      );
    }

    return Response.json({
      imageUrl: `data:image/png;base64,${b64}`,
    });
  } catch (error) {
    console.error("Image API error:", error);

    return Response.json(
      {
        error:
          "Görsel üretimi sırasında hata oluştu. API bakiyesi veya model erişimini kontrol et.",
      },
      { status: 500 }
    );
  }
}