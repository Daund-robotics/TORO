const zodiacSigns = [
    { name: "Aries", icon: "♈", range: [321, 419], reading: "A burst of cosmic energy empowers your leadership. Take the bold step you've been pondering." },
    { name: "Taurus", icon: "♉", range: [420, 520], reading: "Stability is your strength today. Trust your intuition in matters of the heart and finance." },
    { name: "Gemini", icon: "♊", range: [521, 620], reading: "Your curiosity will lead to a significant revelation. Stay open to new connections." },
    { name: "Cancer", icon: "♋", range: [621, 722], reading: "Emotional intelligence is your superpower. Nurture your inner circle tonight." },
    { name: "Leo", icon: "♌", range: [723, 822], reading: "The stars shine brightly on you. Your creativity is at its peak—let the world see you." },
    { name: "Virgo", icon: "♍", range: [823, 922], reading: "Attention to detail brings unexpected rewards. Focus on wellness and clarity today." },
    { name: "Libra", icon: "♎", range: [923, 1022], reading: "Balance is returning to your life. A harmonious relationship will bring deep peace." },
    { name: "Scorpio", icon: "♏", range: [1023, 1121], reading: "Intensity and passion guide your path. Trust the transformation happening within you." },
    { name: "Sagittarius", icon: "♐", range: [1122, 1221], reading: "Adventure calls! Expand your horizons through learning or a sudden journey." },
    { name: "Capricorn", icon: "♑", range: [1222, 119], reading: "Your hard work is finally manifesting. Ambition and patience are your best allies now." },
    { name: "Aquarius", icon: "♒", range: [120, 218], reading: "Innovation is in the air. Your unique perspective will solve a long-standing challenge." },
    { name: "Pisces", icon: "♓", range: [219, 320], reading: "Dreams are vivid and meaningful. Listen to the whispers of the universe today." }
];

const symbols = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓", "☀️", "🌙", "✨", "🪐"];

document.addEventListener('DOMContentLoaded', () => {
    initSymbols();
    initThreeJSEarth();

    const predictBtn = document.getElementById('predictBtn');
    const resetBtn = document.getElementById('resetBtn');
    const inputCard = document.querySelector('.input-card');
    const resultArea = document.getElementById('resultArea');

    predictBtn.addEventListener('click', handlePrediction);
    resetBtn.addEventListener('click', () => {
        resultArea.classList.add('hidden');
        inputCard.classList.remove('hidden');
        window.speechSynthesis.cancel();
        document.querySelector('.audio-visualizer').classList.remove('playing');
    });
});

function initSymbols() {
    const container = document.getElementById('symbols-container');
    for (let i = 0; i < 20; i++) {
        const span = document.createElement('span');
        span.className = 'symbol';
        span.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        span.style.left = Math.random() * 100 + 'vw';
        span.style.animationDelay = Math.random() * 20 + 's';
        span.style.animationDuration = (15 + Math.random() * 15) + 's';
        container.appendChild(span);
    }
}

function getZodiac(dob) {
    if (!dob) return zodiacSigns[0];
    // Split YYYY-MM-DD to get local numbers directly
    const parts = dob.split('-');
    const m = parseInt(parts[1]);
    const d = parseInt(parts[2]);
    const val = m * 100 + d;

    const sign = zodiacSigns.find(s => {
        if (s.name === "Capricorn") {
            return val >= 1222 || val <= 119;
        }
        return val >= s.range[0] && val <= s.range[1];
    });

    return sign || zodiacSigns[0];
}

async function handlePrediction() {
    const name = document.getElementById('userName').value.trim();
    const dob = document.getElementById('dob').value;

    if (!name || !dob) {
        alert("Please provide both name and date of birth.");
        return;
    }

    const zodiac = getZodiac(dob);

    // Show Loading state
    document.getElementById('predictBtn').innerText = "Consulting the Stars...";
    document.getElementById('predictBtn').disabled = true;

    try {
        const readings = await fetchDynamicReading(name, zodiac.name, dob);

        // Update UI (English)
        document.getElementById('greeting').innerText = `Hello ${name}`;
        document.getElementById('zodiacIcon').innerText = zodiac.icon;
        document.getElementById('zodiacName').innerText = zodiac.name;
        document.getElementById('predictionText').innerText = readings.en;

        const inputCard = document.querySelector('.input-card');
        const resultArea = document.getElementById('resultArea');
        inputCard.classList.add('hidden');
        resultArea.classList.remove('hidden');

        // Speech (Hindi)
        speakAstrology(readings.hi);
    } catch (error) {
        console.error("Gemini Error:", error);
        alert("The stars are clouded right now. Using ancestral knowledge instead.");
        // Fallback to static (simplified fallback for audio too)
        document.getElementById('predictionText').innerText = zodiac.reading;
        speakAstrology("सितारे अभी धुंधले हैं। लेकिन आपकी राशि की शक्ति प्रबल है।");
    } finally {
        document.getElementById('predictBtn').innerText = "Reveal My Fate";
        document.getElementById('predictBtn').disabled = false;
    }
}

async function fetchDynamicReading(name, zodiac, dob) {
    const zodiacHindi = {
        "Aries": "मेष", "Taurus": "वृषभ", "Gemini": "मिथुन", "Cancer": "कर्क",
        "Leo": "सिंह", "Virgo": "कन्या", "Libra": "तुला", "Scorpio": "वृश्चिक",
        "Sagittarius": "धनु", "Capricorn": "मकर", "Aquarius": "कुंभ", "Pisces": "मीन"
    };

    const greetings = [
        { en: `Greetings, ${name}.`, hi: `प्रणाम ${name}।` },
        { en: `Hello, ${name}.`, hi: `नमस्ते ${name}।` },
        { en: `Blessings to you, ${name}.`, hi: `ईश्वर का आशीर्वाद आप पर बना रहे, ${name}।` },
        { en: `Welcome, seeker ${name}.`, hi: `स्वागत है जिज्ञासु ${name}।` },
        { en: `Infinite light to you, ${name}.`, hi: `आपके भीतर का प्रकाश सदा चमकता रहे, ${name}।` }
    ];

    const spiritualOpeners = [
        { en: "The cosmos has called your name today.", hi: "आज ब्रह्मांड ने आपके नाम को पुकारा है।" },
        { en: "The vibrations of the universe are aligning for you.", hi: "ब्रह्मांड की तरंगें आपके पक्ष में संरेखित हो रही हैं।" },
        { en: "Close your eyes and feel the celestial energy.", hi: "अपनी आँखें बंद करें और दिव्य ऊर्जा को महसूस करें।" },
        { en: "Your soul's journey is written in the stars.", hi: "आपकी आत्मा की यात्रा सितारों में लिखी गई है।" },
        { en: "The ancient silence of space speaks to you now.", hi: "अंतरिक्ष का प्राचीन मौन अब आपसे बात कर रहा है।" }
    ];

    const cosmicIntros = [
        { en: "The celestial alignment at your moment of birth reveals a unique path.", hi: "आपके जन्म के शुभ समय पर सितारों की दिव्य स्थिति, आपके जीवन का एक अत्यंत पवित्र मार्ग प्रशस्त कर रही है।" },
        { en: "The stars whisper of a transformative phase in your journey.", hi: "ब्रह्मांड की शक्तियां आपकी जीवन यात्रा में एक बहुत ही सकारात्मक परिवर्तन का संकेत दे रही हैं।" },
        { en: `As the heavens shift, your ${zodiac} energy is resonating with a rare frequency.`, hi: `जैसे-जैसे आकाश मंडल में ग्रहों की चाल बदल रही है, आपकी ${zodiacHindi[zodiac]} राशि की ऊर्जा एक अद्भुत शक्ति के साथ गूँज रही है।` },
        { en: "The ancient wisdom of the constellations shines upon you.", hi: "नक्षत्रों का प्राचीन और पवित्र ज्ञान आज आपके जीवन को प्रकाशमय कर रहा है।" },
        { en: "A rare cosmic door is opening for your spirit.", hi: "आपकी आत्मा के लिए एक दुर्लभ ब्रह्मांडीय द्वार खुल रहा है।" },
        { en: "The geometry of the heavens is forming a pattern of destiny.", hi: "आकाश की ज्यामिति नियति का एक नया पैटर्न बना रही है।" }
    ];

    const planetaryInfluences = [
        { en: "Mars enters your sector of drive, igniting a passion you haven't felt in years.", hi: "मंगल देव आपकी ऊर्जा के केंद्र में प्रवेश कर रहे हैं, जो आपके भीतर एक नया जुनून भर देंगे।" },
        { en: "Venus casts a soft, golden glow over your emotional landscape, suggesting new beginnings in love.", hi: "शुक्र देव आपके भावनात्मक जीवन पर अपनी सुनहरी कृपा बरसा रहे हैं, जो प्रेम में नई शुरुआत का आशीर्वाद देते हैं।" },
        { en: "Jupiter's transit through your house of expansion promises a windfall of intellectual growth.", hi: "बृहस्पति देव का गोचर आपके ज्ञान को बढ़ा रहा है, जो आपके बौद्धिक विकास में असीम वृद्धि लाएगा।" },
        { en: "Saturn's steady hand provides the discipline you need to manifest your long-term dreams.", hi: "शनि देव की कृपा आपको वह अनुशासन प्रदान कर रही है, जिससे आप अपने सपनों को साकार करेंगे।" },
        { en: "Mercury stationing direct brings long-awaited clarity to a complex communication issue.", hi: "बुध देव की अनुकूलता से आपके जीवन में स्पष्टता आएगी और रुके हुए कार्यों में गति प्राप्त होगी।" },
        { en: "Neptune's ethereal influence heightens your intuition, allowing you to see beyond the veil.", hi: "नेपच्यून का दिव्य प्रभाव आपकी अंतर्दृष्टि को जागृत कर रहा है, जिससे आप भविष्य को समझ पाएंगे।" },
        { en: "The Sun balances your inner core, bringing a renewed sense of confidence.", hi: "सूर्य देव आपके आंतरिक केंद्र को संतुलित कर रहे हैं, जिससे आत्मविश्वास में वृद्धि होगी।" },
        { en: "The Moon's gentle transit soothes your spirit, healing old emotional wounds.", hi: "चंद्रमा का सौम्य गोचर आपकी आत्मा को शांति दे रहा है और पुराने घावों को भर रहा है।" }
    ];

    const zodiacSpecials = [
        { en: `Typical of a ${zodiac}, your natural resilience will be your greatest asset this week.`, hi: `${zodiacHindi[zodiac]} राशि के जातक होने के नाते, आपकी आंतरिक शक्ति ही इस समय आपकी सबसे बड़ी जीत बनेगी।` },
        { en: `Channel your ${zodiac} creativity to solve a problem that has been puzzling your peers.`, hi: `अपनी ${zodiacHindi[zodiac]} रचनात्मक कला का उपयोग करें, आप बड़ी समस्या का समाधान निकाल लेंगे।` },
        { en: `Your ${zodiac} charm is particularly potent today—use it to build meaningful bridges.`, hi: `आज आपकी ${zodiacHindi[zodiac]} राशि का आकर्षण बहुत प्रभावशाली है, इसका उपयोग दूसरों की मदद के लिए करें।` },
        { en: `The universe rewards your ${zodiac} loyalty; expect a surprise from a distant friend.`, hi: `ईश्वर आपकी ${zodiacHindi[zodiac]} निष्ठा का फल आपको शीघ्र ही देंगे, किसी पुराने मित्र से शुभ समाचार मिलेगा।` },
        { en: `Your ${zodiac} intuition is at its peak; do not ignore the voice within.`, hi: `आपकी ${zodiacHindi[zodiac]} अंतर्दृष्टि अपने चरम पर है, अपने भीतर की आवाज को अनसुना न करें।` },
        { en: `The boldness of ${zodiac} will lead you to victory in an upcoming challenge.`, hi: `${zodiacHindi[zodiac]} राशि का साहस आपको आने वाली चुनौती में जीत दिलाएगा।` }
    ];

    const lifeAspects = [
        { en: "In your career, a bold move will yield unexpected rewards. Trust your gut.", hi: "अपने कर्म क्षेत्र में एक साहसी कदम उठाएं, आपको अप्रत्याशित सफलता प्राप्त होगी।" },
        { en: "Heart matters are taking center stage; nurture your vulnerability for deeper connections.", hi: "आज प्रेम और करुणा को अपने हृदय में स्थान दें, इससे आपके संबंध और भी गहरे होंगे।" },
        { en: "Financial stability is within reach if you maintain your current focus and discipline.", hi: "यदि आप अपने मार्ग पर अनुशासित रहते हैं, तो समृद्धि आपके द्वार पर दस्तक देने वाली है।" },
        { en: "Health and vitality are your focus today—the stars suggest a return to ancestral wellness practices.", hi: "आज अपने स्वास्थ्य पर ध्यान दें, योग के माध्यम से आप असीम शांति प्राप्त करेंगे।" },
        { en: "A long-lost project will find new life under this week's encouraging energy.", hi: "एक पुराना प्रोजेक्ट इस सप्ताह की ऊर्जा के तहत नया जीवन पाएगा।" },
        { en: "Travel or a new environment is calling you; seek wisdom in the unknown.", hi: "कोई नई जगह आपको बुला रही है, अज्ञात में ज्ञान की तलाश करें।" }
    ];

    const finalClosings = [
        { en: "Stay vigilant and trust the cosmic flow.", hi: "हमेशा सकारात्मक रहें और ब्रह्मांड के विधान पर पूर्ण विश्वास रखें।" },
        { en: "The universe is conspiring in your favor.", hi: "संपूर्ण सृष्टि आपकी सफलता के लिए काम कर रही है, बस कर्म करते रहें।" },
        { en: "Your destiny is yours to command.", hi: "आप स्वयं अपने भाग्य के निर्माता हैं, अपनी शक्ति को पहचानें।" },
        { en: "Walk with courage, for the stars guide your every step.", hi: "साहस के साथ आगे बढ़ें, क्योंकि सितारे हर पल आपका मार्गदर्शन कर रहे हैं।" },
        { en: "Infinite peace awaits those who listen to the silence.", hi: "अनंत शांति उनका इंतजार करती है जो मौन को सुनते हैं।" },
        { en: "The light in you is the same light that shines in the furthest galaxies.", hi: "आपमें वही प्रकाश है जो दूर की आकाशगंगाओं में चमकता है।" }
    ];

    const g = Math.floor(Math.random() * greetings.length);
    const o = Math.floor(Math.random() * spiritualOpeners.length);
    const i = Math.floor(Math.random() * cosmicIntros.length);
    const p = Math.floor(Math.random() * planetaryInfluences.length);
    const s = Math.floor(Math.random() * zodiacSpecials.length);
    const a = Math.floor(Math.random() * lifeAspects.length);
    const c = Math.floor(Math.random() * finalClosings.length);

    // Adding more pauses (commas) for smoother TTS cadence in Hindi
    const hindiReading = `${greetings[g].hi} ... ${spiritualOpeners[o].hi}, ${cosmicIntros[i].hi}, ${planetaryInfluences[p].hi}, ${zodiacSpecials[s].hi}, ${lifeAspects[a].hi}, ${finalClosings[c].hi}`;

    return {
        en: `${greetings[g].en} ${spiritualOpeners[o].en} ${cosmicIntros[i].en} ${planetaryInfluences[p].en} ${zodiacSpecials[s].en} ${lifeAspects[a].en} ${finalClosings[c].en}`,
        hi: hindiReading
    };
}

class CosmicDrone {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.oscillators = [];
    }

    init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.connect(this.ctx.destination);
        this.masterGain.gain.value = 0;
    }

    start() {
        this.init();
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const freqs = [136.1, 172.06, 210.42]; // Om, Earth, Moon frequencies
        this.oscillators = freqs.map(f => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = f;
            g.gain.value = 0.05;
            osc.connect(g);
            g.connect(this.masterGain);
            osc.start();
            return { osc, g };
        });

        this.masterGain.gain.setTargetAtTime(0.2, this.ctx.currentTime, 1);
    }

    stop() {
        if (!this.masterGain) return;
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 1);
        setTimeout(() => {
            this.oscillators.forEach(o => o.osc.stop());
            this.oscillators = [];
        }, 2000);
    }
}

const drone = new CosmicDrone();

function speakAstrology(hindiText) {
    window.speechSynthesis.cancel(); // Stop current speech
    drone.start(); // Start spiritual background

    const utterance = new SpeechSynthesisUtterance(hindiText);
    utterance.lang = 'hi-IN'; // Set language to Hindi

    // Try to find a Hindi female voice
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(voice =>
        (voice.lang === 'hi-IN' || voice.name.includes('Hindi') || voice.name.includes('India'))
        && (voice.name.includes('Female') || voice.name.includes('Google') || voice.name.includes('Kalpana'))
    ) || voices.find(voice => voice.lang === 'hi-IN'); // Fallback to any Hindi voice

    if (hindiVoice) utterance.voice = hindiVoice;

    utterance.pitch = 0.95; // Slightly lower for a more grounded, human spiritual feel
    utterance.rate = 0.8;  // Slower for dramatic and spiritual effect

    utterance.onstart = () => {
        document.querySelector('.audio-visualizer').classList.add('playing');
    };

    utterance.onend = () => {
        document.querySelector('.audio-visualizer').classList.remove('playing');
        drone.stop(); // Stop background
    };

    window.speechSynthesis.speak(utterance);
}

// Ensure voices are loaded
window.speechSynthesis.onvoiceschanged = () => {
    console.log("Voices loaded:", window.speechSynthesis.getVoices().length);
};

function initThreeJSEarth() {
    const container = document.getElementById('earth-canvas-container');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(600, 600);
    container.appendChild(renderer.domElement);

    // Earth Geometry
    const geometry = new THREE.SphereGeometry(2, 64, 64);

    // Simple Material with texture-like gradient
    const material = new THREE.MeshPhongMaterial({
        color: 0x156289,
        emissive: 0x072534,
        side: THREE.DoubleSide,
        flatShading: false,
        shininess: 100
    });

    const earth = new THREE.Mesh(geometry, material);
    scene.add(earth);

    // Wireframe for "Cosmic" feel
    const wireframe = new THREE.Mesh(
        geometry,
        new THREE.MeshBasicMaterial({ color: 0xffcc00, wireframe: true, transparent: true, opacity: 0.1 })
    );
    scene.add(wireframe);

    // Lights
    const light = new THREE.PointLight(0xffffff, 1, 100);
    light.position.set(5, 5, 5);
    scene.add(light);

    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    camera.position.z = 4;

    function animate() {
        requestAnimationFrame(animate);
        earth.rotation.y += 0.005;
        wireframe.rotation.y += 0.005;
        renderer.render(scene, camera);
    }
    animate();
}
