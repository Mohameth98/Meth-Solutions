import React, { useState } from 'react';
import SectionTitle from '../../components/ui/SectionTitle';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Tous les articles' },
    { id: 'react', label: 'React' },
    { id: 'nodejs', label: 'Node.js' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'tips', label: 'Conseils' },
  ];

  const blogPosts = [
    {
      title: 'Les meilleures pratiques React en 2024',
      excerpt: 'Découvrez les techniques et patterns React les plus efficaces pour créer des applications performantes et maintenables.',
      date: '15 Mars 2024',
      readTime: '8 min',
      category: 'react',
      tags: ['React', 'Performance', 'Best Practices'],
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop&crop=center',
      featured: true,
    },
    {
      title: 'TypeScript : Guide complet pour débutants',
      excerpt: 'Un guide détaillé pour apprendre TypeScript et améliorer la qualité de votre code JavaScript.',
      date: '10 Mars 2024',
      readTime: '12 min',
      category: 'typescript',
      tags: ['TypeScript', 'JavaScript', 'Tutorial'],
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&h=400&fit=crop&crop=center',
    },
    {
      title: 'Optimisation des performances Node.js',
      excerpt: 'Techniques avancées pour optimiser les performances de vos applications Node.js en production.',
      date: '5 Mars 2024',
      readTime: '10 min',
      category: 'nodejs',
      tags: ['Node.js', 'Performance', 'Backend'],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&crop=center',
    },
    {
      title: '10 conseils pour un code plus propre',
      excerpt: 'Des conseils pratiques pour écrire un code plus lisible, maintenable et professionnel.',
      date: '28 Février 2024',
      readTime: '6 min',
      category: 'tips',
      tags: ['Clean Code', 'Best Practices', 'Development'],
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&h=400&fit=crop&crop=center',
    },
    {
      title: 'Hooks React avancés que vous devez connaître',
      excerpt: 'Explorez les hooks React moins connus mais très utiles pour améliorer vos composants.',
      date: '20 Février 2024',
      readTime: '9 min',
      category: 'react',
      tags: ['React', 'Hooks', 'Advanced'],
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop&crop=center',
    },
    {
      title: 'Sécurité des APIs Node.js : Guide essentiel',
      excerpt: 'Protégez vos APIs Node.js contre les vulnérabilités les plus communes avec ces techniques éprouvées.',
      date: '15 Février 2024',
      readTime: '11 min',
      category: 'nodejs',
      tags: ['Node.js', 'Security', 'API'],
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop&crop=center',
    },
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Blog & Articles"
          subtitle="Partagez ma passion pour le développement à travers mes articles et tutoriels"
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

        {/* Featured Post */}
        {filteredPosts.some(post => post.featured) && (
          <div className="mb-12">
            {filteredPosts
              .filter(post => post.featured)
              .map((post, index) => (
                <Card key={index} hover className="overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/2">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-64 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-1/2 p-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant="info">Article vedette</Badge>
                        <span className="text-sm text-gray-500">{post.date}</span>
                        <span className="text-sm text-gray-500">• {post.readTime} de lecture</span>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">{post.title}</h2>
                      <p className="text-gray-600 mb-6 leading-relaxed">{post.excerpt}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {post.tags.map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="default" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                        Lire l'article →
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
          </div>
        )}

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredPosts
            .filter(post => !post.featured)
            .map((post, index) => (
              <Card key={index} hover className="overflow-hidden h-full flex flex-col">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime} de lecture</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 2).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="default" size="sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors self-start">
                    Lire l'article →
                  </button>
                </div>
              </Card>
            ))}
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Restez informé des nouveaux articles</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Recevez mes derniers articles et conseils de développement directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
            />
            <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              S'abonner
            </button>
          </div>
        </div>

        {/* Popular Tags */}
        <div className="mt-12 text-center">
          <h4 className="text-lg font-semibold text-gray-900 mb-6">Tags populaires</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {['React', 'TypeScript', 'Node.js', 'JavaScript', 'Performance', 'Best Practices', 'Tutorial', 'Security'].map((tag, index) => (
              <Badge key={index} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
