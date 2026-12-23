
const projects = [
  {
    title: 'Fresh Food',
    description: 'Site vitrine pour un restaurant.',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352',
    category: 'Site web'
  },
  {
    title: 'Restaurant Akira',
    description: 'Site de présentation pour un restaurant japonais.',
    image: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b',
    category: 'Site web'
  },
  {
    title: 'Espace bien-être',
    description: 'Site web dédié au bien-être et à la détente.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef',
    category: 'Site web'
  },
  {
    title: 'SEO',
    description: 'Projet d’optimisation du référencement naturel.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f',
    category: 'Référencement'
  },
  {
    title: 'Application mobile',
    description: 'Conception d’une interface pour application mobile.',
    image: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37',
    category: 'Application'
  },
  {
    title: 'Site e-commerce',
    description: 'Création d’une boutique en ligne.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d',
    category: 'E-commerce'
  }
]

function Realisations() {
  return (
    <main className="container py-5">
      <div className="text-center mb-5">
        <h1>Portfolio</h1>
        <p>Découvrez quelques-uns de mes projets réalisés.</p>
        <div className="section-line"></div>
      </div>

      <div className="row g-4">
        {projects.map((project) => (
          <div className="col-md-6 col-lg-4" key={project.title}>
            <div className="card project-card h-100">
              <img
                src={project.image}
                className="card-img-top"
                alt={project.title}
              />
              <div className="card-body text-center">
                <h2 className="h5 card-title">{project.title}</h2>
                <p className="card-text">{project.description}</p>
                <span className="badge bg-primary">{project.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Realisations
