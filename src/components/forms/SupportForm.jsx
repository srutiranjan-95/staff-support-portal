import jsPDF from "jspdf";
import { useState } from "react";
import FormField from "./FormField.jsx";
import FileUpload from "./FileUpload.jsx";
import SuccessScreen from "../success/SuccessScreen.jsx";
import { BackIcon, LockIcon } from "../icons/Icons.jsx";
import {
  createComplaint,
  createStaffComplaint,
} from "../../service/apiSupport.js"; // Import your API

// NOTE: this points at src/assets/preview.png. Vite/webpack will bundle
// this into dist/assets automatically at build time — don't import
// directly from dist, always import from the src assets folder.
import preview from "../../assets/preview.png";

function makeReferenceId() {
  return "REF-" + Math.floor(100000 + Math.random() * 900000);
}

// Small inline icon so we don't have to touch Icons.jsx.
// Feel free to move this into Icons.jsx and import it instead.
function PreviewIcon(props) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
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
    config.fields.map((f) => [f.id, ""]),
  );

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("");
  const [receiptData, setReceiptData] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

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
  const loadImage = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();

      img.crossOrigin = "anonymous";

      img.onload = () => resolve(img);

      img.onerror = (err) => reject(err);

      img.src = url;
    });
  };
  const handleDownload = async () => {
    if (!receiptData) {
      alert("No receipt data available.");
      return;
    }

    const doc = new jsPDF("p", "mm", "a4");

    // ===== Header =====
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, 210, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Software Complaint Receipt", 105, 18, { align: "center" });

    doc.setFontSize(10);
    doc.text("Thank you for reporting the issue.", 105, 25, {
      align: "center",
    });

    doc.setTextColor(0, 0, 0);

    let y = 42;

    const labelX = 22;
    const valueX = 78;

    const addField = (label, value) => {
      if (!value) return;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(label, labelX, y);

      doc.setFont("helvetica", "normal");
      doc.text(String(value), valueX, y);

      y += 8;
    };
    // ===== Complaint Details Box =====
    doc.setDrawColor(210);
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(15, 35, 180, 72, 3, 3, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Complaint Details", 20, 43);

    y = 52;
    addField("Reference ID", referenceId);
    addField("Complaint Type", receiptData.complaint_type);
    addField("Store Name", receiptData.store_name);
    addField("Store Location", receiptData.store_location);
    addField("Customer ID", receiptData.customer_id);
    addField("Client / Server", receiptData.client_or_server);
    addField("Issue Title", receiptData.issue_title);

    // Description
    if (receiptData.description) {
      y += 2;

      doc.roundedRect(15, y, 180, 38, 3, 3);

      doc.setFont("helvetica", "bold");
      doc.text("Description", 20, y + 8);

      doc.setFont("helvetica", "normal");

      const lines = doc.splitTextToSize(receiptData.description, 165);

      doc.text(lines, 20, y + 18);

      y += 45;
    }

    addField("Created At", receiptData.created_at);

    // ===== Screenshot Section =====
    if (receiptData.screenshot) {
      try {
        // Add a new page if there isn't enough space
        if (y + 110 > 280) {
          doc.addPage();
          y = 20;
        }

        // Section border
        doc.setDrawColor(210);
        doc.roundedRect(15, y, 180, 100, 3, 3);

        // Section title
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text("Screenshot", 20, y + 8);

        // Load image
        const img = await loadImage(receiptData.screenshot);

        const format = receiptData.screenshot.toLowerCase().endsWith(".png")
          ? "PNG"
          : "JPEG";

        // Image dimensions
        const imgWidth = 130;
        const imgHeight = 75;

        // Center image inside the box
        const imageX = (210 - imgWidth) / 2;
        const imageY = y + 15;

        doc.addImage(img, format, imageX, imageY, imgWidth, imgHeight);

        y += 110;
      } catch (error) {
        console.error("Image failed to load:", error);
      }
    }
    doc.setDrawColor(220);
    doc.line(20, 280, 190, 280);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");

    doc.text("Thank you for submitting your complaint.", 105, 287, {
      align: "center",
    });

    doc.text(`Reference ID: ${referenceId}`, 105, 293, { align: "center" });
    doc.save(`${referenceId}.pdf`);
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
      } else {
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
        const ref = response?.data?.id
          ? `REF-${response.data.id}`
          : makeReferenceId();

        setReferenceId(ref);

        // Save the complete API response for the PDF
        setReceiptData(response.data);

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
          "Something went wrong.",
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
          onDownload={handleDownload}
          showDownload={config.type === "software"}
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
        <div className="card-header" style={{ position: "relative" }}>
          <div className="card-icon">{config.icon}</div>

          <button
            type="button"
            className="preview-icon-btn"
            onClick={() => setShowPreview(true)}
            aria-label="Preview image"
            title="Preview image"
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              borderRadius: "50%",
              border: "1px solid #e2e8f0",
              background: "#fff",
              color: "#2563eb",
              cursor: "pointer",
            }}
          >
            <PreviewIcon />
          </button>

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

      {showPreview && (
        <div
          className="preview-modal-overlay"
          onClick={() => setShowPreview(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: 24,
          }}
        >
          <div
            className="preview-modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 16,
              maxWidth: "90vw",
              maxHeight: "90vh",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <strong>Reference Guide</strong>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                aria-label="Close preview"
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: 20,
                  lineHeight: 1,
                  cursor: "pointer",
                }}
              >
                &times;
              </button>
            </div>

            <img
  src={preview}
  alt="Preview"
  style={{
    maxWidth: "80vw",
    maxHeight: "70vh",
    objectFit: "contain",
    borderRadius: 8,
  }}
/>
          </div>
        </div>
      )}
    </>
  );
}