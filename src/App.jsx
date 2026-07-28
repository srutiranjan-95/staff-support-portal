import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Topbar from "./components/layout/Topbar";
import Toast from "./components/layout/Toast";

import SelectorScreen from "./components/selector/SelectorScreen";
import SoftwareIssueForm from "./components/forms/SoftwareIssueForm";
import StaffComplaintForm from "./components/forms/StaffComplaintForm";

export default function App() {
  const [toast, setToast] = useState({
    message: "",
    show: false,
  });

  const notify = (message) => {
    setToast({
      message,
      show: true,
    });

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
      setToast((prev) => ({
        ...prev,
        show: false,
      }));
    }, 2800);
  };

  return (
    <div className="app">
      <Topbar />

      <div className="main">
        <div className="container">
          <Routes>
            <Route path="/" element={<SelectorScreen />} />

            <Route
              path="/software"
              element={<SoftwareIssueForm onNotify={notify} />}
            />

            <Route
              path="/complaint"
              element={<StaffComplaintForm onNotify={notify} />}
            />
          </Routes>
        </div>
      </div>

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}