import { CheckIcon } from "../icons/Icons.jsx";

export default function SuccessScreen({ title, message, referenceId, resetLabel, onReset, onBackHome }) {
  return (
    <div className="success-wrap">
      <div className="success-circle">
        <CheckIcon />
      </div>
      <h2>{title}</h2>
      <p>{message}</p>
      <div className="success-ref">Reference ID: {referenceId}</div>
      <div className="success-actions">
        <button className="btn-secondary" onClick={onReset} type="button">
          {resetLabel}
        </button>
        {/* <button className="link-btn" onClick={onBackHome} type="button">
          Back to Staff Portal
        </button> */}
      </div>
    </div>
  );
}
