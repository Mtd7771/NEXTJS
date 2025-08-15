'use client'

const Projects = () => {
  const projectList = [
    {
      title: 'Portfolio Personnel',
      description:
        "Développement d'un site personnel en React/Next.js pour présenter mon parcours, mes compétences et mes projets.",
      link: 'https://github.com/Mtd7771/secondTYPESCRIPT', 
    },
    {
      title: 'Dashboard Power BI',
      description:
        "Création d'un tableau de bord interactif pour analyser des données de formation et faciliter le reporting stratégique.",
      link: 'https://github.com/Mtd7771/secondTYPESCRIPT', 
    },
    {
      title: 'Application Web Responsive',
      description:
        "Projet de formation Full Stack : conception d'une application web responsive avec React, Node.js et MongoDB.",
      link: '', 
    },
  ]

  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="container-max section-padding">
        <h2 className="text-4xl font-bold text-center mb-12">Mes Projets</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projectList.map((project) => (
            <div
              key={project.title}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                Voir le projet
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
