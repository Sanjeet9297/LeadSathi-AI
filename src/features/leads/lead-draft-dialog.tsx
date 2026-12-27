"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Plus, X } from "lucide-react";
import { leadInputSchema, leadPriorities, leadSources, leadStatuses } from "./validation";

export function LeadDraftDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [valid, setValid] = useState(false);

  function validate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = leadInputSchema.safeParse(values);
    if (result.success) {
      setErrors({});
      setValid(true);
    } else {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        next[key] ??= issue.message;
      }
      setErrors(next);
      setValid(false);
    }
  }

  function close() {
    dialog.current?.close();
  }
  function reset() {
    form.current?.reset();
    setErrors({});
    setValid(false);
  }
  function fieldError(name: string) {
    return errors[name] ? <span className="field-error" id={`${name}-error`}>{errors[name]}</span> : null;
  }
  return <>
    <button type="button" className="primary-button add-lead-button" onClick={() => dialog.current?.showModal()}>
      <Plus size={18} /> Add New Lead
    </button>
    <dialog ref={dialog} className="lead-dialog" onClose={reset} aria-labelledby="lead-dialog-title">
      <div className="dialog-heading">
        <div><div className="eyebrow">LEAD DIRECTORY</div><h2 id="lead-dialog-title">Add new lead</h2>
          <p>Prepare and validate lead details.</p></div>
        <button type="button" className="icon-button" aria-label="Close dialog" onClick={close}><X size={19} /></button>
      </div>
      <form ref={form} onSubmit={validate} noValidate onChange={() => setValid(false)}>
        <div className="lead-form-grid">
          {([
            ["name", "Name", "text", "Lead name", 120],
            ["email", "Email", "email", "name@company.com", 254],
            ["phone", "Phone", "tel", "+91", 32],
            ["company", "Company", "text", "Company name", 160],
          ] as const).map(([name, label, type, placeholder, maxLength]) => (
            <label className="form-field" key={name}>
              <span>{label}{name === "name" ? " *" : ""}</span>
              <input name={name} type={type} placeholder={placeholder} maxLength={maxLength}
                required={name === "name"} aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? `${name}-error` : undefined} />
              {fieldError(name)}
            </label>
          ))}
          {([
            ["source", "Source", leadSources, "OTHER"],
            ["status", "Status", leadStatuses, "NEW"],
            ["priority", "Priority", leadPriorities, "MEDIUM"],
          ] as const).map(([name, label, options, initial]) => (
            <label className="form-field" key={name}><span>{label}</span>
              <select name={name} defaultValue={initial}>
                {options.map((option) => <option key={option} value={option}>{option[0] + option.slice(1).toLowerCase()}</option>)}
              </select>{fieldError(name)}
            </label>
          ))}
          <label className="form-field full-field"><span>Notes</span>
            <textarea name="notes" rows={3} maxLength={4000} placeholder="Add context for this lead" />
            {fieldError("notes")}
          </label>
        </div>
        <p className="draft-notice">Preview only. Saving requires a connected workspace. Details stay in this form and are cleared when it closes.</p>
        {valid && <div className="form-success" role="status"><CheckCircle2 size={17} /> Draft is valid. No lead was saved.</div>}
        {Object.keys(errors).length > 0 && !valid && <p className="field-error" role="alert">Please check the highlighted fields.</p>}
        <div className="dialog-actions">
          <button type="button" className="secondary-button" onClick={close}>Cancel</button>
          <button type="submit" className="primary-button">Validate draft</button>
        </div>
      </form>
    </dialog>
  </>;
}
