import { site } from '../config'

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-inner">
        <div>
          © {new Date().getFullYear()} {site.brand} — Software Consultancy · {site.location}
        </div>
        <div>Fullstack engineering · Developer experience · Fintech</div>
      </div>
    </footer>
  )
}
