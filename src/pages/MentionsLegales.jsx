
function MentionsLegales() {
  return (
    <main className="container py-5">
      <div className="text-center mb-5">
        <h1>Mentions légales</h1>
        <div className="section-line"></div>
      </div>

      <section className="mb-4">
        <h2 className="h4">1. Éditeur du site</h2>
        <p>Nom : John Doe</p>
        <p>Adresse : 10 rue de Paris, 75000 Paris</p>
        <p>Email : john.doe@example.com</p>
        <p>Téléphone : 06 00 00 00 00</p>
      </section>

      <section className="mb-4">
        <h2 className="h4">2. Hébergement</h2>
        <p>Le site est hébergé par GitHub Pages.</p>
        <p>GitHub, Inc. - 88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis.</p>
      </section>

      <section className="mb-4">
        <h2 className="h4">3. Propriété intellectuelle</h2>
        <p>
          L'ensemble des contenus présents sur ce site (textes, images et éléments
          graphiques) est protégé par le droit de la propriété intellectuelle.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="h4">4. Données personnelles</h2>
        <p>
          Les informations envoyées via le formulaire de contact sont utilisées
          uniquement pour répondre aux demandes.
        </p>
      </section>
    </main>
  )
}

export default MentionsLegales
