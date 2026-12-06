import { useEffect, useRef, useState } from 'react';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  validateInquiryField,
  validateInquiryPayload,
} from '../../lib/validation.js';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const INITIAL_VALUES = {
  name: '',
  email: '',
  company: '',
  service: 'Application Design',
  budget: '',
  description: '',
  botcheck: false,
};

export default function ContactForm({ accessKey = '', fallbackEmail = 'contact@pann.my.id' }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const mountedAtRef = useRef(Date.now());
  const lastSubmittedAtRef = useRef(0);
  const formRef = useRef(null);

  useEffect(() => {
    mountedAtRef.current = Date.now();

    const handleServiceTrigger = (event) => {
      const trigger = event.target.closest('[data-select-service]');
      if (!trigger) return;
      const desiredService = trigger.getAttribute('data-select-service');
      if (desiredService) {
        setValues((prev) => ({ ...prev, service: desiredService }));
        setErrors((prev) => ({ ...prev, service: '' }));
      }
    };

    document.addEventListener('click', handleServiceTrigger);
    return () => document.removeEventListener('click', handleServiceTrigger);
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setValues((prev) => ({ ...prev, [name]: nextValue }));

    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }

    if (touched[name]) {
      const fieldError = validateInquiryField(name, nextValue);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateInquiryField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const focusFirstError = (validationErrors) => {
    const order = ['name', 'email', 'company', 'service', 'budget', 'description'];
    const firstKey = order.find((key) => validationErrors[key]);
    if (firstKey && formRef.current) {
      const target = formRef.current.querySelector(`[name="${firstKey}"]`);
      target?.focus();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === 'submitting') return;

    const now = Date.now();
    if (lastSubmittedAtRef.current && now - lastSubmittedAtRef.current < 12000) {
      setStatus('error');
      setFeedbackMessage(
        'Your inquiry was just sent. Please wait a few seconds before submitting another request.'
      );
      return;
    }

    setTouched({
      name: true,
      email: true,
      company: true,
      service: true,
      budget: true,
      description: true,
    });

    const { isValid, errors: validationErrors } = validateInquiryPayload(values);
    setErrors(validationErrors);

    if (!isValid) {
      focusFirstError(validationErrors);
      return;
    }

    if (values.botcheck || now - mountedAtRef.current < 1500) {
      setStatus('error');
      setFeedbackMessage(
        'Automated submission detected. Please wait a moment and try submitting again.'
      );
      return;
    }

    const trimmedKey = (accessKey || '').trim();
    if (!trimmedKey || trimmedKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus('error');
      setFeedbackMessage(
        `Web3Forms access key is not yet configured in environment settings. Your message has been preserved below—please email us directly at ${fallbackEmail}.`
      );
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    const payload = {
      access_key: trimmedKey,
      subject: `New Project Inquiry — ${values.service} (${values.name.trim()})`,
      from_name: 'Cuking Studio Website',
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim() || 'Not specified',
      service: values.service,
      budget: values.budget || 'Not specified',
      message: values.description.trim(),
      botcheck: values.botcheck ? 'true' : '',
    };

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result && result.success === true) {
        lastSubmittedAtRef.current = Date.now();
        setStatus('success');
        setFeedbackMessage(
          'Thank you — your project inquiry has been delivered. We typically respond within 1–2 business days.'
        );
        setValues(INITIAL_VALUES);
        setTouched({});
        setErrors({});
      } else {
        setStatus('error');
        setFeedbackMessage(
          result?.message ||
            `We could not complete delivery right now. Your details are still saved in the form, or you can email ${fallbackEmail} directly.`
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        `A network error interrupted submission. Your input has been preserved—please try again or write directly to ${fallbackEmail}.`
      );
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Project Inquiry — ${values.service || 'Design Collaboration'}`
  );

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-none border border-rule bg-secondary p-6 sm:p-8 md:p-10"
      aria-describedby="contact-privacy-notice"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inquiry-botcheck">Do not check this box if you are human</label>
        <input
          id="inquiry-botcheck"
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          checked={values.botcheck}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="editorial-label mb-2 block font-semibold text-ink"
          >
            Your Name *
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            placeholder="Alex Santoso"
            className={`min-h-[48px] w-full rounded-none border bg-canvas px-3.5 py-3 text-base text-ink placeholder:text-ink-subtle/60 focus:border-ink focus:outline-none sm:text-sm ${
              errors.name ? 'border-error' : 'border-control'
            }`}
          />
          {errors.name && (
            <p id="error-name" role="alert" className="mt-1.5 text-xs font-medium text-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="editorial-label mb-2 block font-semibold text-ink"
          >
            Email Address *
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={160}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="alex@company.com"
            className={`min-h-[48px] w-full rounded-none border bg-canvas px-3.5 py-3 text-base text-ink placeholder:text-ink-subtle/60 focus:border-ink focus:outline-none sm:text-sm ${
              errors.email ? 'border-error' : 'border-control'
            }`}
          />
          {errors.email && (
            <p id="error-email" role="alert" className="mt-1.5 text-xs font-medium text-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-company"
            className="editorial-label mb-2 block font-semibold text-ink"
          >
            Company <span className="font-normal text-ink-subtle">(Optional)</span>
          </label>
          <input
            id="inquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
            value={values.company}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'error-company' : undefined}
            placeholder="Studio or product name"
            className={`min-h-[48px] w-full rounded-none border bg-canvas px-3.5 py-3 text-base text-ink placeholder:text-ink-subtle/60 focus:border-ink focus:outline-none sm:text-sm ${
              errors.company ? 'border-error' : 'border-control'
            }`}
          />
          {errors.company && (
            <p id="error-company" role="alert" className="mt-1.5 text-xs font-medium text-error">
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="inquiry-budget"
            className="editorial-label mb-2 block font-semibold text-ink"
          >
            Estimated Budget <span className="font-normal text-ink-subtle">(Optional)</span>
          </label>
          <select
            id="inquiry-budget"
            name="budget"
            value={values.budget}
            onChange={handleChange}
            onBlur={handleBlur}
            className="min-h-[48px] w-full rounded-none border border-control bg-canvas px-3.5 py-3 text-base text-ink focus:border-ink focus:outline-none sm:text-sm"
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option.label} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="mt-6 border-0 p-0">
        <legend className="editorial-label mb-2.5 block font-semibold text-ink">
          Service Required *
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {SERVICE_OPTIONS.map((option) => {
            const isSelected = values.service === option.value;
            return (
              <label
                key={option.value}
                className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-none border px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.05em] transition-colors ${
                  isSelected
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-control bg-canvas text-ink hover:border-ink'
                }`}
              >
                <input
                  type="radio"
                  name="service"
                  value={option.value}
                  checked={isSelected}
                  onChange={handleChange}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 shrink-0 ${
                    isSelected ? 'bg-canvas' : 'border border-control'
                  }`}
                />
                <span>{option.value}</span>
              </label>
            );
          })}
        </div>
        {errors.service && (
          <p id="error-service" role="alert" className="mt-1.5 text-xs font-medium text-error">
            {errors.service}
          </p>
        )}
      </fieldset>

      <div className="mt-6">
        <label
          htmlFor="inquiry-description"
          className="editorial-label mb-2 block font-semibold text-ink"
        >
          Project Overview, Goals &amp; Timeline *
        </label>
        <textarea
          id="inquiry-description"
          name="description"
          required
          rows={5}
          maxLength={3000}
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'error-description' : undefined}
          placeholder="Tell us what you are designing, target platforms, and ideal timeline..."
          className={`w-full resize-y rounded-none border bg-canvas px-3.5 py-3 text-base leading-[1.6] text-ink placeholder:text-ink-subtle/60 focus:border-ink focus:outline-none sm:text-sm ${
            errors.description ? 'border-error' : 'border-control'
          }`}
        />
        {errors.description && (
          <p id="error-description" role="alert" className="mt-1.5 text-xs font-medium text-error">
            {errors.description}
          </p>
        )}
      </div>

      <p id="contact-privacy-notice" className="mt-5 text-xs leading-[1.55] text-ink-subtle">
        Your inquiry is sent securely via Web3Forms to {fallbackEmail} solely to respond to your project request.
      </p>

      {status === 'success' && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 border border-ink bg-canvas px-4 py-3.5 text-xs font-medium leading-[1.6] text-ink"
        >
          {feedbackMessage}
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-5 border border-error bg-canvas px-4 py-3.5 text-xs font-medium leading-[1.6] text-ink"
        >
          <p className="m-0">{feedbackMessage}</p>
          <p className="m-0 mt-2">
            Direct fallback:{' '}
            <a
              href={`mailto:${fallbackEmail}?subject=${mailtoSubject}`}
              className="font-semibold underline underline-offset-4 hover:opacity-75"
            >
              {fallbackEmail}
            </a>
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
        <span className="text-xs text-ink-subtle">
          Response window: 1–2 business days
        </span>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 rounded-none border border-ink bg-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] text-canvas transition-colors hover:bg-transparent hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:justify-center"
        >
          <span>{status === 'submitting' ? 'Sending Inquiry...' : 'Send Project Inquiry'}</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </button>
      </div>
    </form>
  );
}
