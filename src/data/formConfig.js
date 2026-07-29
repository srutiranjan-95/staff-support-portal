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
  title: "Gofrugal Software Support",
  subtitle: "Describe the software problem you are facing.",
  submitLabel: "Submit Issue",
  uploadLabel: "Attach File",
  uploadHint: "Camera or file upload",
  fields: [
    { id: "storeName", label: "Store Name", type: "text", placeholder: "e.g. lightcircle - bbsr", required: true },
    { id: "storeLocation", label: "Store Location", type: "text", placeholder: "e.g. Bapuji nagar, bbsr", required: true },
    { id: "customerId", label: "Customer ID", type: "text", placeholder: "e.g. CUST-2048", required: true },
    { id: "clientOrServer", label: "Client or Server", type: "select", options: ["Client", "Server"], required: true },
    { id: "issue", label: "Issue", type: "text", placeholder: "e.g. Billing software not opening", required: true },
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
  title: "Employee Concern & Complaint Form",
  subtitle:
    "Your complaint is completely confidential. Your personal information is securely protected and will only be accessed by authorized management during the review process.",
  submitLabel: "Submit Complaint",
  uploadLabel: "Upload Evidence",
  uploadHint: "Attach any supporting evidence (optional)",

  fields: [
    {
      id: "confidential",
      label: "Do you want your identity kept confidential?",
      type: "select",
      options: ["Yes", "No"],
      required: true,
    },

    {
      id: "empName",
      label: "Employee Name",
      type: "text",
      placeholder: "Enter your full name",
      required: true,
    },

    {
      id: "empPhone",
      label: "Employee Phone Number",
      type: "text",
      placeholder: "Enter your phone number",
      required: true,
    },

    // {
    //   id: "department",
    //   label: "Department",
    //   type: "select",
    //   options: DEPARTMENTS,
    //   required: true,
    // },

    // {
    //   id: "against",
    //   label: "Complaint Against",
    //   type: "text",
    //   placeholder: "Employee name or department (optional)",
    //   required: false,
    // },

    {
      id: "subject",
      label: "Complaint Category",
      type: "select",
      required: true,
      options: [
        "Verbal abuse or insulting language",
        "Threatening or intimidating behaviour",
        "Unwanted personal comments",
        "Inappropriate messages or calls",
        "Sexual harassment",
        "Dishonesty or providing false information",
        "Theft or suspected theft",
        "Misuse of company money or property",
        "Fraud or fake billing",
        "Manipulation of sales, stock, attendance, or records",
        "Unauthorised discounts or price changes",
        "Taking money, gifts, or commission from customers/vendors",
        "Sharing confidential company information",
        "Conflict of interest or favouritism",
        "Misuse of company systems or data",
        "Hiding mistakes or important information",
        "Misrepresentation to customers",
        "Favouritism or preferential treatment",
        "Groupism or creating internal groups",
        "Spreading rumours or gossip",
        "Creating conflict between team members",
        "Manipulating or influencing management unfairly",
        "Taking credit for others' work",
        "Blaming others to avoid responsibility",
        "Deliberately affecting someone's performance or reputation",
        "Excluding employees from information or decisions",
        "Creating unnecessary division within the team",
        "Other",
      ],
    },

    {
      id: "otherSubject",
      label: "If Other, Please Specify",
      type: "text",
      placeholder: "Enter complaint category",
      required: false,
    },

    {
      id: "details",
      label: "Describe Your Problem",
      type: "textarea",
      placeholder:
        "Please explain the incident, when it happened, where it happened, who was involved, and any other relevant details.",
      required: true,
    },

    {
      id: "safetyConcern",
      label: "Is there any immediate safety concern?",
      type: "select",
      options: ["Yes", "No"],
      required: true,
    },
  ],

  successTitle: "Complaint Submitted",

  successMessage:
    "✅ Your complaint has been submitted successfully and forwarded to the management team. We appreciate your feedback and will review it confidentially.",

  resetLabel: "Submit Another Complaint",

  toastMessage: "Complaint submitted successfully.",

  confidential: true,
};