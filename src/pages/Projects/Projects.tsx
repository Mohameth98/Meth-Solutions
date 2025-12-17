import React, { useState } from 'react';
import SectionTitle from '../../components/ui/SectionTitle';
import ProjectCard from '../../components/common/ProjectCard';
import Badge from '../../components/ui/Badge';

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Tous les projets' },
    { id: 'web', label: 'Applications Web' },
    { id: 'mobile', label: 'Applications Mobile' },
    { id: 'api', label: 'APIs & Backend' },
    { id: 'opensource', label: 'Open Source' },
  ];

  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Plateforme e-commerce complète avec gestion des produits, panier, paiements et administration.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      category: 'web',
      featured: true,
    },
    {
      title: 'Task Management App',
      description: 'Application de gestion de tâches collaborative avec notifications temps réel et synchronisation multi-appareils.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop&crop=center',
      technologies: ['Vue.js', 'Firebase', 'Tailwind CSS', 'PWA'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      category: 'web',
    },
    {
      title: 'Weather Mobile App',
      description: 'Application météo native avec géolocalisation, prévisions détaillées et notifications push.',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop&crop=center',
      technologies: ['React Native', 'TypeScript', 'Redux', 'OpenWeather API'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      category: 'mobile',
    },
    {
      title: 'RESTful API Service',
      description: 'API REST robuste pour gestion d\'utilisateurs avec authentification JWT et documentation Swagger.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&crop=center',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Swagger'],
      githubUrl: 'https://github.com/example',
      category: 'api',
    },
    {
      title: 'React Component Library',
      description: 'Bibliothèque de composants React réutilisables avec Storybook et tests automatisés.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop&crop=center',
      technologies: ['React', 'TypeScript', 'Storybook', 'Jest', 'Rollup'],
      githubUrl: 'https://github.com/example',
      category: 'opensource',
    },
    {
      title: 'Portfolio Website',
      description: 'Site portfolio moderne et responsive avec animations fluides et optimisation SEO.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop&crop=center',
      technologies: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/example',
      category: 'web',
    },
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Mes Projets"
          subtitle="Découvrez une sélection de mes réalisations, des applications web aux projets open source"
          centered
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gray-50 rounded-2xl p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Projets Réalisés</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
              <div className="text-gray-600">Clients Satisfaits</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">4+</div>
              <div className="text-gray-600">Années d'Expérience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Technologies Maîtrisées</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Vous avez un projet en tête ?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Je serais ravi de discuter de votre projet et de voir comment 
            nous pouvons le concrétiser ensemble.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Démarrer un projet
            </button>
            <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-colors">
              Voir mes services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
