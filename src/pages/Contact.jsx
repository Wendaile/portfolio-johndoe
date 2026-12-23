
import { useState } from 'react'

function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
    event.target.reset()
  }

  return (
    <main className="container py-5">
      <div className="text-center mb-5">
        <h1>Contact</h1>
        <p>Pour me contacter, merci de compléter le formulaire ci-dessous.</p>
        <div className="section-line"></div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h2 className="h4 mb-4">Formulaire de contact</h2>

          {sent && (
            <div className="alert alert-success">
              Votre message a bien été pris en compte !
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Nom</label>
              <input type="text" className="form-control" id="name" required />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Adresse e-mail</label>
              <input type="email" className="form-control" id="email" required />
            </div>

            <div className="mb-3">
              <label htmlFor="subject" className="form-label">Sujet</label>
              <input type="text" className="form-control" id="subject" required />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea className="form-control" id="message" rows="5" required></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Envoyer
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default Contact
