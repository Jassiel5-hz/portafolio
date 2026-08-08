import '../styles/ProyectoCard.css'

export function ProyectoCard({ proyecto }) {
  return (
    <div className="proyecto-card">
      <div className="proyecto-header" style={{ borderLeft: `4px solid ${proyecto.color}` }}>
        <div className="proyecto-top">
          <h3 className="proyecto-nombre">{proyecto.nombre}</h3>
          <span
            className="proyecto-tipo"
            style={{ background: proyecto.colorBg, color: proyecto.color }}
          >
            {proyecto.tipo}
          </span>
        </div>
        <span className="proyecto-clase">{proyecto.clase}</span>
      </div>

      <p className="proyecto-desc">{proyecto.descripcion}</p>

      <div className="proyecto-aporte">
        <p className="aporte-label">Mi aporte</p>
        <p className="aporte-text">{proyecto.aporte}</p>
      </div>

      <div className="proyecto-techs">
        {proyecto.tecnologias.map((tech) => (
          <span key={tech} className="tech-badge">{tech}</span>
        ))}
      </div>
    </div>
  )
}
