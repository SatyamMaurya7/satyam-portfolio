
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { FileText, Upload, ExternalLink } from "lucide-react";

export default function ResumeManager() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const resumePath = "resume/current.pdf";

  async function handleUpload() {
    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Please select a PDF smaller than 5 MB.");
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");

    const supabase = createClient();

    const { error: uploadError } = await supabase.storage
      .from("portfolio-resumes")
      .upload(resumePath, file, {
        cacheControl: "0",
        contentType: "application/pdf",
        upsert: true,
      });

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    setMessage(
      "Resume uploaded successfully! Your new resume is now stored in Supabase."
    );
    setFile(null);

    const input = document.getElementById(
      "resume-file"
    ) as HTMLInputElement | null;

    if (input) input.value = "";

    setUploading(false);
  }

  return (
    <section className="resume-manager-card">
      <div className="resume-icon">
        <FileText size={34} />
      </div>

      <h2>Update Your Resume</h2>

      <p>
        Select your latest resume in PDF format. Uploading it will replace
        the active resume in Supabase, without deleting your original
        public/resume.pdf file.
      </p>

      <label htmlFor="resume-file" className="resume-file-label">
        <Upload size={20} />
        Choose Resume PDF
      </label>

      <input
        id="resume-file"
        type="file"
        accept=".pdf,application/pdf"
        className="resume-file-input"
        onChange={(event) => {
          setFile(event.target.files?.[0] ?? null);
          setError("");
          setMessage("");
        }}
      />

      {file && (
        <div className="resume-selected-file">
          <FileText size={18} />
          <span>{file.name}</span>
          <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
        </div>
      )}

      {error && <p className="resume-error">{error}</p>}
      {message && <p className="resume-success">{message}</p>}

      <button
        type="button"
        className="resume-upload-button"
        onClick={handleUpload}
        disabled={!file || uploading}
      >
        {uploading ? "Uploading..." : "Upload New Resume"}
      </button>

      <a
        href="/resume"
        target="_blank"
        rel="noreferrer"
        className="resume-preview-link"
      >
        <ExternalLink size={16} />
        Open Active Resume
      </a>

      <p className="resume-note">
        PDF only · Maximum size 5 MB
      </p>
    </section>
  );
}
