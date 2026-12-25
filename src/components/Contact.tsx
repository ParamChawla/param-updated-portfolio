import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Aperture, ArrowUpRight, Briefcase, Check, Copy, GitBranch, MapPin, Phone, Send} from 'lucide-react';
import {profile} from '../data/content';
import {Reveal} from './Reveal';

const socials = [
  {label: 'GitHub', handle: '@ParamChawla', href: profile.github, Icon: GitBranch},
  {label: 'LinkedIn', handle: 'in/chawla-param', href: profile.linkedin, Icon: Briefcase},
  {label: 'Instagram', handle: '@_not.param_', href: profile.instagram, Icon: Aperture},
];

const greetings = [
  'Namaste',
  'Hello',
  'ନମସ୍କାର',
  'Bonjour',
  'Hola',
  'こんにちは',
  '안녕하세요',
  'Ciao',
  'Hallo',
  'Olá',
  'Привет',
  '你好',
  'مرحبا',
  'నమస్తే',
];

type FormState = {name: string; email: string; message: string};
type SubmissionState = 'idle' | 'sending' | 'success' | 'error';

const FORM_ENDPOINT = 'https://formspree.io/f/xoewyvoa';

export function Contact() {
  const [form, setForm] = useState<FormState>({name: '', email: '', message: ''});
  const [touched, setTouched] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState>('idle');
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const errors = {
    name: form.name.trim() ? '' : 'Add your name',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? '' : 'Add a valid email address',
    message: form.message.trim().length >= 10 ? '' : 'Tell me a little more (10 characters or more)',
  };

  const setField = (key: keyof FormState) => (value: string) => {
    setSubmission('idle');
    setForm((f) => ({...f, [key]: value}));
  };

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      // Older browsers or unfocused documents: fall back to a hidden selection copy.
      try {
        const helper = document.createElement('textarea');
        helper.value = profile.email;
        helper.readOnly = true;
        helper.className = 'clip-helper';
        helper.setAttribute('aria-hidden', 'true');
        document.body.appendChild(helper);
        helper.select();
        ok = document.execCommand('copy');
        helper.remove();
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    if (submission === 'sending' || errors.name || errors.email || errors.message) return;

    setSubmission('sending');
    try {
      const payload = new FormData();
      payload.append('name', form.name.trim());
      payload.append('email', form.email.trim());
      payload.append('message', form.message.trim());
      payload.append('_subject', `Hello Param, from ${form.name.trim()}`);

      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {Accept: 'application/json'},
        body: payload,
      });

      if (!response.ok) {
        setSubmission('error');
        return;
      }

      setForm({name: '', email: '', message: ''});
      setTouched(false);
      setSubmission('success');
    } catch (error) {
      setSubmission('error');
      if (!(error instanceof Error)) throw error;
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="hello-marquee" aria-hidden="true">
        <div className="hello-track">
          {[0, 1].map((copy) => (
            <div className="hello-group" key={copy}>
              {greetings.map((word, i) => (
                <span className="hello-item" key={`${copy}-${i}`}>
                  {word}
                  <span className="hello-sep">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Greetings in many languages: Namaste, Hello, Bonjour, Hola and more.</span>

      <div className="contact-body section">
        <div className="gridlines" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="container">
          <div className="contact-head">
            <Reveal>
              <p className="folio">05 · Say hello</p>
              <h2 id="contact-title" className="display contact-title">
                Let’s connect<span className="accent-dot">.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="contact-head-side">
              <p>Have a role, a project or just an idea? Drop a line and I’ll get back to you.</p>
            </Reveal>
          </div>

          <div className="contact-grid">
            <div className="contact-copy">
              <Reveal>
                <p className="contact-lede">
                  I’m open to internships, full-time roles and collaborations where software touches the physical
                  world. Email is the fastest way to reach me.
                </p>

                <div className="contact-email-row">
                  <a className="contact-email" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className={`copy-btn${copied ? ' is-copied' : ''}`}
                    onClick={copyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  >
                    {copied ? (
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <ul className="contact-facts">
                  <li>
                    <Phone size={15} strokeWidth={1.8} aria-hidden="true" />
                    <a href={profile.phoneHref}>{profile.phone}</a>
                  </li>
                  <li>
                    <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                    <span>{profile.location}</span>
                  </li>
                </ul>

                <ul className="socials" aria-label="Profiles">
                  {socials.map(({label, handle, href, Icon}) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noreferrer">
                        <Icon size={17} strokeWidth={1.6} aria-hidden="true" className="social-icon" />
                        <span className="social-label">{label}</span>
                        <span className="social-handle">{handle}</span>
                        <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" className="social-arrow" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="place-card">
                  <div className="place-map" aria-hidden="true">
                    <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
                      <path className="place-road place-road--main" d="M-10 96 C 40 72 74 108 118 84 S 180 52 214 70" />
                      <path className="place-road" d="M20 -10 C 44 40 30 82 62 150" />
                      <path className="place-road" d="M132 -10 C 126 36 156 60 148 150" />
                      <path className="place-road" d="M-10 36 C 50 28 98 44 150 30 S 196 22 214 26" />
                      <path className="place-road" d="M-10 118 C 60 106 120 126 214 108" />
                    </svg>
                    <span className="place-pin">
                      <MapPin size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="place-info">
                    <span className="folio">Location</span>
                    <strong>{profile.location}</strong>
                    <span className="place-coords">20.2961° N, 85.8245° E · IST (UTC+5:30)</span>
                    <span className="place-note">
                      Open to internships, full-time roles and collaborations worldwide.
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="contact-form-wrap">
              <form className="contact-form ticks" onSubmit={onSubmit} noValidate>
                <div className="form-head">
                  <h3 className="form-title">Send a message</h3>
                  <p className="form-sub">Fill this in and your message will be sent directly to my inbox.</p>
                </div>

                <div className="form-row">
                  <TextInput
                    label="Name"
                    value={form.name}
                    onChange={setField('name')}
                    htmlName="name"
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    isRequired
                    width="100%"
                    status={touched && errors.name ? {type: 'error', message: errors.name} : undefined}
                  />
                  <TextInput
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={setField('email')}
                    htmlName="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    isRequired
                    width="100%"
                    status={touched && errors.email ? {type: 'error', message: errors.email} : undefined}
                  />
                </div>

                <TextArea
                  label="Message"
                  value={form.message}
                  onChange={setField('message')}
                  rows={5}
                  placeholder="A role, a project or an idea. A few lines is plenty."
                  isRequired
                  width="100%"
                  status={touched && errors.message ? {type: 'error', message: errors.message} : undefined}
                />

                <div className="form-foot">
                  <Button
                    className="btn btn--primary"
                    label={submission === 'sending' ? 'Sending…' : 'Send message'}
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={<Send size={16} strokeWidth={1.8} aria-hidden="true" />}
                    isDisabled={submission === 'sending'}
                  />
                  <p
                    className="form-note"
                    role={submission === 'error' ? 'alert' : 'status'}
                    aria-live={submission === 'error' ? 'assertive' : 'polite'}
                  >
                    {submission === 'sending'
                      ? 'Sending your message…'
                      : submission === 'success'
                        ? 'Message sent. Thanks for getting in touch!'
                        : submission === 'error'
                          ? <>Couldn’t send your message. Please try again or <a href={`mailto:${profile.email}`}>email me directly</a>.</>
                          : 'This form is handled by Formspree. I’ll reply to the email address you provide.'}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
