import { Link } from 'react-router-dom'

const T = {
    goldLight: '#F0C84A',
    greenDark: '#1B4332',
}

export default function SpicesNavbar() {
    const linkStyle = {
        color: '#000',
        textDecoration: 'none',
        fontFamily: 'sans-serif',
        fontWeight: 700,
        fontSize: '0.72rem',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        padding: '0.6rem 1rem',
        borderRadius: '999px',
    }

    return (
        <nav style={{ background: T.goldLight, padding: '0.9rem 0', position: 'sticky', top: 0, zIndex: 100 }}>
            <div className="container-page" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                        src="/images/velmora-logo.png"
                        alt="Velmora logo"
                        style={{ width: '42px', height: '42px', objectFit: 'contain', flexShrink: 0 }}
                    />
                    <p style={{ color: T.greenDark, fontFamily: "'Cormorant Garamond',serif", fontSize: '1.45rem', fontWeight: 700, margin: 0 }}>
                        Velmora Spices
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                    <Link to="/spices-range" style={linkStyle}>Home</Link>
                    <Link to="/ninesignaturespices" style={linkStyle}>Range of Spices</Link>
                    <Link to="/contact" style={linkStyle}>Contact</Link>
                </div>
            </div>
        </nav>
    )
}
