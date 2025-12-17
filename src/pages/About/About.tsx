import React from 'react';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import ExperienceCard from '../../components/common/ExperienceCard';

const About: React.FC = () => {
  const experiences = [
    {
      company: 'giAfrika – Djibouti (Data-AI Consulting)',
      position: 'Développeur Full Stack',
      duration: 'Novembre 2024 → Aujourd\'hui',
      description: 'Participation au développement d\'une plateforme de mutualisation des services de la DGI de Djibouti (e-timbre, e-enregistrement, e-vignette, e-tva). Développement de microservices en Spring Boot et intégration de modules d\'authentification. Tests unitaires et intégration continue (CI/CD).',
      technologies: ['Java', 'Spring Boot', 'NestJS', 'React', 'PostgreSQL', 'CI/CD'],
      location: 'Djibouti',
      type: 'work' as const,
    },
    {
      company: 'La Poste Sénégal',
      position: 'Stagiaire puis CDD',
      duration: 'Mars 2022 → Octobre 2024',
      description: 'Développement d\'une application de gestion budgétaire et comptable pour la Poste Sénégal. Conception et implémentation d\'API REST sécurisées avec Spring Boot. Intégration front-back avec Angular et gestion des rôles via Keycloak. Rédaction de documentation technique et déploiement Docker.',
      technologies: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'Keycloak', 'Docker'],
      location: 'Sénégal',
      type: 'work' as const,
    },
    {
      company: 'Start-up MEVC (Mon Espace Virtuel Collaboratif)',
      position: 'Collaborateur technique',
      duration: 'Janvier 2020 → Février 2022',
      description: 'Création d\'un système d\'information intégré pour la gestion des demandes administratives au sein d\'établissements d\'enseignement supérieur. Modélisation des entités et développement des services backend Spring Boot.',
      technologies: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
      location: 'Remote',
      type: 'work' as const,
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <SectionTitle
            title="À Propos de Moi"
            subtitle="Découvrez mon parcours, mes passions et ce qui me motive dans le développement"
            centered
          />
        </div>

        {/* Personal Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <img
              src="/images/profile.png"
              alt="Profile"
              className="w-full max-w-md mx-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Architecte de Solutions Digitales Innovantes
            </h3>
            <div className="space-y-5 text-gray-700 leading-relaxed text-lg">
              <p>
                <strong className="text-blue-600">Diplômé d'un Master en Informatique</strong>, je suis un 
                développeur full stack passionné avec plus de <strong className="text-blue-600">5 années 
                d'expertise Java/Spring Boot</strong>. Ma mission ? Transformer des idées complexes en 
                solutions digitales robustes qui impactent positivement des milliers d'utilisateurs.
              </p>
              <p>
                Mon approche technique s'articule autour d'un écosystème maîtrisé : 
                <strong> Java/Spring Boot</strong> pour des backends scalables, 
                <strong> Angular/React</strong> pour des interfaces utilisateur modernes, et 
                <strong> PostgreSQL/MySQL</strong> pour une gestion optimale des données. 
                Je excelle particulièrement dans l'<strong>architecture microservices</strong>, 
                l'intégration d'<strong>authentification sécurisée (Keycloak)</strong>, et le 
                <strong>déploiement automatisé (Docker/CI-CD)</strong>.
              </p>
              <p>
                Actuellement <strong className="text-green-600">Développeur Full Stack chez giAfrika</strong> 
                à Djibouti, je contribue au développement de plateformes gouvernementales stratégiques 
                (e-timbre, e-enregistrement, e-vignette) qui modernisent les services publics. 
                Mon parcours riche inclut des réalisations marquantes chez <strong>La Poste Sénégal</strong> 
                (gestion budgétaire) et des innovations EdTech avec la <strong>start-up MEVC</strong>.
              </p>
              <p className="text-gray-800 font-medium bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                💡 <strong>Ma philosophie :</strong> Allier excellence technique et impact business pour 
                créer des solutions qui ne se contentent pas de fonctionner, mais qui transforment 
                véritablement l'expérience utilisateur et optimisent les processus métier.
              </p>
            </div>
            <div className="mt-8 flex gap-4">
              <Button>
                Télécharger mon CV
              </Button>
              <Button variant="outline">
                Me contacter
              </Button>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="mb-20">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold text-center mb-8">Quelques Chiffres Clés</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">5+</div>
                <div className="text-blue-100">Années d'expérience Java</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">3</div>
                <div className="text-blue-100">Entreprises accompagnées</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">10+</div>
                <div className="text-blue-100">Projets réalisés</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">14</div>
                <div className="text-blue-100">Technologies maîtrisées</div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div>
          <SectionTitle
            title="Mon Parcours"
            subtitle="Expériences professionnelles et formation qui ont façonné mes compétences"
            centered
          />
          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <ExperienceCard key={index} {...experience} />
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20">
          <SectionTitle
            title="Mes Valeurs"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h4>
              <p className="text-gray-600">
                Je m'efforce toujours de livrer un travail de la plus haute qualité, 
                en respectant les meilleures pratiques du développement.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h4>
              <p className="text-gray-600">
                J'aime explorer de nouvelles technologies et approches pour créer 
                des solutions innovantes et efficaces.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Collaboration</h4>
              <p className="text-gray-600">
                Je crois en la puissance du travail d'équipe et de la communication 
                pour mener à bien les projets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
