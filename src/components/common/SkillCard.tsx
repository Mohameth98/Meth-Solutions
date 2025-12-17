import React from 'react';
import Card from '../ui/Card';

interface SkillCardProps {
  name: string;
  level: number;
  icon?: string;
  category: string;
}

const SkillCard: React.FC<SkillCardProps> = ({ name, level, icon, category }) => {
  return (
    <Card hover className="p-6">
      <div className="flex items-center mb-4">
        {icon && (
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
            <span className="text-2xl">{icon}</span>
          </div>
        )}
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500">{category}</p>
        </div>
      </div>
      
      <div className="mb-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Niveau</span>
          <span className="text-gray-900 font-medium">{level}%</span>
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </Card>
  );
};

export default SkillCard;
