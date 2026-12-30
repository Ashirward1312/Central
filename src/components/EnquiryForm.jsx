import { useEffect, useId, useRef, useState } from "react";
import { PiArrowRightBold, PiCaretDownBold, PiCheckBold, PiCheckCircleBold, PiLockSimpleBold, PiWarningCircleBold } from "react-icons/pi";
import { validateIndianPhone } from "../utils/validation";

const USES = ["Retail shop", "Office", "Café or restaurant", "Gym or fitness studio", "Salon or clinic", "Showroom or anchor store"];

const BLOCK_FIELDS = [
  { name: "floor", label: "Preferred floor", options: ["Any floor", "Lower ground", "Ground floor", "1st floor", "2nd floor", "3rd floor"] },
  { name: "area", label: "Area needed", options: ["Any size", "Under 500 sq. ft.", "500 to 1,000 sq. ft.", "1,000 to 2,500 sq. ft.", "Above 2,500 sq. ft."] },
  { name: "visit", label: "Site visit", options: ["Yes, I want to visit", "Send details first", "Call me back"] },
];

const EMPTY = { name: "", phone: "", email: "", use: USES[0], floor: "Any floor", area: "Any size", visit: "Yes, I want to visit", message: "" };

function check({ name, phone, email }) {
  if (name.trim().length < 2) return { field: "name", text: "Please enter your full name." };
  if (!validateIndianPhone(phone)) return { field: "phone", text: "Please enter a 10-digit mobile number starting with 6, 7, 8 or 9." };
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return { field: "email", text: "This email does not look right. Correct it or leave it blank." };
  return null;
}

/* Custom dropdown constrained to its field width so options never overflow on mobile. */
function SelectField({ id, label, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="field" ref={wrapRef}>
      <label id={`${id}-label`} htmlFor={id}>{label}</label>
      <div className={`cselect${open ? " is-open" : ""}`}>
        <button
          id={id}
          type="button"
          className="cselect__btn"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${id}-label ${id}`}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{value}</span>
          <PiCaretDownBold aria-hidden="true" />
        </button>
        {open && (
          <ul className="cselect__menu" role="listbox" aria-labelledby={`${id}-label`}>
            {options.map((option) => (
              <li
                key={option}
                role="option"
                aria-selected={option === value}
                className={option === value ? "is-selected" : ""}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
              >
                <span>{option}</span>
                {option === value && <PiCheckBold aria-hidden="true" />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* `block` adds the floor / area / visit questions used on block pages. */
export default function EnquiryForm({ block }) {
  const id = useId();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setError(null);
    setSent(false);
  };

  const bind = (name) => ({
    id: id + name,
    name,
    value: form[name],
    "aria-invalid": error?.field === name || undefined,
    onChange: (e) => setField(name, e.target.value),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    const problem = check(form);
    setError(problem);
    if (problem) {
      document.getElementById(id + problem.field)?.focus();
      return;
    }
    // TODO: the enquiry is not sent anywhere yet. Post `form` (and `block`) to a backend or form service here.
    if (!block) {
      window.gtag?.("event", "conversion", {
        send_to: "AW-18539504715/B3tKCOS62KwdEMvIqYhF",
        value: 1.0,
        currency: "INR",
      });
    }
    setForm(EMPTY);
    setSent(true);
  };

  return (
    <div className="form-card" data-r>
      <div className="form-card__head">
        <span className="eyebrow">{block ? `${block} Enquiry` : "Quick Enquiry"}</span>
        <h3>{block ? `Request ${block} pricing` : "Send us a message"}</h3>
        <p>Share your requirement and our sales team will get back to you within business hours.</p>
      </div>

      <form className="form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor={id + "name"}>Full name *</label>
          <input {...bind("name")} type="text" autoComplete="name" placeholder="Enter your full name" required />
        </div>
        <div className="field">
          <label htmlFor={id + "phone"}>Mobile number *</label>
          <input {...bind("phone")} type="tel" autoComplete="tel" placeholder="10-digit mobile number" required />
        </div>
        <div className="field">
          <label htmlFor={id + "email"}>Email (optional)</label>
          <input {...bind("email")} type="email" autoComplete="email" placeholder="you@example.com" />
        </div>
        <SelectField
          id={id + "use"}
          label="What will you open?"
          value={form.use}
          options={USES}
          onChange={(val) => setField("use", val)}
        />
        {block && BLOCK_FIELDS.map((f) => (
          <SelectField
            key={f.name}
            id={id + f.name}
            label={f.label}
            value={form[f.name]}
            options={f.options}
            onChange={(val) => setField(f.name, val)}
          />
        ))}
        <div className="field field--full">
          <label htmlFor={id + "message"}>Anything else we should know? (optional)</label>
          <textarea {...bind("message")} rows={3} placeholder="Preferred unit size, budget, or questions..." />
        </div>

        {(error || sent) && (
          <div className="field--full" role="status">
            {error && <p className="note note--bad"><PiWarningCircleBold aria-hidden="true" />{error.text}</p>}
            {sent && <p className="note note--ok"><PiCheckCircleBold aria-hidden="true" />Thank you. Our team will contact you shortly.</p>}
          </div>
        )}

        <div className="form__foot field--full">
          <button type="submit" className="btn">
            <span>{block ? `Enquire about ${block}` : "Send enquiry"}</span>
            <PiArrowRightBold aria-hidden="true" />
          </button>
          <p className="form__privacy">
            <PiLockSimpleBold aria-hidden="true" />
            We use your details only to answer this enquiry and never share them with third parties.
          </p>
        </div>
      </form>
    </div>
  );
}
