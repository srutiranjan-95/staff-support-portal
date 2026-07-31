import { CheckIcon } from "../icons/Icons.jsx";
import { Download } from "lucide-react";

export default function SuccessScreen({
  title,
  message,
  referenceId,
  resetLabel,
  onReset,
  onDownload,
  showDownload = true,
}) {
  return (
    <div className="success-wrap">

      <div className="success-circle">
        <CheckIcon />
      </div>

      <h2 className="success-title">{title}</h2>

      <p className="success-message">
        {message}
      </p>

      <div className="success-ref">
        Reference ID: <strong>{referenceId}</strong>
      </div>

      {showDownload && (
        <button
          className="download-btn"
          type="button"
          onClick={onDownload}
        >
          <Download size={18} />
          Download Response
        </button>
      )}

      <div className="success-actions">
        <button
          className="btn-secondary"
          type="button"
          onClick={onReset}
        >
          {resetLabel}
        </button>
      </div>

    </div>
  );
}