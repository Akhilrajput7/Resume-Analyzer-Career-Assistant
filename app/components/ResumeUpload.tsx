"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  ArrowUpRight,
  FolderOpen,
  ShieldCheck,
  TrendingUp,
  UploadCloud,
  Zap,
} from "lucide-react";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = [".pdf", ".docx"];

export default function ResumeUpload(): React.JSX.Element {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  function handleFile(file?: File) {
    if (!file) return;

    const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (!ACCEPTED_FILE_TYPES.includes(extension)) {
      setSelectedFile(null);
      setError("Please choose a PDF or DOCX file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setSelectedFile(null);
      setError("That file is larger than 5MB. Please choose a smaller file.");
      return;
    }

    setError("");
    setSelectedFile(file);
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    handleFile(event.currentTarget.files?.[0]);
    event.currentTarget.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files[0]);
  }

  return (
    <main className="upload-page flex items-center justify-center m-12">
      <section className="upload-card" aria-labelledby="upload-title">
        <header className="upload-hero">
          <div className="hero-copy">
            <h1 id="upload-title">Upload Your Resume</h1>
            <p>
              Let AI analyze your resume and get personalized
              <br className="desktop-break" /> insights to improve your chances
              of getting hired.
            </p>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit" />
            <span className="hero-sparkle sparkle-one">✦</span>
            <span className="hero-sparkle sparkle-two">✦</span>
            <div className="resume-sheet">
              <strong>RESUME</strong>
              <div className="resume-profile">
                <span className="profile-avatar">●</span>
                <span className="resume-lines">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <i className="resume-line long" />
              <i className="resume-line short" />
            </div>
            <ArrowUpRight className="hero-arrow" strokeWidth={3.5} />
            <div className="score-card">
              <span>ATS Score</span>
              <strong>
                92% <TrendingUp size={22} strokeWidth={2.8} />
              </strong>
            </div>
          </div>
        </header>

        <div className="upload-content">
          <div
            className={`drop-zone${isDragging ? " is-dragging" : ""}`}
            onDragEnter={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setIsDragging(false);
              }
            }}
            onDrop={handleDrop}
          >
            <UploadCloud className="upload-cloud" size={58} strokeWidth={2.6} />
            <h2>{selectedFile ? selectedFile.name : "Drag & Drop your resume here"}</h2>
            <span className="or-label">or</span>
            <button
              className="choose-file-button"
              onClick={() => fileInputRef.current?.click()}
              type="button"
            >
              <FolderOpen size={22} fill="currentColor" strokeWidth={1.8} />
              Choose File
            </button>
            <input
              ref={fileInputRef}
              className="file-input"
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleInputChange}
              aria-label="Choose a PDF or DOCX resume"
            />
            <p className="file-guidance">
              {selectedFile
                ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Ready to upload`
                : "Supports: PDF, DOCX  |  Max Size: 5MB"}
            </p>
            <p className="upload-error" role="alert">
              {error}
            </p>
          </div>

          <ul className="feature-list" aria-label="Upload features">
            <li className="feature-tile">
              <span className="file-badge pdf-badge">PDF</span>
              <span>
                <strong>PDF</strong>
                <small>Supported</small>
              </span>
            </li>
            <li className="feature-tile">
              <span className="file-badge docx-badge">DOCX</span>
              <span>
                <strong>DOCX</strong>
                <small>Supported</small>
              </span>
            </li>
            <li className="feature-tile">
              <ShieldCheck className="secure-icon" size={30} fill="currentColor" />
              <strong>Secure &amp; Private</strong>
            </li>
            <li className="feature-tile">
              <Zap className="fast-icon" size={29} fill="currentColor" />
              <strong>Fast Analysis</strong>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
