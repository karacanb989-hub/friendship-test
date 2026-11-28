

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

27 Kas 2026 Cum 23:48 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
Error: Failed to run sql query: ERROR: 42P01: relation "leaderboard" does not exist

27 Kas 2026 Cum 23:48 tarihinde Batuhan Karacan <karacanb989@gmail.com> şunu yazdı:
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;

const SUPABASE_URL = "https://njkkitvrbhjopofcscxf.supabase.co";
const SUPABASE_KEY = "sb_publishable_3lINMdcMmQXZtDQz-w_CUQ_pEj9rzyK";

const supabaseClient = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

// 37 SORU
Alıntılanan metni gizle
const questions = [
    { question: "En sevdiğim dizi nedir?", options: ["Leyla ile Mecnun", "Avrupa Yakası", "Kardeş Payı", "Ezel"], answer: "Leyla ile Mecnun" },
    { question: "Uğurlu sayım nedir?", options: ["7", "11", "19", "21"], answer: "19" },
    { question: "En sevmediğim film türü nedir?", options: ["Komedi", "Romantik", "Korku", "Bilim kurgu"], answer: "Korku" },
    { question: "En sevdiğim yemek nedir?", options: ["Pizza", "Lazanya", "Hamburger", "Mantı"], answer: "Lazanya" },
    { question: "Futboldan sonra en çok ilgilendiğim spor dalı nedir?", options: ["Basketbol", "Voleybol", "Tenis", "Hentbol"], answer: "Hentbol" },
    { question: "En sevdiğim hayvan nedir?", options: ["Kedi", "Köpek", "Koala", "Panda"], answer: "Koala" },
    { question: "En sevdiğim Türk filmi nedir?", options: ["Ayla", "Ölümlü Dünya", "Düğün Dernek", "A.R.O.G."], answer: "Ölümlü Dünya" },
    { question: "En sevmediğim ders hangisidir?", options: ["Matematik", "Fizik", "Kimya", "Coğrafya"], answer: "Fizik" },
    { question: "Bir günlüğüne hangi ülkede yaşamak isterim?", options: ["İtalya", "Romanya", "Almanya", "İspanya"], answer: "Romanya" },
    { question: "En sevdiğim müzik grubu hangisidir?", options: ["Duman", "Gripin", "maNga", "Mor ve Ötesi"], answer: "Gripin" },
    { question: "En sevdiğim renk nedir?", options: ["Mavi", "Siyah", "Kırmızı", "Yeşil"], answer: "Siyah" },
    { question: "En sevdiğim mobil oyun nedir?", options: ["Clash Royale", "PUBG Mobile", "The Sims", "Brawl Stars"], answer: "The Sims" },
    { question: "En çok neden korkarım?", options: ["Karanlık", "Yükseklik", "Yalnızlık", "Böcekler"], answer: "Yükseklik" },
    { question: "En sevdiğim tatlı nedir?", options: ["Tiramisu", "Baklava", "Kadife Tatlısı", "Sütlaç"], answer: "Kadife Tatlısı" },
    { question: "En sevmediğim renk nedir?", options: ["Mor", "Sarı", "Turuncu", "Yeşil"], answer: "Mor" },
    { question: "Küçükken olmak istediğim meslek neydi?", options: ["Hakimlik", "Polislik", "Mühendislik", "Doktorluk"], answer: "Hakimlik" },
    { question: "Telefonumda en çok hangi uygulamayı kullanırım?", options: ["TikTok", "Instagram", "YouTube", "WhatsApp"], answer: "Instagram" },
    { question: "En sevdiğim mevsim hangisidir?", options: ["İlkbahar", "Yaz", "Sonbahar", "Kış"], answer: "Yaz" },
    { question: "En sevdiğim sitcom hangisidir?", options: ["Friends", "The Office", "HIMYM", "Brooklyn Nine-Nine"], answer: "HIMYM" },
    { question: "Bir günlüğüne istediğim yerde yaşama hakkım olsa nereyi seçerim?", options: ["İstanbul", "Ankara", "İzmir", "Antalya"], answer: "Ankara" },
    { question: "En sevdiğim fast food nedir?", options: ["McDonald's", "Burger King", "Popeyes", "KFC"], answer: "Popeyes" },
    { question: "Sabah insanı mıyım, gece insanı mı?", options: ["Sabah insanı", "Gece insanı", "İkisi de", "Hiçbiri"], answer: "Sabah insanı" },
    { question: "En sevdiğim müzik türü nedir?", options: ["Rock", "Pop", "Rap", "Arabesk"], answer: "Pop" },
    { question: "Tokatlı olmasam nereli olmak isterdim?", options: ["İzmir", "Trabzon", "İstanbul", "Antalya"], answer: "Trabzon" },
    { question: "En sevdiğim içecek nedir?", options: ["Ayran", "Kola", "Çay", "Meyve suyu"], answer: "Kola" },
    { question: "Hobim nedir?", options: ["Kitap okumak", "Satranç", "Resim yapmak", "Yüzmek"], answer: "Satranç" },
    { question: "En sevdiğim konsol veya bilgisayar oyunu nedir?", options: ["GTA V", "Minecraft", "EA FC", "Valorant"], answer: "EA FC" },
    { question: "En sevdiğim meyve nedir?", options: ["Muz", "Çilek", "Elma", "Karpuz"], answer: "Çilek" },
    { question: "Deniz mi, havuz mu?", options: ["Deniz", "Havuz", "İkisi de", "Hiçbiri"], answer: "Deniz" },
    { question: "Geçmişimde neyi değiştirmek isterdim?", options: ["Bazı kararlarımı", "Bazı insanları", "Hiçbir şeyi", "Hepsini"], answer: "Hepsini" },
    { question: "Benim için ideal gün nasıldır?", options: ["Dışarıda gezmek", "Arkadaşlarla vakit geçirmek", "Evde sakin bir şekilde", "Seyahat etmek"], answer: "Evde sakin bir şekilde" },
    { question: "Bir arkadaşım ciddi bir hata yaptığında ne yapmasını beklerim?", options: ["Beni aramasını", "Özür dilemesini", "Hediye almasını", "Hiçbir şey yapmamasını"], answer: "Özür dilemesini" },
    { question: "Gelecekle ilgili en büyük endişem nedir?", options: ["İş hayatı", "Maddi durum", "Aile ve ilişkiler", "Eğitim"], answer: "Aile ve ilişkiler" },
    { question: "En sık kullandığım kelime nedir?", options: ["Aynen", "Olabilir", "Kesinlikle", "Neyse"], answer: "Olabilir" },
    { question: "En sevmediğim içecek nedir?", options: ["Çay", "Kahve", "Ayran", "Kola"], answer: "Kahve" },
    { question: "Kahvaltıda en sevdiğim şey nedir?", options: ["Peynir", "Zeytin", "Yumurta", "Bal"], answer: "Yumurta" },
    { question: "En sevdiğim baharat nedir?", options: ["Pul biber", "Nane", "Kekik", "Kimyon"], answer: "Kekik" }
];

// DEĞİŞKENLER
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let username = "";
let userAnswers = [];
let shuffledQuestions = [];

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");

function shuffle(items) {
    const array = [...items];

    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// TESTİ BAŞLAT
startBtn.addEventListener("click", function () {
    username = document.getElementById("username").value.trim();

    if (username.length < 2) {
        alert("Lütfen en az 2 karakterli bir isim gir.");
        return;
    }

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    shuffledQuestions = shuffle(questions);

    homeScreen.style.display = "none";
    quizScreen.style.display = "block";
    resultScreen.style.display = "none";

    showQuestion();
});

// SORUYU GÖSTER
function showQuestion() {
    selectedAnswer = null;

    const current = shuffledQuestions[currentQuestionIndex];

    questionNumber.textContent =
        "Soru " + (currentQuestionIndex + 1) + " / " + shuffledQuestions.length;

    questionText.textContent = current.question;
    answerOptions.innerHTML = "";

    shuffle(current.options).forEach(function (option) {
        const button = document.createElement("button");
        button.textContent = option;
        button.className = "option-btn answer-option";
        button.type = "button";

        button.addEventListener("click", function () {
            answerOptions.querySelectorAll("button").forEach(function (btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedAnswer = option;
            nextBtn.disabled = false;
        });

        answerOptions.appendChild(button);
    });

    nextBtn.disabled = true;
    nextBtn.textContent =
        currentQuestionIndex === shuffledQuestions.length - 1
            ? "Testi Bitir"
            : "Sonraki Soru";
}

// SONRAKİ SORU
nextBtn.addEventListener("click", function () {
    if (selectedAnswer === null) return;

    const current = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === current.answer;

    if (isCorrect) score++;

    userAnswers.push({
        question: current.question,
        selected: selectedAnswer,
        correct: current.answer,
        isCorrect: isCorrect
    });

    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// SONUÇLARI GÖSTER
async function showResult() {
    quizScreen.style.display = "none";
    resultScreen.style.display = "block";

    const total = shuffledQuestions.length;
    const wrong = total - score;
    const percentage = Math.round((score / total) * 100);

    document.getElementById("correct-count").textContent = score;
    document.getElementById("wrong-count").textContent = wrong;
    document.getElementById("success-rate").textContent = "%" + percentage;
    document.getElementById("result-text").textContent =
        username + ", " + total + " soruda " + score + " doğru yaptın!";

    const review = document.getElementById("answer-review");
    review.innerHTML = "";

    userAnswers.forEach(function (item, index) {
        const div = document.createElement("div");
        div.className = item.isCorrect
            ? "review-item correct-answer"
            : "review-item wrong-answer";

        const question = document.createElement("p");
        question.textContent = (index + 1) + ". " + item.question;

        const selected = document.createElement("p");
        selected.textContent = "Senin cevabın: " + item.selected;

        div.appendChild(question);
        div.appendChild(selected);

        if (!item.isCorrect) {
            const correct = document.createElement("p");
            correct.textContent = "Doğru cevap: " + item.correct;
            div.appendChild(correct);
        }

        review.appendChild(div);
    });

    if (!supabaseClient) {
        document.getElementById("result-text").textContent +=
            " Veritabanı bağlantısı kurulamadı.";
        return;
    }

    try {
        const { error } = await supabaseClient
            .from("leaderboard")
            .insert([{
                username: username,
                score: score,
                total_questions: total,
                percentage: percentage
            }]);

        if (error) {
            console.error("Puan kaydedilemedi:", error);
            document.getElementById("result-text").textContent +=
                " Puan kaydedilemedi.";
        } else {
            document.getElementById("result-text").textContent +=
                " Puanın başarıyla kaydedildi!";
        }

        loadLeaderboard();
    } catch (error) {
        console.error("Supabase bağlantı hatası:", error);
        document.getElementById("result-text").textContent +=
            " Bağlantı hatası oluştu.";
    }
}

// LİDERLİK TABLOSUNU YÜKLE
async function loadLeaderboard() {
    const list = document.getElementById("leaderboard-list");
    if (!list) return;

    if (!supabaseClient) {
        list.textContent = "Veritabanı bağlantısı kurulamadı.";
        return;
    }

    list.textContent = "Yükleniyor...";

    try {
        const { data, error } = await supabaseClient
            .from("leaderboard")
            .select("username, score, total_questions, percentage")
            .order("score", { ascending: false })
            .order("percentage", { ascending: false })
            .limit(10);

        if (error) {
            console.error("Liderlik tablosu hatası:", error);
            list.textContent = "Liderlik tablosu yüklenemedi.";
            return;
        }

        list.innerHTML = "";

        if (!data || data.length === 0) 
