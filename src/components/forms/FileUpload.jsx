import { useRef } from "react";
import { UploadIcon, FileIcon, XIcon } from "../icons/Icons.jsx";

/**
 * Optional attachment control. Shows a dashed drop-zone-style button;
 * once a file is picked, swaps to a file chip with a remove action.
 * `capture="environment"` lets mobile browsers offer the camera directly.
 */
export default function FileUpload({ label, hint, file, onFileChange, onRemove }) {
  const inputRef = useRef(null);

  return (
    <div className="field">
      <label>
        {label} <span className="opt">(optional)</span>
      </label>

      {!file ? (
        <div className="upload-box" onClick={() => inputRef.current?.click()}>
          <UploadIcon />
          <div className="upload-label">Tap to attach a file</div>
          <div className="upload-hint">{hint}</div>
        </div>
      ) : (
        <div className="file-chip">
          <FileIcon />
          <span className="file-name">{file.name}</span>
          <button type="button" onClick={onRemove} aria-label="Remove attachment">
            <XIcon />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        className="hidden-input"
        type="file"
        accept="image/*,.pdf,.doc,.docx"
        capture="environment"
        onChange={(e) => {
          const selected = e.target.files?.[0];
          if (selected) onFileChange(selected);
        }}
      />
    </div>
  );
}
