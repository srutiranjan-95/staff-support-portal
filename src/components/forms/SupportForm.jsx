import { useState } from "react";
import FormField from "./FormField.jsx";
import FileUpload from "./FileUpload.jsx";
import SuccessScreen from "../success/SuccessScreen.jsx";
import { BackIcon, LockIcon } from "../icons/Icons.jsx";
import {
  createComplaint,
  createStaffComplaint,
} from "../../service/apiSupport.js";// Import your API

function makeReferenceId() {
  return "REF-" + Math.floor(100000 + Math.random() * 900000);
}

/**
 * One generic, config-driven form that powers both showroom screens
 * (Software Issue Report and Staff Complaint). Keeping the behaviour
 * here means the two screen-level components below only need to pass
 * in copy/fields - not re-implement validation, submit, or success state.
 *
 * Props:
 *  - config: object from src/data/formConfig.js
 *  - onBack: () => void            navigate back to the selector
 *  - onNotify: (message) => void   trigger the global toast
 */
export default function SupportForm({ config, onBack, onNotify }) {
  const initialValues = Object.fromEntries(
    config.fields.map((f) => [f.id, ""])
  );

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");

  const handleFieldChange = (id, value) => {
    setValues((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: false }));
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setFile(null);
    setSubmitted(false);
  };

  const validate = () => {
    const nextErrors = {};
    config.fields.forEach((f) => {
      if (f.required && !values[f.id].trim()) nextErrors[f.id] = true;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // ==========================
  // API Submit
  // ==========================
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validate()) return;

  setSubmitting(true);

  try {
    const formData = new FormData();
    let response;

    if (config.type === "software") {
  // Software Issue API

  formData.append("complaint_type", "software");
  formData.append("store_name", values.storeName);
  formData.append("customer_id", values.customerId);
  formData.append("client_or_server", values.clientOrServer);
  formData.append("issue_title", values.issue);
  formData.append("description", values.description);
  formData.append("store_location", values.storeLocation);

  if (file) {
    formData.append("screenshot", file);
  }

  response = await createComplaint(formData);
}  else {
  // Staff Complaint API

  formData.append("complaint_type", "staff");
  formData.append("employee_name", values.empName);
  formData.append("employee_phone", values.empPhone);
  formData.append("complain_category", values.subject);
  formData.append("if_other", values.otherSubject || "");
  formData.append("confidential", values.confidential);
  formData.append("complaint_details", values.details);
  formData.append("safety_concern", values.safetyConcern);

  if (file) {
    formData.append("attachment", file);
  }

  response = await createStaffComplaint(formData);
}

    if (response.status) {
      setReferenceId(
        response?.data?.id
          ? `REF-${response.data.id}`
          : makeReferenceId()
      );

      setSubmitted(true);
      onNotify(response.message || config.toastMessage);
    } else {
      alert(response.message || "Failed to submit.");
    }
  } catch (error) {
    console.error(error);

    alert(
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong."
    );
  } finally {
    setSubmitting(false);
  }
};

  if (submitted) {
    return (
      <div className="card">
        <SuccessScreen
          title={config.successTitle}
          message={config.successMessage}
          referenceId={referenceId}
          resetLabel={config.resetLabel}
          onReset={resetForm}
          onBackHome={onBack}
        />
      </div>
    );
  }

  return (
    <>
      {/* <button className="back-link" onClick={onBack} type="button">
        <BackIcon />
        <span>Portal</span>
      </button> */}

      <div className="card">
        <div className="card-header">
          <div className="card-icon">{config.icon}</div>
          <h1>{config.title}</h1>
          <p>{config.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {config.fields.map((field) => (
            <FormField
              key={field.id}
              field={field}
              value={values[field.id]}
              error={!!errors[field.id]}
              onChange={handleFieldChange}
            />
          ))}

          <FileUpload
            label={config.uploadLabel}
            hint={config.uploadHint}
            file={file}
            onFileChange={setFile}
            onRemove={() => setFile(null)}
          />

          <button className="submit-btn" type="submit" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner" /> Submitting...
              </>
            ) : (
              config.submitLabel
            )}
          </button>

          {config.confidential && (
            <div className="confidential-note">
              <LockIcon />
              <span>Your complaint is handled confidentially</span>
            </div>
          )}
        </form>
      </div>
    </>
  );
}