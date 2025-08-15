'use client'

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container-max section-padding">
        <h2 className="text-4xl font-bold text-center mb-12">Me Contacter</h2>
        <div className="max-w-2xl mx-auto">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-200"
            >
              Envoyer
            </button>
          </form>
          
          <div className="mt-12 text-center space-y-2">
            <p className="text-gray-600">
              Vous pouvez aussi me joindre directement :
            </p>
            <p className="text-gray-800 font-medium">
              <a href="mailto:diawthiam28@gmail.com" className="text-primary hover:underline">
                diawthiam28@gmail.com
              </a>
            </p>
            <p className="text-gray-800 font-medium">
              <a href="tel:+33769943577" className="text-primary hover:underline">
                +33 7 69 94 35 77
              </a>
            </p>
            <p className="text-gray-600">Lille, France</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
