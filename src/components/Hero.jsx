import '../styles/Hero.css'

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-avatar-wrap">
        <div className="hero-avatar">JH</div>
        <div className="hero-badge" title="Disponible"></div>
      </div>
      <div className="hero-text">
        <p className="hero-eyebrow">Estudiante universitario</p>
        <h1 className="hero-name">
          Jassiel Antonio<br />Hernández Zelaya
        </h1>
        <p className="hero-role">
          Ingeniería en Ciencias de la Computación<br />
          Universidad Católica de Honduras
        </p>
        <div className="hero-tags">
          <span className="tag tag-purple">Desarrollo web</span>
          <span className="tag tag-teal">Backend</span>
          <span className="tag tag-gray">Honduras</span>
        </div>
      </div>
    </section>
  )
}
