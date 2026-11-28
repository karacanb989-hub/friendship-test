
const questions = [
    {
        question: "En sevdiğim dizi nedir?",
        options: ["Leyla ile Mecnun", "Avrupa Yakası", "Kardeş Payı", "Ezel"],
        answer: "Leyla ile Mecnun"
    },
    {
        question: "Uğurlu sayım nedir?",
        options: ["7", "11", "19", "21"],
        answer: "19"
    },
    {
        question: "En sevmediğim film türü nedir?",
        options: ["Komedi", "Romantik", "Korku", "Bilim kurgu"],
        answer: "Korku"
    },
    {
        question: "En sevdiğim yemek nedir?",
        options: ["Pizza", "Lazanya", "Hamburger", "Mantı"],
        answer: "Lazanya"
    },
    {
        question: "Futboldan sonra en çok ilgilendiğim spor dalı nedir?",
        options: ["Basketbol", "Voleybol", "Tenis", "Hentbol"],
        answer: "Hentbol"
    },
    {
        question: "En sevdiğim hayvan nedir?",
        options: ["Kedi", "Köpek", "Koala", "Panda"],
        answer: "Koala"
    },
    {
        question: "En sevdiğim Türk filmi nedir?",
        options: ["Ayla", "Ölümlü Dünya", "Düğün Dernek", "A.R.O.G."],
        answer: "Ölümlü Dünya"
    },
    {
        question: "En sevmediğim ders hangisidir?",
        options: ["Matematik", "Fizik", "Kimya", "Coğrafya"],
        answer: "Fizik"
    },
    {
        question: "Bir günlüğüne hangi ülkede yaşamak isterim?",
        options: ["İtalya", "Romanya", "Almanya", "İspanya"],
        answer: "Romanya"
    },
    {
        question: "En sevdiğim müzik grubu hangisidir?",
        options: ["Duman", "Gripin", "maNga", "Mor ve Ötesi"],
        answer: "Gripin"
    },
    {
        question: "En sevdiğim renk nedir?",
        options: ["Mavi", "Siyah", "Kırmızı", "Yeşil"],
        answer: "Siyah"
    },
    {
        question: "En sevdiğim mobil oyun nedir?",
        options: ["Clash Royale", "PUBG Mobile", "The Sims", "Brawl Stars"],
        answer: "The Sims"
    },
    {
        question: "En çok neden korkarım?",
        options: ["Karanlık", "Yükseklik", "Yalnızlık", "Böcekler"],
        answer: "Yükseklik"
    },
    {
        question: "En sevdiğim tatlı nedir?",
        options: ["Tiramisu", "Baklava", "Kadife Tatlısı", "Sütlaç"],
        answer: "Kadife Tatlısı"
    },
    {
        question: "En sevmediğim renk nedir?",
        options: ["Mor", "Sarı", "Turuncu", "Yeşil"],
        answer: "Mor"
    },
    {
        question: "Küçükken olmak istediğim meslek neydi?",
        options: ["Hakimlik", "Polislik", "Mühendislik", "Doktorluk"],
        answer: "Hakimlik"
    },
    {
        question: "Telefonumda en çok hangi uygulamayı kullanırım?",
        options: ["TikTok", "Instagram", "YouTube", "WhatsApp"],
        answer: "Instagram"
    },
    {
        question: "En sevdiğim mevsim hangisidir?",
        options: ["İlkbahar", "Yaz", "Sonbahar", "Kış"],
        answer: "Yaz"
    },
    {
        question: "En sevdiğim sitcom hangisidir?",
        options: ["Friends", "The Office", "HIMYM", "Brooklyn Nine-Nine"],
        answer: "HIMYM"
    },
    {
        question: "Bir günlüğüne istediğim yerde yaşama hakkım olsa nereyi seçerim?",
        options: ["İstanbul", "Ankara", "İzmir", "Antalya"],
        answer: "Ankara"
    },
    {
        question: "En sevdiğim fast food nedir?",
        options: ["McDonald's", "Burger King", "Popeyes", "KFC"],
        answer: "Popeyes"
    },
    {
        question: "Sabah insanı mıyım, gece insanı mı?",
        options: ["Sabah insanı", "Gece insanı", "İkisi de", "Hiçbiri"],
        answer: "Sabah insanı"
    },
    {
        question: "En sevdiğim müzik türü nedir?",
        options: ["Rock", "Pop", "Rap", "Arabesk"],
        answer: "Pop"
    },
    {
        question: "Tokatlı olmasam nereli olmak isterdim?",
        options: ["İzmir", "Trabzon", "İstanbul", "Antalya"],
        answer: "Trabzon"
    },
    {
        question: "En sevdiğim içecek nedir?",
        options: ["Ayran", "Kola", "Çay", "Meyve suyu"],
        answer: "Kola"
    },
    {
        question: "Hobim nedir?",
        options: ["Kitap okumak", "Satranç", "Resim yapmak", "Yüzmek"],
        answer: "Satranç"
    },
    {
        question: "En sevdiğim konsol veya bilgisayar oyunu nedir?",
        options: ["GTA V", "Minecraft", "EA FC", "Valorant"],
        answer: "EA FC"
    },
    {
        question: "En sevdiğim meyve nedir?",
        options: ["Muz", "Çilek", "Elma", "Karpuz"],
        answer: "Çilek"
    },
    {
        question: "Deniz mi, havuz mu?",
        options: ["Deniz", "Havuz", "İkisi de", "Hiçbiri"],
        answer: "Deniz"
    },
    {
        question: "Geçmişimde neyi değiştirmek isterdim?",
        options: ["Bazı kararlarımı", "Bazı insanları", "Hiçbir şeyi", "Hepsini"],
        answer: "Hepsini"
    },
    {
        question: "Benim için ideal gün nasıldır?",
        options: ["Dışarıda gezmek", "Arkadaşlarla vakit geçirmek", "Evde sakin bir şekilde", "Seyahat etmek"],
        answer: "Evde sakin bir şekilde"
    },
    {
        question: "Bir arkadaşım ciddi bir hata yaptığında ne yapmasını beklerim?",
        options: ["Beni aramasını", "Özür dilemesini", "Hediye almasını", "Hiçbir şey yapmamasını"],
        answer: "Özür dilemesini"
    },
    {
        question: "Gelecekle ilgili en büyük endişem nedir?",
        options: ["İş hayatı", "Maddi durum", "Aile ve ilişkiler", "Eğitim"],
        answer: "Aile ve ilişkiler"
    },
    {
        question: "En sık kullandığım kelime nedir?",
        options: ["Aynen", "Olabilir", "Kesinlikle", "Neyse"],
        answer: "Olabilir"
    },
    {
        question: "En sevmediğim içecek nedir?",
        options: ["Çay", "Kahve", "Ayran", "Kola"],
        answer: "Kahve"
    },
    {
        question: "Kahvaltıda en sevdiğim şey nedir?",
        options: ["Peynir", "Zeytin", "Yumurta", "Bal"],
        answer: "Yumurta"
    },
    {
        question: "En sevdiğim baharat nedir?",
        options: ["Pul biber", "Nane", "Kekik", "Kimyon"],
        answer: "Kekik"
    }
];


28 Kas 2026 Cmt 01:29 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
Alıntılanan metni gizle
https://friendship-test1.vercel.app/

28 Kas 2026 Cmt 01:20 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
.leaderboard-row:nth-child(1) .leaderboard-rank {
    color: #FFD700 !important;
    font-size: 22px;
    font-weight: 900;
    text-shadow: 0 0 10px rgba(255, 215, 0, 0.45);
}

28 Kas 2026 Cmt 00:08 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
sb_publishable_3lINMdcMmQXZtDQz-w_CUQ_pEj9rzyK

27 Kas 2026 Cum 23:54 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:

-- Tabloya okuma ve kayıt ekleme izni ver
GRANT SELECT, INSERT ON public.leaderboard TO anon, authenticated;

-- Otomatik ID üretimi için izin ver
GRANT USAGE, SELECT ON SEQUENCE public.leaderboard_id_seq TO anon, authenticated;

-- Herkes liderlik tablosunu görebilsin
CREATE POLICY "Leaderboard is viewable by everyone"
ON public.leaderboard
FOR SELECT
TO anon, authenticated
USING (true);

-- Herkes puan kaydı ekleyebilsin
CREATE POLICY "Anyone can submit a score"
ON public.leaderboard
FOR INSERT
TO anon, authenticated
WITH CHECK (
    char_length(trim(username)) BETWEEN 2 AND 20
    AND score >= 0
    AND total_questions > 0
    AND score <= total_questions
    AND percentage BETWEEN 0 AND 100
);


27 Kas 2026 Cum 23:53 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
ALTER TABLE public.leaderboard ENABLE ROW LEVEL SECURITY;

27 Kas 2026 Cum 23:50 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
CREATE TABLE public.leaderboard (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    username TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    percentage INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

27 Kas 2026 Cum 23:49 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
CREATE TABLE public.leaderboard (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    username TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    percentage INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


    
