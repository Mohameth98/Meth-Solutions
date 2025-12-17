import React from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

interface ExperienceCardProps {
  company: string;
  position: string;
  duration: string;
  description: string;
  technologies: string[];
  location: string;
  type: 'work' | 'education' | 'freelance';
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  company,
  position,
  duration,
  description,
  technologies,
  location,
  type,
}) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'work':
        return 'success';
      case 'education':
        return 'info';
      case 'freelance':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'work':
        return 'Emploi';
      case 'education':
        return 'Formation';
      case 'freelance':
        return 'Freelance';
      default:
        return 'Autre';
    }
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-semibold text-gray-900">{position}</h3>
            <Badge variant={getTypeColor(type) as any} size="sm">
              {getTypeLabel(type)}
            </Badge>
          </div>
          <p className="text-lg text-blue-600 font-medium">{company}</p>
          <p className="text-sm text-gray-500">{location}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-700">{duration}</p>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
      
      <div className="flex flex-wrap gap-2">
        {technologies.map((tech, index) => (
          <Badge key={index} variant="default" size="sm">
            {tech}
          </Badge>
        ))}
      </div>
    </Card>
  );
};

export default ExperienceCard;
