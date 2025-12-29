let level = 0;

const levels = [

/* المرحلة 1 – أمام الحائط */
{
    faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/faried%20speek.mp4",
    voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20front%20in%20woll.mp3",
    correct: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20front%20in%20woll.png",
    wrong: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20woll.png"
},

/* المرحلة 2 – أمام الشجرة */
{
    faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
    voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20In%20front%20tree.mp3",
    correct: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20In%20front%20tree.png",
    wrong: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20tree.png"
},

/* المرحلة 3 – أمام الكرسي */
{
    faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
    voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20front%20in%20chair.mp3",
    correct: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/boy%20front%20in%20chair.png",
    wrong: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20chir.png"
},

/* المرحلة 4 – القطة أمام الزهرة */
{
    faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
    voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/cat%20in%20front%20flower.mp3",
    correct: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/cat%20in%20front%20flower.png",
    wrong: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/cat%20back%20flower.png"
}

];

/* بدء اللعبة */
function startGame() {
    level = 0;
    showScreen("gameScreen");
    loadLevel();
}

/* تحميل المرحلة */
function loadLevel() {
    const data = levels[level];

    const fariedVideo = document.getElementById("fariedVideo");
    const audio = document.getElementById("instructionAudio");

    fariedVideo.src = data.faried;
    fariedVideo.play();

    audio.src = data.voice;
    audio.play();

    const correctImg = document.getElementById("correctImg");
    const wrongImg = document.getElementById("wrongImg");

    correctImg.src = data.correct;
    wrongImg.src = data.wrong;

    correctImg.onclick = correctAnswer;
    wrongImg.onclick = wrongAnswer;
}

/* إجابة صحيحة */
function correctAnswer() {
    showScreen("rewardScreen");

    document.getElementById("rewardVideo").src =
        "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/fareed%20clab.mp4";

    document.getElementById("rewardAudio").src =
        "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/clab.mp3";

    setTimeout(() => {
        level++;
        if (level < levels.length) {
            showScreen("gameScreen");
            loadLevel();
        } else {
            showScreen("endScreen");
        }
    }, 3000);
}

/* إجابة خاطئة */
function wrongAnswer() {
    document.body.classList.add("flash", "shake");

    const retryVideo = document.createElement("video");
    retryVideo.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/faried%20speek%20agian.mp4";
    retryVideo.autoplay = true;
    retryVideo.style.display = "none";
    document.body.appendChild(retryVideo);

    new Audio("https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/aging.mp3").play();

    setTimeout(() => {
        document.body.classList.remove("flash", "shake");
        retryVideo.remove();
    }, 600);
}

/* التحكم في الشاشات */
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* زر الخروج */
function exitGame() {
    window.location.reload();
}
