
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row g-4">

          <div className="col-md-4">
            <h5>John Doe</h5>
            <p>Développeur Web</p>
            <p>Adresse : Paris, France</p>
            <p>Téléphone : 06 00 00 00 00</p>
            <p>Email : john.doe@example.com</p>
            <div className="d-flex gap-3">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <h5>Pages</h5>
            <ul className="list-unstyled">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/realisations">Réalisations</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Dernières réalisations</h5>
            <ul className="list-unstyled">
              <li><Link to="/realisations">Site web professionnel</Link></li>
              <li><Link to="/realisations">Application mobile</Link></li>
              <li><Link to="/realisations">Boutique en ligne</Link></li>
            </ul>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © {new Date().getFullYear()} John Doe - Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}

export default Footer
