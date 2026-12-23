
const services = [
  {
    icon: 'bi-brush',
    title: 'Conception de sites web',
    description: 'Création de sites web modernes, élégants et adaptés à tous les écrans.'
  },
  {
    icon: 'bi-code-slash',
    title: 'Développement web',
    description: 'Développement de fonctionnalités personnalisées avec HTML, CSS, JavaScript et React.'
  },
  {
    icon: 'bi-search',
    title: 'Référencement SEO',
    description: 'Optimisation du référencement naturel pour améliorer la visibilité sur les moteurs de recherche.'
  }
]

function Services() {
  return (
    <main className="container py-5">
      <div className="text-center mb-5">
        <h1>Mon offre de services</h1>
        <p>Découvrez les prestations que je propose.</p>
        <div className="section-line"></div>
      </div>

      <div className="row g-4">
        {services.map((service) => (
          <div className="col-md-4" key={service.title}>
            <div className="card service-card h-100 text-center p-4">
              <div className="service-icon mb-3">
                <i className={`bi ${service.icon}`}></i>
              </div>
              <div className="card-body">
                <h2 className="h4 card-title">{service.title}</h2>
                <p className="card-text">{service.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Services
