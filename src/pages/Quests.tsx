import React, { useState } from 'react';
import { Calendar, Trophy, Star, ExternalLink, Github } from 'lucide-react';

interface Quest {
  id: string;
  name: string;
  type: 'Main Quest' | 'Side Quest' | 'Guild Quest';
  status: 'Completed' | 'In Progress' | 'Legendary';
  difficulty: 1 | 2 | 3 | 4 | 5;
  description: string;
  rewards: string[];
  dateCompleted?: string;
  liveUrl?: string;
  githubUrl?: string;
  image: string;
}

const Quests: React.FC = () => {
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);

  const quests: Quest[] = [
    {
      id: '1',
      name: 'The E-Commerce Empire',
      type: 'Main Quest',
      status: 'Completed',
      difficulty: 5,
      description: 'Built a full-stack e-commerce platform with React, Node.js, and MongoDB. Features include user authentication, payment processing, inventory management, and admin dashboard. Slayed the dragon of complex state management.',
      rewards: ['React.js', 'Node.js', 'MongoDB', 'Stripe API', 'JWT Authentication'],
      dateCompleted: 'December 2024',
      liveUrl: 'https://example-shop.com',
      githubUrl: 'https://github.com/username/ecommerce',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg'
    },
    {
      id: '2',
      name: 'The Task Master\'s Grimoire',
      type: 'Side Quest',
      status: 'Completed',
      difficulty: 3,
      description: 'Crafted a magical task management application using TypeScript and Supabase. Features real-time collaboration, drag-and-drop functionality, and mystical notifications.',
      rewards: ['TypeScript', 'Supabase', 'Real-time Updates', 'Drag & Drop API'],
      dateCompleted: 'November 2024',
      liveUrl: 'https://task-grimoire.com',
      githubUrl: 'https://github.com/username/task-manager',
      image: 'https://images.pexels.com/photos/1629212/pexels-photo-1629212.jpeg'
    },
    {
      id: '3',
      name: 'The Weather Oracle',
      type: 'Guild Quest',
      status: 'In Progress',
      difficulty: 2,
      description: 'Currently developing a mystical weather prediction app that combines multiple APIs to provide accurate forecasts with beautiful visualizations.',
      rewards: ['API Integration', 'Data Visualization', 'Progressive Web App'],
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg'
    },
    {
      id: '4',
      name: 'The Portfolio Realm',
      type: 'Main Quest',
      status: 'Legendary',
      difficulty: 4,
      description: 'The very realm you\'re exploring now! A dark fantasy RPG-themed portfolio website that showcases projects as quests and skills as magical items.',
      rewards: ['Creative Design', 'React Router', 'CSS Animations', 'UI/UX Design'],
      dateCompleted: 'January 2025',
      githubUrl: 'https://github.com/username/portfolio',
      image: 'https://images.pexels.com/photos/1666617/pexels-photo-1666617.jpeg'
    }
  ];

  const getStatusColor = (status: Quest['status']) => {
    switch (status) {
      case 'Completed': return 'text-green-400';
      case 'In Progress': return 'text-yellow-400';
      case 'Legendary': return 'text-purple-400';
      default: return 'text-neutral-400';
    }
  };

  const getDifficultyStars = (difficulty: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < difficulty ? 'text-golden-400 fill-current' : 'text-neutral-600'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-5xl font-cinzel font-bold magic-text mb-4">
            Quest Journal
          </h1>
          <p className="text-xl text-neutral-400">
            A chronicle of adventures in the realm of code
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Quest List */}
          <div className="space-y-4">
            {quests.map((quest, index) => (
              <div
                key={quest.id}
                className={`quest-scroll rounded-lg p-6 cursor-pointer transition-all duration-300 hover:scale-105 animate-slideIn ${
                  selectedQuest?.id === quest.id ? 'ring-2 ring-golden-400' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedQuest(quest)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-cinzel font-semibold text-brown-900 mb-1">
                      {quest.name}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="bg-brown-700 text-amber-100 px-2 py-1 rounded">
                        {quest.type}
                      </span>
                      <span className={getStatusColor(quest.status)}>
                        {quest.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    {getDifficultyStars(quest.difficulty)}
                  </div>
                </div>
                
                <p className="text-brown-800 mb-3 text-sm leading-relaxed">
                  {quest.description.substring(0, 120)}...
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {quest.rewards.slice(0, 3).map((reward) => (
                    <span key={reward} className="text-xs bg-amber-200 text-brown-800 px-2 py-1 rounded">
                      {reward}
                    </span>
                  ))}
                  {quest.rewards.length > 3 && (
                    <span className="text-xs text-brown-600">
                      +{quest.rewards.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quest Details */}
          <div className="sticky top-20 h-fit">
            {selectedQuest ? (
              <div className="leather rounded-lg p-6 animate-fadeIn">
                <div className="mb-6">
                  <img
                    src={selectedQuest.image}
                    alt={selectedQuest.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h2 className="text-3xl font-cinzel font-bold text-golden-400 mb-2">
                    {selectedQuest.name}
                  </h2>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <span className={`font-semibold ${getStatusColor(selectedQuest.status)}`}>
                        {selectedQuest.status}
                      </span>
                      <div className="flex space-x-1">
                        {getDifficultyStars(selectedQuest.difficulty)}
                      </div>
                    </div>
                    {selectedQuest.dateCompleted && (
                      <div className="flex items-center space-x-2 text-sm text-neutral-400">
                        <Calendar className="w-4 h-4" />
                        <span>{selectedQuest.dateCompleted}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-golden-400 mb-3 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Quest Description
                  </h3>
                  <p className="text-neutral-300 leading-relaxed">
                    {selectedQuest.description}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-golden-400 mb-3 flex items-center">
                    <Trophy className="w-5 h-5 mr-2" />
                    Rewards Earned
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedQuest.rewards.map((reward) => (
                      <div key={reward} className="inventory-slot rounded p-3 text-center">
                        <span className="text-sm text-neutral-300">{reward}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {(selectedQuest.liveUrl || selectedQuest.githubUrl) && (
                  <div className="flex space-x-4">
                    {selectedQuest.liveUrl && (
                      <a
                        href={selectedQuest.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-golden-400 bg-opacity-20 text-golden-400 px-4 py-2 rounded hover:bg-opacity-30 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {selectedQuest.githubUrl && (
                      <a
                        href={selectedQuest.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-neutral-700 text-neutral-300 px-4 py-2 rounded hover:bg-neutral-600 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="leather rounded-lg p-8 text-center">
                <BookOpen className="w-16 h-16 text-golden-400 mx-auto mb-4 opacity-50" />
                <p className="text-neutral-400 text-lg">
                  Select a quest to view its details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quests;