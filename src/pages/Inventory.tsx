import React, { useState } from 'react';
import { Code, Shield, Heart, Scroll, Zap, Database } from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'potion' | 'scroll';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  stats: string[];
  category: string;
}

const Inventory: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const inventory: InventoryItem[] = [
    // Weapons (Programming Languages)
    {
      id: '1',
      name: 'JavaScript Blade',
      type: 'weapon',
      rarity: 'legendary',
      description: 'A versatile weapon that can adapt to any situation. Capable of both frontend enchantments and backend sorcery.',
      stats: ['ES6+', 'Async/Await', 'DOM Manipulation', 'Event Handling'],
      category: 'languages'
    },
    {
      id: '2',
      name: 'TypeScript Sword',
      type: 'weapon',
      rarity: 'epic',
      description: 'An upgraded JavaScript blade with enhanced type safety and better intellisense.',
      stats: ['Type Safety', 'Interfaces', 'Generics', 'Decorators'],
      category: 'languages'
    },
    {
      id: '3',
      name: 'Python Staff',
      type: 'weapon',
      rarity: 'epic',
      description: 'A powerful staff for data manipulation and backend magic.',
      stats: ['Data Science', 'Flask/Django', 'Beautiful Soup', 'Pandas'],
      category: 'languages'
    },

    // Armor (Frameworks)
    {
      id: '4',
      name: 'React Shield',
      type: 'armor',
      rarity: 'legendary',
      description: 'Protective gear for building complex user interfaces with component-based architecture.',
      stats: ['Hooks', 'Context API', 'Component Lifecycle', 'JSX'],
      category: 'frameworks'
    },
    {
      id: '5',
      name: 'Node.js Armor',
      type: 'armor',
      rarity: 'epic',
      description: 'Server-side protection enabling JavaScript to run outside the browser realm.',
      stats: ['Express.js', 'NPM Packages', 'File System', 'HTTP Modules'],
      category: 'frameworks'
    },
    {
      id: '6',
      name: 'Tailwind Cloak',
      type: 'armor',
      rarity: 'rare',
      description: 'Utility-first CSS framework that provides rapid styling capabilities.',
      stats: ['Responsive Design', 'Custom Components', 'Dark Mode', 'Animations'],
      category: 'frameworks'
    },

    // Potions (Soft Skills)
    {
      id: '7',
      name: 'Communication Elixir',
      type: 'potion',
      rarity: 'epic',
      description: 'Enhances ability to communicate complex technical concepts to non-technical stakeholders.',
      stats: ['Technical Writing', 'Presentation Skills', 'Active Listening', 'Empathy'],
      category: 'soft-skills'
    },
    {
      id: '8',
      name: 'Problem Solving Potion',
      type: 'potion',
      rarity: 'legendary',
      description: 'Boosts analytical thinking and debugging capabilities significantly.',
      stats: ['Critical Thinking', 'Debugging', 'Pattern Recognition', 'Root Cause Analysis'],
      category: 'soft-skills'
    },

    // Scrolls (Tools)
    {
      id: '9',
      name: 'Git Scroll of Versioning',
      type: 'scroll',
      rarity: 'epic',
      description: 'Ancient scroll containing knowledge of version control and collaborative development.',
      stats: ['Version Control', 'Branching', 'Merging', 'Collaboration'],
      category: 'tools'
    },
    {
      id: '10',
      name: 'Docker Container Scroll',
      type: 'scroll',
      rarity: 'rare',
      description: 'Mystical scroll that allows applications to run consistently across different environments.',
      stats: ['Containerization', 'Deployment', 'Environment Isolation', 'Scalability'],
      category: 'tools'
    },
    {
      id: '11',
      name: 'AWS Cloud Grimoire',
      type: 'scroll',
      rarity: 'legendary',
      description: 'Comprehensive tome of cloud computing knowledge and infrastructure management.',
      stats: ['EC2', 'S3', 'Lambda', 'RDS', 'CloudFormation'],
      category: 'tools'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items', icon: Zap },
    { id: 'languages', name: 'Languages', icon: Code },
    { id: 'frameworks', name: 'Frameworks', icon: Shield },
    { id: 'soft-skills', name: 'Soft Skills', icon: Heart },
    { id: 'tools', name: 'Tools', icon: Scroll }
  ];

  const getRarityColor = (rarity: InventoryItem['rarity']) => {
    switch (rarity) {
      case 'common': return 'border-gray-500 bg-gray-500';
      case 'rare': return 'border-blue-500 bg-blue-500';
      case 'epic': return 'border-purple-500 bg-purple-500';
      case 'legendary': return 'border-yellow-500 bg-yellow-500';
    }
  };

  const getTypeIcon = (type: InventoryItem['type']) => {
    switch (type) {
      case 'weapon': return <Code className="w-6 h-6" />;
      case 'armor': return <Shield className="w-6 h-6" />;
      case 'potion': return <Heart className="w-6 h-6" />;
      case 'scroll': return <Scroll className="w-6 h-6" />;
    }
  };

  const filteredInventory = activeCategory === 'all' 
    ? inventory 
    : inventory.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fadeIn">
          <h1 className="text-5xl font-cinzel font-bold magic-text mb-4">
            Inventory
          </h1>
          <p className="text-xl text-neutral-400">
            Skills and tools collected throughout the journey
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Categories */}
          <div className="lg:col-span-1">
            <div className="leather rounded-lg p-4 sticky top-20">
              <h3 className="text-lg font-semibold text-golden-400 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded transition-all duration-300 ${
                        activeCategory === category.id
                          ? 'bg-golden-400 bg-opacity-20 text-golden-400'
                          : 'text-neutral-300 hover:bg-golden-400 hover:bg-opacity-10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Inventory Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
              {filteredInventory.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`inventory-slot rounded-lg p-4 cursor-pointer transition-all duration-300 hover:scale-105 animate-fadeIn ${
                    selectedItem?.id === item.id ? 'ring-2 ring-golden-400' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className={`w-full h-16 rounded border-2 ${getRarityColor(item.rarity)} bg-opacity-20 border-opacity-50 flex items-center justify-center mb-2`}>
                    <div className="text-neutral-300">
                      {getTypeIcon(item.type)}
                    </div>
                  </div>
                  <p className="text-xs text-neutral-300 text-center truncate">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Item Details */}
          <div className="lg:col-span-1">
            {selectedItem ? (
              <div className="leather rounded-lg p-6 sticky top-20 animate-fadeIn">
                <div className={`w-full h-20 rounded border-2 ${getRarityColor(selectedItem.rarity)} bg-opacity-20 border-opacity-50 flex items-center justify-center mb-4`}>
                  <div className="text-neutral-300">
                    {getTypeIcon(selectedItem.type)}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-golden-400 mb-2">
                  {selectedItem.name}
                </h3>
                
                <div className="flex items-center space-x-2 mb-4">
                  <span className={`px-2 py-1 text-xs rounded ${getRarityColor(selectedItem.rarity)} bg-opacity-20 border border-opacity-50 capitalize`}>
                    {selectedItem.rarity}
                  </span>
                  <span className="text-xs text-neutral-400 capitalize">
                    {selectedItem.type}
                  </span>
                </div>

                <p className="text-neutral-300 text-sm mb-4 leading-relaxed">
                  {selectedItem.description}
                </p>

                <div>
                  <h4 className="text-sm font-semibold text-golden-400 mb-2">
                    Abilities:
                  </h4>
                  <div className="space-y-1">
                    {selectedItem.stats.map((stat) => (
                      <div key={stat} className="text-xs text-neutral-400 flex items-center">
                        <span className="w-2 h-2 bg-golden-400 rounded-full mr-2 flex-shrink-0"></span>
                        {stat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="leather rounded-lg p-8 sticky top-20 text-center">
                <Database className="w-16 h-16 text-golden-400 mx-auto mb-4 opacity-50" />
                <p className="text-neutral-400">
                  Select an item to view its details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;