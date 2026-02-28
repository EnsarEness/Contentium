import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const platformRules: Record<string, string> = {
    twitter: `Twitter/X platformu için yaz. Kurallar:
- Maksimum 280 karakter
- Kısa, vurucu, viral olabilecek cümleler
- 2-3 ilgili hashtag kullan
- Mention (@) öner varsa
- Gündem yakalayan, retweet edilebilir ton`,

    instagram: `Instagram platformu için yaz. Kurallar:
- Görsel odaklı, hikaye anlatan bir metin
- Emoji kullanımı bol olsun
- 5-10 arası hashtag ekle (hem popüler hem niş)
- Takipçilere soru sor veya etkileşim çağrısı yap
- Caption uzun olabilir, paragraflar halinde yaz`,

    linkedin: `LinkedIn platformu için yaz. Kurallar:
- Profesyonel ve iş dünyasına uygun ton
- Değer katan, bilgi paylaşan içerik
- Paragraflar kısa olsun, okunabilir olsun
- 3-5 sektörel hashtag kullan
- İş dünyası jargonu kullan, emoji minimal`,

    facebook: `Facebook platformu için yaz. Kurallar:
- Samimi ve topluluk odaklı dil
- Paylaşılabilir ve yorum çekecek içerik
- 2-3 hashtag yeterli
- Emoji orta düzeyde
- Hikaye anlatımı veya soru sorma tekniği kullan`
};

// URL'lerden içerik çekmeye çalış
async function fetchUrlContent(url: string): Promise<string> {
    try {
        const res = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; SocialAI/1.0)',
            },
            signal: AbortSignal.timeout(5000),
        });
        const html = await res.text();

        // HTML'den metin çıkar (basit temizleme)
        const textContent = html
            .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
            .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 2000); // GPT'ye çok uzun metin göndermeyelim

        return textContent;
    } catch {
        return '';
    }
}

// Referans içerikten URL'leri bul ve çek
async function processReferenceContent(content: string): Promise<string> {
    if (!content.trim()) return '';

    // URL'leri bul
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = content.match(urlRegex) || [];

    let processedContent = content;

    // Her URL için içerik çekmeye çalış
    for (const url of urls.slice(0, 3)) { // Max 3 URL işle
        const fetched = await fetchUrlContent(url);
        if (fetched) {
            processedContent += `\n\n[${url} sayfasından çekilen içerik]:\n${fetched}`;
        }
    }

    return processedContent;
}

export async function POST(req: Request) {
    try {
        const { brand, sector, platform, topic, referenceContent } = await req.json();

        const platformRule = platformRules[platform] || platformRules.twitter;

        // Referans içerikleri işle (URL'leri çek)
        const processedReference = await processReferenceContent(referenceContent || '');

        const referenceSection = processedReference
            ? `\n\nAşağıda bu markanın önceki sosyal medya paylaşımları/içerikleri var. Bu içerikleri analiz ederek markanın:
- Yazım tonunu ve stilini
- Kullandığı jargonu ve anahtar kelimeleri
- Emoji ve hashtag kullanım alışkanlıklarını
- Hedef kitlesine nasıl hitap ettiğini
öğren ve yeni içeriği bu tarza uygun üret.

REFERANS İÇERİKLER:
${processedReference}`
            : '';

        const systemPrompt = `Sen ${brand} şirketinin sosyal medya yöneticisisin.${sector ? ` Bu şirket ${sector} sektöründe faaliyet gösteriyor.` : ''} Bu markanın kimliğine, tonuna ve jargonuna uygun içerik üret.

${platformRule}${referenceSection}`;

        const textCompletion = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            messages: [
                { role: "system", content: systemPrompt },
                {
                    role: "user",
                    content: `Konu: ${topic}. Bu konuda marka kimliğine uygun, kısa ve etkili bir sosyal medya metni yaz. 
Ayrıca bu post için İngilizce, son derece profesyonel bir görsel promptu yaz. 
Görsel promptu şu kurallara KESİNLİKLE uymalıdır:
1. Hyper-realistic, photorealistic ve sinematik aydınlatmaya sahip bir reklam fotoğrafçılığı stili olmalı.
2. 3D render, çizgi film veya plastik görünümlü OLMAMALI.
3. Görselin içinde veya arka planda KESİNLİKLE HİÇBİR YAZI, METİN veya HARF (no text, no letters, no words, no typography) BULUNMAMALI. Sadece sahne ve objeler odaklı olmalı.
4. Markanın sektörüne ve kimliğine uygun, premium ve estetik bir görsel sahne oluştur.
Yanıtı SADECE şu JSON formatında ver: {"text": "sosyal medya metni", "imagePrompt": "gorsel promptu"}`
                }
            ],
            response_format: { type: "json_object" }
        });

        const resultString = textCompletion.choices[0].message.content;
        if (!resultString) throw new Error("AI yanıt vermedi");
        const result = JSON.parse(resultString);

        const imageResponse = await openai.images.generate({
            model: "dall-e-3",
            prompt: result.imagePrompt,
            n: 1,
            size: "1024x1024",
        });

        return NextResponse.json({
            text: result.text,
            imageUrl: imageResponse.data[0]?.url
        });

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
