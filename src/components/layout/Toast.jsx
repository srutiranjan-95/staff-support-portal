import { CheckIcon } from "../icons/Icons.jsx";

/**
 * Controlled toast. Parent owns the message + visibility state
 * (see App.jsx) and passes them down as props.
 */
export default function Toast({ message, show }) {
  return (
    <div className={`toast ${show ? "show" : ""}`} role="status" aria-live="polite">
      <CheckIcon />
      <span>{message}</span>
    </div>
  );
}
