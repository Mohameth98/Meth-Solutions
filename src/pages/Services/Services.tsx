import React from 'react';
import SectionTitle from '../../components/ui/SectionTitle';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Développement Web Frontend',
      description: 'Création d\'interfaces utilisateur modernes et responsives avec React, Vue.js ou Angular.',
      features: [
        'Applications React/Vue.js/Angular',
        'Design responsive et mobile-first',
        'Optimisation des performances',
        'Intégration d\'APIs REST/GraphQL',
        'Tests automatisés (Jest, Cypress)',
      ],
      icon: '🎨',
      price: 'À partir de 2000€',
    },
    {
      title: 'Développement Backend',
      description: 'Création d\'APIs robustes et scalables avec Node.js, Python ou autres technologies.',
      features: [
        'APIs REST et GraphQL',
        'Bases de données (SQL/NoSQL)',
        'Authentification et sécurité',
        'Architecture microservices',
        'Déploiement cloud (AWS, GCP)',
      ],
      icon: '⚙️',
      price: 'À partir de 2500€',
    },
    {
      title: 'Applications Full Stack',
      description: 'Développement complet d\'applications web de A à Z avec toutes les fonctionnalités.',
      features: [
        'Frontend + Backend intégrés',
        'Base de données optimisée',
        'Panel d\'administration',
        'Système de paiement',
        'Maintenance et support',
      ],
      icon: '🚀',
      price: 'À partir de 4000€',
      featured: true,
    },
    {
      title: 'Applications Mobile',
      description: 'Développement d\'applications mobiles natives ou cross-platform avec React Native.',
      features: [
        'Applications iOS et Android',
        'Interface native performante',
        'Intégration avec APIs',
        'Notifications push',
        'Publication sur les stores',
      ],
      icon: '📱',
      price: 'À partir de 3500€',
    },
    {
      title: 'Consulting & Audit',
      description: 'Audit de code, conseils techniques et accompagnement sur vos projets existants.',
      features: [
        'Audit de performance',
        'Revue de code et architecture',
        'Conseils techniques',
        'Formation équipes',
        'Stratégie technologique',
      ],
      icon: '🔍',
      price: 'À partir de 800€/jour',
    },
    {
      title: 'Maintenance & Support',
      description: 'Maintenance continue, mises à jour et support technique pour vos applications.',
      features: [
        'Corrections de bugs',
        'Mises à jour sécurité',
        'Nouvelles fonctionnalités',
        'Monitoring et alertes',
        'Support technique 24/7',
      ],
      icon: '🛠️',
      price: 'À partir de 500€/mois',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Découverte',
      description: 'Analyse de vos besoins et définition des objectifs du projet.',
    },
    {
      step: '02',
      title: 'Planification',
      description: 'Création du cahier des charges et planification détaillée.',
    },
    {
      step: '03',
      title: 'Développement',
      description: 'Développement itératif avec des points réguliers.',
    },
    {
      step: '04',
      title: 'Tests & Livraison',
      description: 'Tests complets et mise en production de votre solution.',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Mes Services"
          subtitle="Des solutions sur mesure pour concrétiser vos projets digitaux"
          centered
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <Card 
              key={index} 
              hover 
              className={`p-6 h-full ${service.featured ? 'ring-2 ring-blue-500 relative' : ''}`}
            >
              {service.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                    Populaire
                  </span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-2xl font-bold text-blue-600">{service.price}</div>
              </div>
              
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={service.featured ? 'primary' : 'outline'} 
                className="w-full"
              >
                Demander un devis
              </Button>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="mb-20">
          <SectionTitle
            title="Mon Processus de Travail"
            subtitle="Une approche structurée pour garantir le succès de votre projet"
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <SectionTitle
            title="Questions Fréquentes"
            centered
          />
          
          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Combien de temps prend un projet ?
              </h4>
              <p className="text-gray-600">
                La durée varie selon la complexité : 2-4 semaines pour un site vitrine, 
                2-6 mois pour une application complète. Je fournis toujours un planning détaillé.
              </p>
            </Card>
            
            <Card className="p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Proposez-vous de la maintenance ?
              </h4>
              <p className="text-gray-600">
                Oui, je propose des contrats de maintenance pour assurer la sécurité, 
                les mises à jour et le bon fonctionnement de votre application.
              </p>
            </Card>
            
            <Card className="p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Travaillez-vous avec des équipes existantes ?
              </h4>
              <p className="text-gray-600">
                Absolument ! Je peux intégrer votre équipe existante ou travailler 
                en collaboration avec d'autres développeurs et designers.
              </p>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-blue-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Prêt à démarrer votre projet ?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Discutons de vos besoins et créons ensemble une solution 
            qui dépasse vos attentes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              Demander un devis gratuit
            </Button>
            <Button variant="outline" size="lg">
              Planifier un appel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
