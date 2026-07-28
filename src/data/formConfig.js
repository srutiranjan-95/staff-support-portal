export const DEPARTMENTS = [
  "Sales",
  "Service / After-Sales",
  "Inventory / Store",
  "Accounts & Billing",
  "Admin / HR",
  "IT / Software",
  "Other",
];

// Config for Screen 1 – Software Issue Report
export const softwareIssueConfig = {
  type: "software",
  title: "Report Software Issue",
  subtitle: "Describe the software problem you are facing.",
  submitLabel: "Submit Issue",
  uploadLabel: "Attach Screenshot",
  uploadHint: "Camera or file upload",
  fields: [
    { id: "empName", label: "Employee Name", type: "text", placeholder: "e.g. Ramesh Kumar", required: true },
    { id: "empId", label: "Employee ID", type: "text", placeholder: "e.g. EMP-1042", required: true },
    { id: "department", label: "Department", type: "select", options: DEPARTMENTS, required: true },
    { id: "issueTitle", label: "Issue Title", type: "text", placeholder: "e.g. Billing software not opening", required: true },
    {
      id: "description",
      label: "Describe Your Problem",
      type: "textarea",
      placeholder: "Explain what happened, what you expected, and any error messages you saw...",
      required: true,
    },
  ],
  successTitle: "Issue Submitted",
  successMessage: "✅ Your software issue has been submitted successfully. The IT team will review it shortly.",
  resetLabel: "Report Another Issue",
  toastMessage: "Issue submitted successfully",
  confidential: false,
};

// Config for Screen 2 – Staff Complaint
export const staffComplaintConfig = {
  type: "complaint",
  title: "Staff Complaint",
  subtitle: "Submit your complaint or concern confidentially.",
  submitLabel: "Submit Complaint",
  uploadLabel: "Attach Photo or Document",
  uploadHint: "Optional supporting file",
  fields: [
    { id: "empName", label: "Employee Name", type: "text", placeholder: "e.g. Ramesh Kumar", required: true },
    { id: "empId", label: "Employee ID", type: "text", placeholder: "e.g. EMP-1042", required: true },
    { id: "department", label: "Department", type: "select", options: DEPARTMENTS, required: true },
    { id: "against", label: "Complaint Against", type: "text", placeholder: "Name or department (optional)", required: false },
    { id: "subject", label: "Complaint Subject", type: "text", placeholder: "e.g. Behaviour on the sales floor", required: true },
    {
      id: "details",
      label: "Complaint Details",
      type: "textarea",
      placeholder: "Share what happened, when, and who was involved...",
      required: true,
    },
  ],
  successTitle: "Complaint Submitted",
  successMessage: "✅ Your complaint has been submitted successfully and forwarded to the management team.",
  resetLabel: "Submit Another Complaint",
  toastMessage: "Complaint submitted",
  confidential: true,
};