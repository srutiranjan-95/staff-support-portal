import SupportForm from "./SupportForm.jsx";
import { staffComplaintConfig } from "../../data/formConfig.js";
import { MessageIcon } from "../icons/Icons.jsx";

// This is what QR Code 2 opens.
export default function StaffComplaintForm({ onBack, onNotify }) {
  const config = { ...staffComplaintConfig, icon: <MessageIcon /> };
  return <SupportForm config={config} onBack={onBack} onNotify={onNotify} />;
}
