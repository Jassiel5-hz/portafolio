import '../styles/Contacto.css'

var contactos = [
  {
    id: 'facebook',
    plataforma: 'Facebook',
    valor: 'Jassiel Hernandez',
    colorClass: 'ci-fb',
    href: 'https://facebook.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
          stroke="#185FA5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    plataforma: 'Instagram',
    valor: 'jassielhernandezz',
    colorClass: 'ci-ig',
    href: 'https://instagram.com/jassielhernandezz',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="#993556" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" stroke="#993556" strokeWidth="1.5" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="#993556" />
      </svg>
    ),
  },
  {
    id: 'correo',
    plataforma: 'Correo',
    valor: 'jassielhn2002@gmail.com',
    colorClass: 'ci-mail',
    href: 'mailto:jassielhn2002@gmail.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="4" width="20" height="16" rx="3" stroke="#3B6D11" strokeWidth="1.5" />
        <polyline points="2,4 12,13 22,4" stroke="#3B6D11" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    id: 'telefono',
    plataforma: 'Teléfono',
    valor: '+504 9943-5268',
    colorClass: 'ci-phone',
    href: 'tel:+50499435268',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12.1 19.79 19.79 0 0 1 1.48 3.56 2 2 0 0 1 3.44 1.4h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z"
          stroke="#534AB7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export function Contacto() {
  return (
    <section className="contacto-section" id="contacto">
      <p className="sec-label">Contacto</p>
      <div className="contacto-list">
        {contactos.map((c) => (
          <a key={c.id} className="contacto-row" href={c.href} target="_blank" rel="noreferrer">
            <div className={`contacto-icon ${c.colorClass}`}>{c.icon}</div>
            <div className="contacto-info">
              <p className="contacto-plataforma">{c.plataforma}</p>
              <p className="contacto-valor">{c.valor}</p>
            </div>
            <span className="contacto-arrow">›</span>
          </a>
        ))}
      </div>
    </section>
  )
}
