from pypdf import PdfReader


def read_document(path: str) -> str:
    lower = path.lower()

    if lower.endswith((".txt", ".md")):
        with open(path, "r", encoding="utf-8") as file:
            return file.read()

    elif lower.endswith(".pdf"):
        reader = PdfReader(path)
        text = ""
        for page in reader.pages:
            page_text = page.extract_text() or ""
            text += page_text + "\n"
        return text

    elif lower.endswith(".docx"):
        from docx import Document
        doc = Document(path)
        return "\n".join(p.text for p in doc.paragraphs if p.text)

    else:
        raise ValueError(f"Unsupported document type: {path}")
