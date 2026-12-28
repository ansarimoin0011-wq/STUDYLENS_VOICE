
import React, { useState } from "react";
import "./UploadMaterial.css";

interface UploadMaterialProps {
  onTextExtracted?: (text: string) => void;
}

const UploadMaterial: React.FC<UploadMaterialProps> = ({
  onTextExtracted,
}) => {
  const [fileName, setFileName] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "txt", "md", "docx"].includes(extension || "")) {
      setError("Please upload a PDF, TXT, MD or DOCX file.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setError("File size must be under 15 MB.");
      return;
    }

    setError("");
    setLoading(true);
    setFileName(file.name);
    setExtractedText("");

    try {
      let text = "";

      if (extension === "txt" || extension === "md") {
        text = await file.text();
      } else if (extension === "pdf") {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url
        ).toString();

        const buffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: buffer }).promise;

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
          const page = await pdf.getPage(pageNumber);
          const content = await page.getTextContent();
          text +=
            content.items
              .map((item: any) => ("str" in item ? item.str : ""))
              .join(" ") + "\n";
        }
      } else if (extension === "docx") {
        const mammoth = await import("mammoth/mammoth.browser");
        const buffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer: buffer });
        text = result.value;
      } 

      if (!text.trim()) {
        throw new Error("No readable text found in this file.");
      }

      setExtractedText(text);
      onTextExtracted?.(text);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not read this file."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="upload-section">
      <div className="upload-card">
        <div className="upload-icon">📚</div>
        <h2>Upload Your Study Material</h2>
        <p>Upload PDF, Word, TXT or Markdown notes to get started.</p>

        <label className="upload-button">
          {loading ? "Reading file..." : "Choose Study Material"}
          <input
            type="file"
            accept=".pdf,.txt,.md,.docx"
            onChange={handleFileUpload}
            hidden
          />
        </label>

        {fileName && <p className="file-name">📄 {fileName}</p>}
        {error && <p className="upload-error">{error}</p>}

        {extractedText && (
          <div className="extracted-preview">
            <h3>Extracted Text Preview</h3>
            <p>{extractedText.slice(0, 1500)}</p>
            <small>
              {extractedText.length} characters extracted successfully.
            </small>
          </div>
        )}
      </div>
    </section>
  );
};

export default UploadMaterial;
