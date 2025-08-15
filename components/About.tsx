'use client'

const About = () => {
  const skills = [
    'HTML5', 'CSS3', 'JavaScript', 'React', 'Git', 'GitHub', 
    'Power BI', 'SAGE100', 'Suite Office', 'Méthodes Agiles'
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-max section-padding">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">À propos de moi</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Management & Développement Web</h3>
              <p className="text-gray-600 mb-4">
                Titulaire d’un Bachelor en Gestion (spécialisation Marketing) et actuellement en 
                Master STAPS Management du Sport à l’Université de Lille, je combine 
                management, communication et technologies numériques pour accompagner 
                la croissance des organisations.
              </p>
              <p className="text-gray-600 mb-6">
                Passionné par le digital et le développement web, je renforce mes compétences 
                techniques via une formation Full Stack. J’aime relever des défis, 
                apprendre continuellement et transformer des idées en solutions concrètes.
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Localisation :</h4>
                  <p className="text-gray-600">Lille, France</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Téléphone :</h4>
                  <p className="text-gray-600">+33 7 69 94 35 77</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Email :</h4>
                  <p className="text-gray-600">diawthiam28@gmail.com</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-4">Compétences Techniques</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
