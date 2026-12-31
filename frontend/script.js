/* global Globe */

// Live Render Backend URL
const API_BASE_URL = "https://vanisphere.onrender.com";

// 1. Country & Language Data
const countryLanguages = {
    "India": {
        languages: ["Hindi", "English", "Marathi", "Bengali", "Tamil", "Telugu", "Gujarati", "Punjabi"],
        description: "India is a country with many languages and cultures."
    },
    "United States of America": {
        languages: ["English", "Spanish"],
        description: "The United States has people from many linguistic backgrounds."
    },
    "United Kingdom": {
        languages: ["English", "Welsh", "Scottish Gaelic"],
        description: "English is the main language spoken in the United Kingdom."
    },
    "France": {
        languages: ["French"],
        description: "French is the official language of France."
    },
    "Germany": {
        languages: ["German"],
        description: "German is the main language spoken in Germany."
    },
    "Japan": {
        languages: ["Japanese"],
        description: "Japanese is the primary language of Japan."
    },
    "China": {
        languages: ["Mandarin Chinese", "Cantonese"],
        description: "China has many regional languages."
    },
    "Brazil": {
        languages: ["Portuguese"],
        description: "Portuguese is the official language of Brazil."
    },
    "Russia": {
        languages: ["Russian"],
        description: "Russian is the official language of Russia."
    },
    "Spain": {
        languages: ["Spanish", "Catalan", "Basque", "Galician"],
        description: "Spain has several regional languages."
    }
};

// 2. Interactive 3D Globe
const globeElement = document.getElementById("globe");

if (globeElement && typeof Globe !== "undefined") {
    const globe = Globe()(globeElement)
        .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
        .backgroundColor("rgba(0,0,0,0)")
        .showAtmosphere(true)
        .atmosphereColor("#28E4ED")
        .atmosphereAltitude(0.18)
        .polygonAltitude(0.012)
        .polygonCapColor(() => "rgba(40,228,237,0.15)")
        .polygonSideColor(() => "rgba(40,228,237,0.08)")
        .polygonStrokeColor(() => "#68F5A5")
        .polygonLabel(country => {
            const name = country.properties.ADMIN || country.properties.name;
            return `<div style="background: rgba(5, 8, 17, 0.85); color: #68F5A5; padding: 6px 12px; border: 1px solid #28E4ED; border-radius: 8px; font-weight: bold;">${name}</div>`;
        })
        .onPolygonClick(country => {
            const countryName = country.properties.ADMIN || country.properties.name;
            showCountryDetails(countryName);
        });

    function resizeGlobe() {
        globe.width(globeElement.clientWidth);
        globe.height(globeElement.clientHeight);
    }

    resizeGlobe();
    window.addEventListener("resize", resizeGlobe);
    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.5;

    fetch("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson")
        .then(res => res.json())
        .then(data => globe.polygonsData(data.features))
        .catch(err => console.error("Globe error:", err));
}

// 3. Country Details
function showCountryDetails(countryName) {
    const selectedCountry = document.getElementById("selectedCountry");
    const countryDescription = document.getElementById("countryDescription");
    const languageList = document.getElementById("languageList");
    if (!selectedCountry || !countryDescription || !languageList) return;

    selectedCountry.textContent = countryName;
    const countryData = countryLanguages[countryName];

    if (countryData) {
        countryDescription.textContent = countryData.description;
        languageList.innerHTML = "";
        countryData.languages.forEach(language => {
            const tag = document.createElement("span");
            tag.className = "language-tag";
            tag.textContent = language;
            languageList.appendChild(tag);
        });
    } else {
        countryDescription.textContent = "Explore the languages and culture of " + countryName + ".";
        languageList.innerHTML = "<span class='language-tag'>Language information coming soon</span>";
    }
}

// 4. Mode Switching
function showMode(mode) {
    const sections = {
        text: document.getElementById("textTranslator"),
        voice: document.getElementById("voiceTranslator"),
        document: document.getElementById("documentTranslator")
    };
    const buttons = {
        text: document.getElementById("textModeBtn"),
        voice: document.getElementById("voiceModeBtn"),
        document: document.getElementById("documentModeBtn")
    };

    Object.values(sections).forEach(s => { if (s) s.hidden = true; });
    Object.values(buttons).forEach(b => { if (b) b.classList.remove("active"); });

    if (sections[mode]) sections[mode].hidden = false;
    if (buttons[mode]) buttons[mode].classList.add("active");
}

// 5. Languages
const languages = [
    { name: "English", code: "en" },
    { name: "Hindi", code: "hi" },
    { name: "Marathi", code: "mr" },
    { name: "Bengali", code: "bn" },
    { name: "Gujarati", code: "gu" },
    { name: "Tamil", code: "ta" },
    { name: "Telugu", code: "te" },
    { name: "French", code: "fr" },
    { name: "German", code: "de" },
    { name: "Spanish", code: "es" },
    { name: "Japanese", code: "ja" },
    { name: "Chinese", code: "zh-CN" }
];

const voiceLangMap = {
    en: "en-IN", hi: "hi-IN", mr: "mr-IN", gu: "gu-IN",
    bn: "bn-IN", ta: "ta-IN", te: "te-IN", fr: "fr-FR",
    de: "de-DE", es: "es-ES", ja: "ja-JP", "zh-CN": "zh-CN"
};

function loadLanguages() {
    const dropdownIds = [
        "sourceLanguage", "targetLanguage",
        "voiceSourceLanguage", "voiceTargetLanguage",
        "docSourceLanguage", "docTargetLanguage"
    ];

    dropdownIds.forEach(id => {
        const dropdown = document.getElementById(id);
        if (!dropdown) return;
        dropdown.innerHTML = "";
        languages.forEach(lang => {
            const option = document.createElement("option");
            option.value = lang.code;
            option.textContent = lang.name;
            dropdown.appendChild(option);
        });
    });

    const defaults = [
        ["sourceLanguage", "en"], ["targetLanguage", "hi"],
        ["voiceSourceLanguage", "en"], ["voiceTargetLanguage", "hi"],
        ["docSourceLanguage", "en"], ["docTargetLanguage", "hi"]
    ];
    defaults.forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (el) el.value = value;
    });
}
loadLanguages();

// 6. Text Translation
async function translateText(text, source, target) {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Translation service is unavailable.");
    const data = await response.json();
    if (data.responseStatus !== 200) throw new Error("Translation failed. Please try again.");
    return data.responseData.translatedText;
}

const translateButton = document.getElementById("translateButton");
if (translateButton) {
    translateButton.addEventListener("click", async () => {
        const input = document.getElementById("inputText").value.trim();
        const output = document.getElementById("translatedText");
        const message = document.getElementById("translationMessage");
        const source = document.getElementById("sourceLanguage").value;
        const target = document.getElementById("targetLanguage").value;

        if (!input) { message.textContent = "Please enter some text first."; return; }
        if (source === target) { message.textContent = "Select two different languages."; return; }

        message.textContent = "Translating...";
        try {
            output.value = await translateText(input, source, target);
            message.textContent = "Translation completed successfully!";
        } catch (err) {
            message.textContent = err.message;
        }
    });
}

// 7. Swap, Count, Clear, Copy, Speak
document.getElementById("swapButton")?.addEventListener("click", () => {
    const s = document.getElementById("sourceLanguage");
    const t = document.getElementById("targetLanguage");
    [s.value, t.value] = [t.value, s.value];

    const i = document.getElementById("inputText");
    const o = document.getElementById("translatedText");
    [i.value, o.value] = [o.value, i.value];
});

const inputTextArea = document.getElementById("inputText");
inputTextArea?.addEventListener("input", () => {
    document.getElementById("inputCount").textContent = `${inputTextArea.value.length} / 5000`;
});

document.getElementById("clearButton")?.addEventListener("click", () => {
    document.getElementById("inputText").value = "";
    document.getElementById("translatedText").value = "";
    document.getElementById("inputCount").textContent = "0 / 5000";
    document.getElementById("translationMessage").textContent = "";
});

const copyButton = document.getElementById("copyButton");
copyButton?.addEventListener("click", async () => {
    const text = document.getElementById("translatedText").value;
    if (!text) return;
    try {
        await navigator.clipboard.writeText(text);
        copyButton.textContent = "Copied!";
    } catch {
        document.getElementById("translationMessage").textContent = "Unable to copy manually.";
    }
    setTimeout(() => (copyButton.textContent = "Copy"), 1500);
});

document.getElementById("speakButton")?.addEventListener("click", () => {
    const text = document.getElementById("translatedText").value.trim();
    const lang = document.getElementById("targetLanguage").value;
    const message = document.getElementById("translationMessage");
    if (!text) { message.textContent = "Pehle kuch text translate karo."; return; }
    if (!("speechSynthesis" in window)) { message.textContent = "Browser TTS support nahi karta."; return; }

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = voiceLangMap[lang] || lang;
    speech.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
    message.textContent = "Speaking translated text...";
});

// 8. Voice Translation
const startVoiceButton = document.getElementById("startVoiceButton");
if (startVoiceButton) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        startVoiceButton.disabled = true;
        document.getElementById("voiceMessage").textContent = "Voice recognition requires Chrome.";
    } else {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        startVoiceButton.addEventListener("click", () => {
            const src = document.getElementById("voiceSourceLanguage").value;
            recognition.lang = voiceLangMap[src] || src;
            recognition.start();
            document.getElementById("voiceMessage").textContent = "Listening... Please speak now.";
        });

        recognition.onresult = async event => {
            const spokenText = event.results[0][0].transcript;
            const message = document.getElementById("voiceMessage");
            const output = document.getElementById("voiceResult");
            message.textContent = "Translating...";
            try {
                const src = document.getElementById("voiceSourceLanguage").value;
                const tgt = document.getElementById("voiceTargetLanguage").value;
                const result = await translateText(spokenText, src, tgt);
                output.value = result;
                message.textContent = "Voice translation completed!";
                const speech = new SpeechSynthesisUtterance(result);
                speech.lang = voiceLangMap[tgt] || tgt;
                window.speechSynthesis.cancel();
                window.speechSynthesis.speak(speech);
            } catch (err) {
                message.textContent = err.message;
            }
        };

        recognition.onerror = () => {
            document.getElementById("voiceMessage").textContent = "Voice recognition failed. Please try again.";
        };
    }
}

// 9. Document Upload & Translation
const documentFile = document.getElementById("documentFile");
documentFile?.addEventListener("change", () => {
    const file = documentFile.files[0];
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    if (!["txt", "pdf", "docx"].includes(ext)) {
        document.getElementById("fileDetails").textContent = "Upload only TXT, PDF or DOCX files.";
        documentFile.value = "";
        return;
    }
    document.getElementById("fileDetails").textContent = `Selected: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`;
});

document.getElementById("documentTranslateButton")?.addEventListener("click", async () => {
    const file = documentFile.files[0];
    const message = document.getElementById("documentMessage");
    const output = document.getElementById("documentTranslatedText");
    const resultBox = document.getElementById("documentResult");

    if (!file) { message.textContent = "Please upload a document first."; return; }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("source_lang", document.getElementById("docSourceLanguage").value);
    formData.append("target_lang", document.getElementById("docTargetLanguage").value);

    message.textContent = "Translating document... (first request may take ~30 sec)";
    try {
        const response = await fetch(`${API_BASE_URL}/translate-document`, {
            method: "POST",
            body: formData
        });
        const data = await response.json();
        if (!response.ok || data.error || !data.translated_text) {
            message.textContent = data.error || "Document translation failed. Please try again.";
            return;
        }
        output.value = data.translated_text;
        if (resultBox) resultBox.hidden = false;
        message.textContent = "Document translated successfully!";
    } catch {
        message.textContent = "Backend server is waking up. Please wait 30 seconds and try again.";
    }
});

// 10. Download Translated Document
document.getElementById("downloadDocumentButton")?.addEventListener("click", () => {
    const text = document.getElementById("documentTranslatedText").value;
    if (!text) { document.getElementById("documentMessage").textContent = "Please translate a document first."; return; }
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "translated-document.txt";
    link.click();
    URL.revokeObjectURL(link.href);
});

console.log("VaniSphere website is ready!");
