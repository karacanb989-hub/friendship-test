
const SUPABASE_URL = "https://njkkitvrbhjopofcscxf.supabase.co";
const SUPABASE_KEY = "sb_publishable_3lINMdcMmQXZtDQz-w_CUQ_pEj9rzyK";

let supabaseClient = null;

if (window.supabase) {
    supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );
}

// SORULAR
const questions = [
    { question: "En sevdiğim renk nedir?", options: ["Mavi", "Siyah", "Kırmızı", "Yeşil"], answer: "Siyah" },
    { question: "En sevdiğim yemek nedir?", options: ["Hamburger", "Pizza", "Lazanya", "Mantı"], answer: "Lazanya" },
    { question: "En sevdiğim içecek nedir?", options: ["Ayran", "Kola", "Kahve", "Soğuk çay"], answer: "Kola" },
    { question: "En sevdiğim mevsim hangisidir?", options: ["Kış", "İlkbahar", "Yaz", "Sonbahar"], answer: "Yaz" },
    { question: "En sevdiğim müzik türü nedir?", options: ["Rock", "Rap", "Pop", "Caz"], answer: "Pop" },
    { question: "Sabah insanı mıyım, gece insanı mı?", options: ["Gece insanı", "Sabah insanı"], answer: "Sabah insanı" },
    { question: "Tatilde denizi mi, havuzu mu tercih ederim?", options: ["Havuz", "Deniz"], answer: "Deniz" },
    { question: "En büyük korkum nedir?", options: ["Karanlık", "Böcekler", "Yükseklik", "Yalnız kalmak"], answer: "Yükseklik" },
    { question: "Boş zamanlarımda en çok ne yaparım?", options: ["Film izlemek", "Kitap okumak", "Satranç", "Video oyunu oynamak"], answer: "Satranç" },
    { question: "Bir günlüğüne hangi ülkeye gitmek isterim?", options: ["İtalya", "Almanya", "Romanya", "Japonya"], answer: "Romanya" },
    { question: "Bir tartışmada benim için hangisi daha önemlidir?", options: ["Haklı çıkmak", "Anlaşılmak", "Karşı tarafı ikna etmek", "Konuyu kapatmak"], answer: "Haklı çıkmak" },
    { question: "Bir insandan en hızlı soğuma sebebim ne olabilir?", options: ["İkiyüzlülük", "İlgisizlik", "Sürekli yalan söylemesi", "Kendini üstün görmesi"], answer: "Kendini üstün görmesi" },
    { question: "Hayatımda değiştirmek istediğim en belirgin özelliğim hangisi?", options: ["Fazla düşünmek", "Çabuk sinirlenmek", "Alıngan olmak", "Ertelemek"], answer: "Alıngan olmak" },
    { question: "Bir konuda başarısız olursam genellikle nasıl davranırım?", options: ["Tekrar denerim", "Bir süre uzaklaşırım", "Kendime kızarım", "Başka bir yol ararım"], answer: "Bir süre uzaklaşırım" },
    { question: "Benim için ideal bir gün nasıl geçer?", options: ["Arkadaşlarla dışarıda", "Evde sakin bir şekilde", "Yeni bir yer keşfederek", "Plansız ve spontane"], answer: "Evde sakin bir şekilde" },
    { question: "İnsanlarda en çok hangi özelliğe değer veririm?", options: ["Sadakat", "Dürüstlük", "Mizah anlayışı", "Zekâ"], answer: "Sadakat" },
    { question: "Geçmişe dönme şansım olsa neyi değiştirmek isterdim?", options: ["Verdiğim bir kararı", "Kaçırdığım bir fırsatı", "Tanıdığım bir insanı", "Hepsini"], answer: "Hepsini" },
    { question: "Beni en iyi hangi cümle anlatır?", options: ["Dışarıdan sakin, içeriden karmaşık", "Fazla düşünen, az konuşan", "Duygularını belli etmeyen", "Her şeyi kafasına takan"], answer: "Her şeyi kafasına takan" },
    { question: "Bir arkadaşım bana ciddi bir hata yaptığında ne beklerim?", options: ["Özür dilemesini", "Hatasını telafi etmesini", "Açıkça dürüst olmasını", "Bir daha tekrarlamamasını"], answer: "Özür dilemesini" },
    { question: "Gelecekle ilgili beni en çok düşündüren konu hangisidir?", options: ["Meslek ve kariyer", "Maddi özgürlük", "Aile ve ilişkiler", "Hayatta istediğim yere gelememek"], answer: "Aile ve ilişkiler" }
];

// KARIŞTIRMA FONKSİYONU
function shuffle(items) {
    const result = items.slice();

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = result[i];
        result[i] = result[j];
        result[j] = temp;
    }

    return result;
}

const shuffledQuestions = shuffle(questions);

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let username = "";
let userAnswers = [];

// HTML ELEMANLARI
const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");

// TESTİ BAŞLAT
startButton.addEventListener("click", function() {
    username = document.getElementById("username").value.trim();

    if (username.length < 2) {
        alert("Lütfen en az 2 karakterli bir isim gir!");
        return;
    }

    homeScreen.style.display = "none";
    quizScreen.style.display = "block";

    showQuestion();
});

// SORUYU GÖSTER
function showQuestion() {
    selectedAnswer = null;
    nextButton.disabled = true;

    const current = shuffledQuestions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Soru " + (currentQuestion + 1) + " / " + shuffledQuestions.length;

    document.getElementById("question-text").textContent =
        current.question;

    const optionsContainer = document.getElementById("answer-options");
    optionsContainer.innerHTML = "";

    const shuffledOptions = shuffle(current.options);

    shuffledOptions.forEach(function(option) {
        const button = document.createElement("button");
        button.textContent = option;

        button.addEventListener("click", function() {
            selectedAnswer = option;

            optionsContainer.querySelectorAll("button").forEach(function(btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            nextButton.disabled = false;
        });

        optionsContainer.appendChild(button);
    });
}

// SONRAKİ SORU
nextButton.addEventListener("click", function() {
    if (selectedAnswer === null) return;

    const current = shuffledQuestions[currentQuestion];

    userAnswers.push({
        question: current.question,
        selected: selectedAnswer,
        correct: current.answer,
        isCorrect: selectedAnswer === current.answer
    });

    if (selectedAnswer === current.answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// SONUÇLARI GÖSTER VE KAYDET
async function showResult() {
    quizScreen.style.display = "none";
    resultScreen.style.display = "block";

    const wrong = shuffledQuestions.length - score;
    const percentage = Math.round(
        (score / shuffledQuestions.length) * 100
    );

    document.getElementById("result-text").textContent =
        username + ", testin tamamlandı!";

    document.getElementById("correct-count").textContent = score;
    document.getElementById("wrong-count").textContent = wrong;
    document.getElementById("success-rate").textContent =
        "%" + percentage;

    const review = document.getElementById("answer-review");
    review.innerHTML = "";

    userAnswers.forEach(function(item, index) {
        const answerBox = document.createElement("div");
        answerBox.className = "answer-box";

        const question = document.createElement("h4");
        question.textContent = (index + 1) + ". " + item.question;

        const userAnswer = document.createElement("p");
        userAnswer.textContent = "Senin cevabın: " + item.selected;

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent = item.isCorrect
            ? "Doğru cevap!"
            : "Doğru cevap: " + item.correct;

        answerBox.appendChild(question);
        answerBox.appendChild(userAnswer);
        answerBox.appendChild(correctAnswer);

        review.appendChild(answerBox);
    });

    let saveMessage = document.getElementById("save-message");

    if (!saveMessage) {
        saveMessage = document.createElement("p");
        saveMessage.id = "save-message";
        document.getElementById("result-text").after(saveMessage);
    }

    if (!supabaseClient) {
        saveMessage.textContent = "Veritabanı bağlantısı kurulamadı.";
        return;
    }

    saveMessage.textContent = "Puanın kaydediliyor...";

    try {
        const { error } = await supabaseClient
            .from("leaderboard")
            .insert([{
                username: username,
                score: score,
                total_questions: shuffledQuestions.length,
                percentage: percentage
            }]);

        if (error) {
            console.error("Supabase kayıt hatası:", error);
            saveMessage.textContent = "Puan kaydedilemedi: " + error.message;
        } else {
            saveMessage.textContent = "Puanın başarıyla kaydedildi!";
        }

    } catch (error) {
        console.error("Bağlantı hatası:", error);
        saveMessage.textContent = "Bağlantı hatası oluştu.";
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
            list.textContent = "Hata: " + error.message;
            return;
        }

        list.innerHTML = "";

        if (!data || data.length === 0) {
            list.textContent = "Henüz katılımcı yok.";
            return;
        }

        data.forEach(function(item, index) {
            const row = document.createElement("div");
            row.className = "leaderboard-row";

            const rank = document.createElement("span");
            rank.className = "leaderboard-rank";
            rank.textContent = (index + 1) + ".";

            const name = document.createElement("span");
            name.className = "leaderboard-name";
            name.textContent = item.username;

            const points = document.createElement("span");
            points.className = "leaderboard-points";
            points.textContent =
                item.score + "/" + item.total_questions +
                " (%" + item.percentage + ")";

            row.appendChild(rank);
            row.appendChild(name);
            row.appendChild(points);

            list.appendChild(row);
        });

    } catch (error) {
        console.error("Liderlik tablosu bağlantı hatası:", error);
        list.textContent = "Bağlantı hatası oluştu.";
    }
}

// SAYFA AÇILDIĞINDA LİDERLİK TABLOSUNU YÜKLE
loadLeaderboard();

// YENİLE BUTONU
const refreshButton = document.getElementById("refresh-leaderboard");

if (refreshButton) {
    refreshButton.addEventListener("click", loadLeaderboard);
}
