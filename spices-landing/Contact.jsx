import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import SpicesNavbar from './src/components/SpicesNavbar.jsx'

const contact = {
  name: 'Kamesh Raj . E',
  title: 'Founder & CEO',
  phone: '+91 99441 96216',
  email: 'velmoraoils@gmail.com',
  website: 'www.velmoraoilsandspices.com',
}

const T = {
  greenDark: '#1B4332',
  green: '#2D6A4F',
  greenMid: '#40916C',
  greenTint: '#F0FAF4',
  gold: '#C9961A',
  goldLight: '#F0C84A',
  white: '#FFFFFF',
  offWhite: '#F8F6F0',
  muted: '#5C6B5E',
  charcoal: '#1A1A1A',
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Lora:wght@400;500&display=swap');

  .container-page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  .contact-wrap {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-family: sans-serif;
  }

  .contact-left {
    background: linear-gradient(160deg, #1B4332 0%, #2D6A4F 60%, #1a3d2e 100%);
    padding: 4rem 3.5rem;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .contact-left::before {
    content: '';
    position: absolute;
    top: -120px;
    right: -120px;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(240,200,74,0.12) 0%, transparent 70%);
    pointer-events: none;
  }

  .contact-left::after {
    content: '';
    position: absolute;
    bottom: -80px;
    left: -80px;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(240,200,74,0.07) 0%, transparent 70%);
    pointer-events: none;
  }

  .contact-eyebrow {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2.5rem;
  }

  .contact-eyebrow-line {
    width: 2rem;
    height: 2px;
    background: #F0C84A;
    flex-shrink: 0;
  }

  .contact-eyebrow-text {
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: #F0C84A;
  }

  .contact-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.4rem, 4vw, 3.2rem);
    font-weight: 700;
    color: #fff;
    line-height: 1.1;
    margin: 0 0 1rem;
  }

  .contact-subtext {
    font-family: 'Lora', Georgia, serif;
    font-size: 0.95rem;
    color: rgba(255,255,255,0.65);
    line-height: 1.8;
    margin: 0 0 2.5rem;
    max-width: 26rem;
  }

  .contact-info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .contact-info-item {
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 1rem;
    padding: 1.1rem 1.25rem;
    backdrop-filter: blur(4px);
    transition: background 0.3s ease, border-color 0.3s ease;
  }

  .contact-info-item:hover {
    background: rgba(255,255,255,0.1);
    border-color: rgba(240,200,74,0.3);
  }

  .contact-info-label {
    font-size: 0.55rem;
    font-weight: 700;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #F0C84A;
    margin: 0 0 0.4rem;
  }

  .contact-info-value {
    font-family: 'Lora', serif;
    font-size: 0.82rem;
    color: rgba(255,255,255,0.85);
    line-height: 1.5;
    margin: 0;
    word-break: break-all;
  }

  .contact-divider {
    height: 1px;
    background: linear-gradient(to right, rgba(240,200,74,0.4), transparent);
    margin: 1.75rem 0;
  }

  .contact-person-card {
    display: flex;
    align-items: center;
    gap: 1rem;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 1rem;
    padding: 1.25rem 1.4rem;
  }

  .contact-person-avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #C9961A, #F0C84A);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem;
    font-weight: 700;
    color: #1B4332;
    flex-shrink: 0;
  }

  .contact-person-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.05rem;
    font-weight: 700;
    color: #fff;
    margin: 0 0 0.2rem;
  }

  .contact-person-title {
    font-size: 0.68rem;
    color: rgba(255,255,255,0.5);
    margin: 0;
    letter-spacing: 0.05em;
  }

  .contact-response-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    background: rgba(240,200,74,0.12);
    border: 1px solid rgba(240,200,74,0.25);
    border-radius: 999px;
    padding: 0.35rem 0.9rem;
    margin-top: 1.25rem;
  }

  .contact-response-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #F0C84A;
    animation: pulse-dot 2s ease-in-out infinite;
  }

  @keyframes pulse-dot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  .contact-response-text {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #F0C84A;
  }

  .contact-right {
    background: #F8F6F0;
    padding: 4rem 3.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .contact-form-heading {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2rem;
    font-weight: 700;
    color: #1B4332;
    margin: 0 0 0.5rem;
  }

  .contact-form-sub {
    font-family: 'Lora', serif;
    font-size: 0.88rem;
    color: #5C6B5E;
    margin: 0 0 2rem;
    line-height: 1.7;
  }

  .form-group {
    margin-bottom: 1.25rem;
  }

  .form-label {
    display: block;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #1B4332;
    margin-bottom: 0.5rem;
  }

  .form-input,
  .form-textarea {
    width: 100%;
    border-radius: 1rem;
    border: 1px solid rgba(27,67,50,0.12);
    background: #fff;
    padding: 1rem 1.1rem;
    font-size: 0.95rem;
    color: #1B4332;
    outline: none;
    box-shadow: inset 0 4px 12px rgba(27,67,50,0.05);
  }

  .form-textarea {
    min-height: 180px;
    resize: vertical;
  }

  .form-button {
    background: #1B4332;
    color: #fff;
    border: none;
    border-radius: 999px;
    padding: 1rem 1.5rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    cursor: pointer;
  }

  .contact-note {
    margin-top: 2rem;
    font-size: 0.85rem;
    color: rgba(27,67,50,0.8);
    line-height: 1.8;
  }

  @media (max-width: 960px) {
    .contact-wrap {
      grid-template-columns: 1fr;
    }

    .contact-left,
    .contact-right {
      padding: 3rem 1.75rem;
    }

    .contact-info-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .contact-left {
      padding: 2.5rem 1.25rem;
    }

    .contact-right {
      padding: 2.5rem 1.25rem;
    }
  }
`

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Contact Velmora Spices | Export Inquiry'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', 'Contact Velmora Spices for export inquiries, sample requests, and trade partnerships. Premium Indian spice sourcing with global compliance.')
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 700))
    setSubmitting(false)
    toast.success('Your message has been submitted. We will reach out shortly.')
    setValues({ name: '', email: '', message: '' })
  }

  return (
    <div style={{ background: T.offWhite, minHeight: '100vh' }}>
      <style>{css}</style>
      <SpicesNavbar />
      <div className="contact-wrap">
        <div className="contact-left">
          <div>
            <div className="contact-eyebrow">
              <span className="contact-eyebrow-line" />
              <p className="contact-eyebrow-text">Reach our spice export team</p>
            </div>
            <h1 className="contact-heading">Let's talk about your next spice shipment.</h1>
            <p className="contact-subtext">Whether you need a new supplier, certification details, or a custom export quote, our team is ready to support your global sourcing needs.</p>
            <div className="contact-info-grid">
              <div className="contact-info-item">
                <p className="contact-info-label">Phone</p>
                <p className="contact-info-value">{contact.phone}</p>
              </div>
              <div className="contact-info-item">
                <p className="contact-info-label">Email</p>
                <p className="contact-info-value">{contact.email}</p>
              </div>
            </div>
            <div className="contact-person-card">
              <span className="contact-person-avatar">K</span>
              <div>
                <p className="contact-person-name">{contact.name}</p>
                <p className="contact-person-title">{contact.title}</p>
              </div>
            </div>
            <div className="contact-response-badge">
              <span className="contact-response-dot" />
              <span className="contact-response-text">Typically responds in under 2 hours</span>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <h2 className="contact-form-heading">Send an inquiry</h2>
          <p className="contact-form-sub">Tell us about your spice requirements or export destination, and we'll send you a tailored proposal.</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input id="name" name="name" value={values.name} onChange={handleChange} className="form-input" required />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" name="email" type="email" value={values.email} onChange={handleChange} className="form-input" required />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea id="message" name="message" value={values.message} onChange={handleChange} className="form-textarea" required />
            </div>
            <button type="submit" disabled={submitting} className="form-button">
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
          <p className="contact-note">We export premium spices worldwide with FSSAI, APEDA, and NPOP documentation available for international trade.</p>
        </div>
      </div>
    </div>
  )
}
