
import { useEffect, useState } from 'react'

function Accueil() {
  const [github, setGithub] = useState(null)
  const [loading, setLoading] = useState(true)

  // Récupération des informations GitHub au chargement
  useEffect(() => {
    fetch('https://api.github.com/users/github-john-doe')
      .then((response) => {
        if (!response.ok) throw new Error('Profil indisponible')
        return response.json()
      })
      .then((data) => setGithub(data))
      .catch(() => setGithub(null))
      .finally(() => setLoading(false))
  }, [])

  const skills = [
    { name: 'HTML5', level: 90 },
    { name: 'CSS3', level: 85 },
    { name: 'JavaScript', level: 75 },
    { name: 'React', level: 70 },
    { name: 'Bootstrap', level: 85 },
  ]

  return (
    <>
      {/* Présentation principale */}
      <section className="hero-home d-flex align-items-center text-center text-white">
        <div className="container">
          <h1>Bonjour, je suis John Doe</h1>
          <h2>Développeur Web</h2>
          <p>Bienvenue sur mon portfolio professionnel.</p>

          <button
            className="btn btn-primary btn-lg mt-3"
            data-bs-toggle="modal"
            data-bs-target="#githubModal"
          >
            En savoir plus
          </button>
        </div>
      </section>

      {/* Présentation et compétences */}
      <section className="container py-5">
        <div className="row g-5">
          <div className="col-md-6">
            <h2 className="border-bottom border-primary border-3 pb-3">
              À propos
            </h2>
            <p className="mt-4">
              Je suis John Doe, développeur Web passionné par la création
              de sites internet modernes, accessibles et responsives.
              J'aime concevoir des interfaces agréables et proposer
              des solutions adaptées aux besoins de mes clients.
            </p>
            <p>
              Mon objectif est de mettre mes compétences techniques
              et ma créativité au service de projets numériques.
            </p>
          </div>

          <div className="col-md-6">
            <h2 className="border-bottom border-primary border-3 pb-3">
              Mes compétences
            </h2>

            {skills.map((skill) => (
              <div className="mt-3" key={skill.name}>
                <div className="d-flex justify-content-between">
                  <strong>{skill.name}</strong>
                  <span>{skill.level}%</span>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${skill.level}%` }}
                    aria-valuenow={skill.level}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-label={skill.name}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fenêtre modale GitHub */}
      <div
        className="modal fade"
        id="githubModal"
        tabIndex="-1"
        aria-labelledby="githubModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="githubModalLabel">
                Mon profil GitHub
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Fermer"
              ></button>
            </div>

            <div className="modal-body text-center">
              {loading ? (
                <p>Chargement du profil...</p>
              ) : github ? (
                <>
                  <img
                    src={github.avatar_url}
                    alt="Avatar GitHub de John Doe"
                    className="rounded-circle mb-3"
                    width="100"
                    height="100"
                  />
                  <h4>{github.name || github.login}</h4>
                  <p>{github.bio || 'Développeur Web'}</p>
                  <p>Projets publics : {github.public_repos}</p>
                  <p>Abonnés : {github.followers}</p>
                  <a
                    href={github.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-dark"
                  >
                    Voir mon GitHub
                  </a>
                </>
              ) : (
                <p>Impossible de récupérer le profil GitHub pour le moment.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Accueil
