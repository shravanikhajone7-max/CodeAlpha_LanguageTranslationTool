# 🌍 VaniSphere — Global Text, Voice & Document Translator

🔗 **Live Demo: https://vanisphere-web.onrender.com/

**CodeAlpha Internship Task 1 — Language Translation Tool**

VaniSphere is an interactive web-based language translation platform featuring a **3D Earth Globe**, **Country Language Explorer**, and multi-mode translation across **Text**, **Voice**, and **Documents** (`.txt`, `.pdf`, `.docx`).

---

## ✨ Key Features

- **Interactive 3D Globe:** Explore countries worldwide using a 3D Earth (`globe.gl`) and click any country to view its regional languages and description.
- **Text Translator:** Translate text between 12 major Indian and international languages with language swap, character counter, copy-to-clipboard, and **Text-to-Speech (Listen)** support.
- **Voice Translator:** Speak directly into your microphone using Web Speech API to get instant translated text and spoken audio output.
- **Document Translator:** Upload `.txt`, `.pdf`, or `.docx` files to extract and translate content via a FastAPI backend, with one-click download of the translated result.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Globe.gl, Web Speech API
- **Backend:** Python, FastAPI, Uvicorn
- **Translation & Parsing:** `deep-translator`, `pypdf`, `python-docx`, MyMemory Translation API
- **Deployment:** Render (Static Site for Frontend + Web Service for Backend)

---

## 🌐 Supported Languages

English • Hindi • Marathi • Bengali • Gujarati • Tamil • Telugu • French • German • Spanish • Japanese • Chinese

---

## 📁 Project Structure

```text
CodeAlpha_LanguageTranslationTool/
├── frontend/
│   ├── index.html      # Main web interface & 3D Globe
│   ├── style.css       # Styling and responsive layout
│   └── script.js       # Globe, Text/Voice/Document translation logic
├── backend/
│   └── main.py         # FastAPI backend for document translation
├── requirements.txt    # Python dependencies
└── README.md
