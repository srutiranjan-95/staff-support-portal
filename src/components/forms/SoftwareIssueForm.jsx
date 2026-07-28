import SupportForm from "./SupportForm.jsx";
import { softwareIssueConfig } from "../../data/formConfig.js";
import { CodeIcon } from "../icons/Icons.jsx";

// This is what QR Code 1 opens.
export default function SoftwareIssueForm({ onBack, onNotify }) {
  const config = { ...softwareIssueConfig, icon: <CodeIcon /> };
  return <SupportForm config={config} onBack={onBack} onNotify={onNotify} />;
}
