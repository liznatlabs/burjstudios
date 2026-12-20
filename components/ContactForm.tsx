'use client';

import { useState } from 'react';
import { services } from '@/lib/services';
import { site, whatsappLink } from '@/lib/site';

const options = [...services.map((s) => s.short), 'Something else'];

/** No backend: the brief opens WhatsApp or the visitor's mail app with the details filled in. */
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', brand: '', type: options[0], msg: '' });
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const message = () => {
    const name = form.name.trim(), brand = form.brand.trim(), msg = form.msg.trim();
    const who = name ? `I'm ${name}${brand ? ` from ${brand}` : ''}.` : brand ? `I'm from ${brand}.` : '';
    return `Hi Burj Studio, ${who}\nLooking for: ${form.type}${msg ? `\n\n${msg}` : ''}`;
  };

  const sendWhatsApp = () => {
    const url = whatsappLink(message());
    if (!window.open(url, '_blank')) window.location.href = url; // fall back if the popup is blocked
  };
  const sendEmail = () => {
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${form.type}`)}&body=${encodeURIComponent(message())}`;
  };

  return (
    <form
      className="brief reveal"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        sendWhatsApp();
      }}
    >
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" value={form.name} onChange={set('name')} />
      </div>
      <div className="field">
        <label htmlFor="f-brand">Brand or company</label>
        <input id="f-brand" name="brand" type="text" autoComplete="organization" value={form.brand} onChange={set('brand')} />
      </div>
      <div className="field field--full">
        <label htmlFor="f-type">What do you need?</label>
        <select id="f-type" name="type" value={form.type} onChange={set('type')}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="f-msg">A few lines about the project</label>
        <textarea id="f-msg" name="msg" rows={4} value={form.msg} onChange={set('msg')} />
      </div>
      <div className="brief__send">
        <button className="btn btn--gold" type="submit">
          Send on WhatsApp
        </button>
        <button className="btn btn--ghost" type="button" onClick={sendEmail}>
          Send by email
        </button>
      </div>
    </form>
  );
}
