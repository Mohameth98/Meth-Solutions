import React, { useState } from 'react';
import SectionTitle from '../../components/ui/SectionTitle';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'mohamethmbaye3@gmail.com',
      description: 'Écrivez-moi pour discuter de votre projet',
    },
    {
      icon: '📱',
      title: 'Téléphone',
      value: '+221 77 445 97 25',
      description: 'Appelez-moi du lundi au vendredi, 9h-18h',
    },
    {
      icon: '📍',
      title: 'Localisation',
      value: 'Dakar, Sénégal',
      description: 'Disponible pour des missions sur site et à distance',
    },
    {
      icon: '💬',
      title: 'Réseaux sociaux',
      value: 'LinkedIn, Twitter, GitHub',
      description: 'Suivez-moi sur les réseaux sociaux',
    },
  ];

  const faqs = [
    {
      question: 'Quel est votre délai de réponse ?',
      answer: 'Je réponds généralement dans les 24h ouvrées. Pour les urgences, n\'hésitez pas à m\'appeler directement.',
    },
    {
      question: 'Proposez-vous des devis gratuits ?',
      answer: 'Oui, je propose une consultation gratuite de 30 minutes pour évaluer votre projet et vous fournir un devis détaillé.',
    },
    {
      question: 'Travaillez-vous à distance ?',
      answer: 'Oui, je travaille principalement à distance mais je peux me déplacer pour des réunions importantes ou des missions sur site.',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Contactez-moi"
          subtitle="Discutons de votre projet et voyons comment je peux vous aider à le concrétiser"
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Form */}
          <div>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-moi un message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="web-development">Développement Web</option>
                    <option value="mobile-development">Développement Mobile</option>
                    <option value="consulting">Consulting</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Décrivez votre projet ou votre demande..."
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full">
                  Envoyer le message
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Informations de contact</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-xl">{info.icon}</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{info.title}</h4>
                      {info.title === 'Email' ? (
                        <a href={`mailto:${info.value}`} className="text-blue-600 font-medium hover:underline">
                          {info.value}
                        </a>
                      ) : info.title === 'Téléphone' ? (
                        <a href={`tel:+221774459725`} className="text-blue-600 font-medium hover:underline">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-blue-600 font-medium">{info.value}</p>
                      )}
                      <p className="text-gray-600 text-sm">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <Card className="p-6 bg-green-50 border-green-200">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <h4 className="text-lg font-semibold text-gray-900">Disponible pour nouveaux projets</h4>
              </div>
              <p className="text-gray-600 mb-4">
                Je suis actuellement disponible pour de nouveaux projets. 
                N'hésitez pas à me contacter pour discuter de vos besoins.
              </p>
              <Button variant="outline" size="sm">
                Planifier un appel
              </Button>
            </Card>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Suivez-moi</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <span className="text-lg">💼</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <span className="text-lg">🐦</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <span className="text-lg">🐙</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <SectionTitle
            title="Questions Fréquentes"
            centered
          />
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h4>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-blue-600 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Prêt à démarrer ?</h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Transformons vos idées en réalité. Contactez-moi dès aujourd'hui 
            pour discuter de votre projet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+221774459725">
              <Button variant="secondary" size="lg">
                Appeler maintenant
              </Button>
            </a>
            <a href="mailto:mohamethmbaye3@gmail.com">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
                Envoyer un email
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
