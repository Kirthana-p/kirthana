import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react'
import { LinkedinIcon } from './BrandIcons.jsx'
import { profile } from '../data/resumeData.js'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const CONTACT_ITEMS = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}` },
  { icon: LinkedinIcon, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend is wired up — this opens the visitor's mail client pre-filled
    // with the message, addressed to Kirthana's resume email.
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section-pad">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          description="Have an opening for a QA role, or want to talk testing? I'd love to hear from you."
        />

        <div className="grid md:grid-cols-[0.9fr,1.1fr] gap-8">
          <Reveal className="space-y-4">
            {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={label === 'LinkedIn' ? '_blank' : undefined}
                rel={label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 glass rounded-2xl p-5 shadow-glass dark:shadow-glass-dark hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gradient flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-ink/45 dark:text-paper/45">{label}</p>
                  <p className="font-medium text-sm break-all">{value}</p>
                </div>
              </a>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-8 shadow-glass dark:shadow-glass-dark space-y-5"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-ink/10 dark:border-white/10 focus:border-brand-purple outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-ink/10 dark:border-white/10 focus:border-brand-purple outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-ink/10 dark:border-white/10 focus:border-brand-purple outline-none transition-colors resize-none"
                  placeholder="Tell me a bit about the opportunity..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-gradient text-white font-medium shadow-glow"
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={17} /> Opening your mail app…
                  </>
                ) : (
                  <>
                    <Send size={17} /> Send Message
                  </>
                )}
              </motion.button>
              <p className="text-xs text-ink/40 dark:text-paper/40 text-center">
                Submitting opens your email client — this form isn't wired to a backend yet.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
