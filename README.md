# Showroom Staff Support Portal (Frontend)

A component-based React app for the QR-based staff support system. Two QR
codes deep-link straight into the two screens — no menus, no login.

- **QR Code 1 → Software Issue**: `https://yourdomain.com/#software`
- **QR Code 2 → Staff Complaint**: `https://yourdomain.com/#complaint`

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL, e.g. `http://localhost:5173/#software`.

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`, ready to host anywhere (the same origin
your two QR codes point to).

## Project structure

```
src/
  main.jsx                         React entry point
  App.jsx                          Top-level component: hash routing + toast state
  index.css                        Design tokens + all component styles

  data/
    formConfig.js                  Field definitions & copy for both screens
                                    (edit this file to add/rename/reorder fields)

  components/
    layout/
      Topbar.jsx                   App header
      Toast.jsx                    Toast notification (controlled by App)

    icons/
      Icons.jsx                    All SVG icons as small React components

    selector/
      SelectorScreen.jsx           Landing screen (direct visits / testing only)
      OptionCard.jsx                Tappable option card

    forms/
      SupportForm.jsx              Generic, config-driven form: state, validation,
                                    submit simulation, and success handoff. Both
                                    screens below are thin wrappers around this.
      SoftwareIssueForm.jsx        Screen 1 — what QR Code 1 opens
      StaffComplaintForm.jsx       Screen 2 — what QR Code 2 opens
      FormField.jsx                Reusable text / select / textarea field
      FileUpload.jsx               Optional screenshot / document attachment

    success/
      SuccessScreen.jsx            Post-submit confirmation + reference ID
```

## Wiring up a real backend

All submit logic lives in one place: `SupportForm.jsx`, inside `handleSubmit`.
Replace the `setTimeout(...)` simulation with a real request, e.g.:

```js
const res = await fetch("/api/software-issues", {
  method: "POST",
  body: JSON.stringify({ ...values, department: values.department }),
  headers: { "Content-Type": "application/json" },
});
```

If you need to send the attached file, switch to `FormData` and append
`file` alongside the other fields — `file` is already tracked in
`SupportForm`'s state.

## Notes

- No backend calls, storage, or auth are included — this is UI only, per the brief.
- Routing is a minimal hash-based router (`#software` / `#complaint`) so it
  works from a static file host with zero server config, which matches how
  QR codes will link to it.
- Colors, spacing, and type scale are defined once as CSS variables at the
  top of `src/index.css` — change the palette there and it propagates
  everywhere.
