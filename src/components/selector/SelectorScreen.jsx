import OptionCard from "./OptionCard.jsx";
import { CodeIcon, MessageIcon, InfoIcon } from "../icons/Icons.jsx";
import { useNavigate } from "react-router-dom";

export default function SelectorScreen() {
  const navigate = useNavigate();

  return (
    <>
      <div className="selector-head">
        <h1>Help & Support</h1>
        <p>
          Select the type of support you need. Scan the relevant QR code to open the correct form instantly.
        </p>
      </div>

      <OptionCard
        icon={<CodeIcon />}
        title="Software Issue"
        description="Report a technical or system problem"
        onClick={() => navigate("/software")}
      />

      <OptionCard
        icon={<MessageIcon />}
        title="Staff Complaint"
        description="Submit a complaint or concern confidentially"
        onClick={() => navigate("/complaint")}
      />

      <div className="qr-note">
        <InfoIcon />
        <p>
          This selector is shown only when the portal is opened directly. QR Code
          1 links to <strong>/software</strong> and QR Code 2 links to{" "}
          <strong>/complaint</strong>, so staff land on the correct form in one
          tap.
        </p>
      </div>
    </>
  );
}