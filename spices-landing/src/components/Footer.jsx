import { Link } from 'react-router-dom'

const brand = {
    name: 'Velmora',
    logo: '/images/velmora-logo.png',
    phone: '+91 99441 96216',
    email: 'velmoraoils@gmail.com',
    website: 'www.velmoraoilsandspices.com',
}

const footerStyles = {
    background: '#fff',
    borderTop: '1px solid rgba(27,67,50,0.1)',
    color: '#1B4332',
}

const footerContainer = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '3rem 2rem',
    display: 'grid',
    gap: '1.5rem',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
}

const sectionHeading = {
    fontSize: '1rem',
    marginBottom: '1rem',
    fontWeight: 700,
}

const linkStyle = {
    color: '#1B4332',
    textDecoration: 'none',
    fontSize: '0.95rem',
}

const smallText = {
    fontSize: '0.9rem',
    color: 'rgba(27,67,50,0.8)',
    lineHeight: 1.6,
}

export default function Footer() {
    return (
        <footer style={footerStyles}>
            <div style={footerContainer}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
                        <img
                            src={brand.logo}
                            alt={`${brand.name} logo`}
                            style={{ width: '48px', height: '48px', borderRadius: '14px', objectFit: 'cover' }}
                        />
                        <div>
                            <p style={{ margin: 0, fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(27,67,50,0.7)' }}>
                                Essential Oils and Spices
                            </p>
                            <p style={{ margin: 0, fontSize: '1.8rem', fontWeight: 700, letterSpacing: '0.04em', color: 'rgb(45, 106, 79)' }}>
                                {brand.name}
                            </p>
                        </div>
                    </Link>
                    <p style={{ ...smallText, maxWidth: '28rem' }}>
                        Discover premium essential oils and exotic spices at Velmora. Our pure, therapeutic-grade essential oils are steam-distilled and chemical-free. We also offer handpicked natural spices — perfect for your kitchen and wellness needs.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <a href="https://www.instagram.com/velmora.oils.spices?igsh=cXN5NDZ5MjkzOWJ6&utm_source=qr" aria-label="Instagram">
                            <img src="/images/instagram.png" alt="Instagram" style={{ width: '28px', height: '28px', opacity: 0.8 }} />
                        </a>
                        <a href="https://www.facebook.com/profile.php?id=61582187160767" aria-label="Facebook">
                            <img src="/images/facebook.png" alt="Facebook" style={{ width: '28px', height: '28px', opacity: 0.8, borderRadius: '999px' }} />
                        </a>
                        <a href="https://www.linkedin.com/in/kamesh-raj-a238933b4?utm_source=share_via&utm_content=profile&utm_medium=member_android" aria-label="LinkedIn">
                            <img src="/images/linkedin.png" alt="LinkedIn" style={{ width: '28px', height: '28px', opacity: 0.8 }} />
                        </a>
                    </div>
                </div>

                <div>
                    <h3 style={sectionHeading}>About</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                        <li><span style={linkStyle}>Pure Essential Oils</span></li>
                        <li><span style={linkStyle}>Therapeutic Grade</span></li>
                        <li><span style={linkStyle}>Organic & Natural</span></li>
                        <li><span style={linkStyle}>Aromatherapy Benefits</span></li>
                    </ul>
                </div>

                <div>
                    <h3 style={sectionHeading}>Quick Links</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                        <li><Link to="/spices-range" style={linkStyle}>Home</Link></li>
                        <li><Link to="/ninesignaturespices" style={linkStyle}>Range of Spices</Link></li>
                        <li><Link to="/contact" style={linkStyle}>Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 style={sectionHeading}>Contact</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem', color: 'rgba(27,67,50,0.8)' }}>
                        <li><strong>Phone:</strong> {brand.phone}</li>
                        <li><strong>Email:</strong> {brand.email}</li>
                        <li><strong>Website:</strong> {brand.website}</li>
                    </ul>
                </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(27,67,50,0.1)', padding: '1.25rem 2rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', fontSize: '0.9rem', color: 'rgba(27,67,50,0.7)' }}>
                    <p style={{ margin: 0 }}>
                        © 2026 Velmora Essential Oils and Spices. All Rights Reserved.
                    </p>
                    <p style={{ margin: 0 }}>
                        Designed by <a href="https://www.seyontech.in/" target="_blank" rel="noreferrer" style={{ color: '#1B4332', textDecoration: 'underline' }}>Seyontech Digital Media Solutions</a>
                    </p>
                </div>
            </div>
        </footer>
    )
}

