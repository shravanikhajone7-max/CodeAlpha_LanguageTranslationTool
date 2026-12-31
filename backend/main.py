from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from deep_translator import GoogleTranslator
from pypdf import PdfReader
from docx import Document
import io

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"status": "VaniSphere API is running"}

@app.post("/translate-document")
async def translate_document(
    file: UploadFile = File(...),
    target_lang: str = Form("hi"),
    source_lang: str = Form("auto"),
):
    try:
        content = await file.read()
        extracted_text = ""

        if file.filename.endswith(".txt"):
            extracted_text = content.decode("utf-8", errors="ignore")
        elif file.filename.endswith(".pdf"):
            reader = PdfReader(io.BytesIO(content))
            extracted_text = "\n".join(page.extract_text() or "" for page in reader.pages)
        elif file.filename.endswith(".docx"):
            doc = Document(io.BytesIO(content))
            extracted_text = "\n".join(p.text for p in doc.paragraphs)
        else:
            return {"error": "Only .txt, .pdf, and .docx files are supported"}

        if not extracted_text.strip():
            return {"error": "No readable text found in document"}

        chunk = extracted_text[:4500]
        translated = GoogleTranslator(source=source_lang, target=target_lang).translate(chunk)
        return {"translated_text": translated}
    except Exception as e:
        return {"error": str(e)}
