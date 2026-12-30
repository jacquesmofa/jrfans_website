import { useState, type FormEvent, type ReactNode } from 'react';
import { mailto, SITE } from '../../content/site';

/**
 * Opens the visitor's own email app with the message ready for the church. It never says "sent":
 * the visitor presses Send there. (A free Web3Forms key made with the church's address would send directly.)
 */
export default function EmailForm({ subject, button, children }: { subject: (d: FormData) => string; button: string; children: ReactNode }) {
  const [opened, setOpened] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const names = [...new Set([...data.keys()])];
    const body = names
      .map((n) => [n, data.getAll(n).map(String).filter(Boolean).join(', ')])
      .filter(([, v]) => v)
      .map(([n, v]) => `${n}: ${v}`)
      .join('\n');
    window.location.href = mailto(subject(data), body);
    setOpened(true);
  };

  return (
    <form onSubmit={submit} className="grid gap-5">
      {children}
      <div>
        <button type="submit" className="btn-iris w-full sm:w-auto">
          {button}
        </button>
      </div>
      {opened && (
        <p role="status" className="m-0 rounded-2xl bg-sun-100 px-5 py-4">
          <strong>One last step:</strong> your email app is open with your message ready. Press Send there. If it did not open, write to{' '}
          <a className="link break-all" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}

export function Field({ label, name, type = 'text', required = false, autoComplete }: { label: string; name?: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label className="grid gap-1.5 font-bold">
      {label}
      <input className="field font-normal" name={name ?? label} type={type} required={required} autoComplete={autoComplete} />
    </label>
  );
}
