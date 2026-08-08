import { ProyectoCard } from './ProyectoCard'
import { proyectos } from '../data/proyectos'
import '../styles/Proyectos.css'

export function Proyectos() {
  return (
    <section className="proyectos" id="proyectos">
      <p className="sec-label">Proyectos</p>
      <div className="proyectos-grid">
        {proyectos.map((p) => (
          <ProyectoCard key={p.id} proyecto={p} />
        ))}
      </div>
    </section>
  )
}
