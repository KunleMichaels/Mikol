import { site } from '../config'

export default function Nav() {
  return (
    <nav>
      <div className="wrap nav-inner">
        <a className="brand" href="#top" aria-label={`${site.brand} home`}>
          <img className="brand-mark" src="/logo-mark.svg" width="30" height="30" alt="" />
          {site.brand}
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#stack">Stack</a>
          <a href="#approach">Approach</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="nav-cta">Start a project</a>
      </div>
    </nav>
  )
}
