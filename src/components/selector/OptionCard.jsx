import { ChevronIcon } from "../icons/Icons.jsx";

export default function OptionCard({ icon, title, description, onClick }) {
  return (
    <button className="option-card" onClick={onClick} type="button">
      <div className="option-icon">{icon}</div>
      <div className="option-text">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="option-chevron">
        <ChevronIcon />
      </div>
    </button>
  );
}
