import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sword, User, Package, BookOpen, Users } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const menuOptions = [
    {
      id: 'start-game',
      title: 'Start Game',
      subtitle: 'Begin Your Quest',
      description: 'Explore my projects and adventures',
      icon: Sword,
      path: '/quests',
      delay: '0.2s'
    },
    {
      id: 'character',
      title: 'Character',
      subtitle: 'View Stats & Lore',
      description: 'Learn about the developer behind the code',
      icon: User,
      path: '/character',
      delay: '0.4s'
    },
    {
      id: 'inventory',
      title: 'Inventory',
      subtitle: 'Skills & Tools',
      description: 'Examine weapons, armor, and magical items',
      icon: Package,
      path: '/inventory',
      delay: '0.6s'
    },
    {
      id: 'journal',
      title: 'Journal',
      subtitle: 'Hobbies & Interests',
      description: 'Personal logs and discoveries',
      icon: BookOpen,
      path: '/journal',
      delay: '0.8s'
    },
    {
      id: 'multiplayer',
      title: 'Multiplayer',
      subtitle: 'Contact Me',
      description: 'Send a message via magical communication',
      icon: Users,
      path: '/contact',
      delay: '1.0s'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Title */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-6xl md:text-8xl font-bold font-cinzel magic-text mb-4">
            PORTFOLIO
          </h1>
          <p className="text-xl text-neutral-400 font-light">
            A Developer's Journey Through Code and Creativity
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-golden-400 to-transparent mx-auto mt-6"></div>
        </div>

        {/* Menu Options */}
        <div className="space-y-4">
          {menuOptions.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.id}
                className="animate-slideIn opacity-0"
                style={{ animationDelay: option.delay, animationFillMode: 'forwards' }}
              >
                <button
                  onClick={() => navigate(option.path)}
                  className="w-full leather rounded-lg p-6 hover:animate-glow transition-all duration-500 hover:scale-105 group"
                >
                  <div className="flex items-center space-x-6">
                    <div className="p-4 bg-golden-400 bg-opacity-20 rounded-full group-hover:bg-opacity-30 transition-all duration-300">
                      <Icon className="w-8 h-8 text-golden-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="text-2xl font-cinzel font-semibold text-golden-400 mb-1">
                        {option.title}
                      </h3>
                      <p className="text-lg text-neutral-300 mb-2">
                        {option.subtitle}
                      </p>
                      <p className="text-neutral-400 text-sm">
                        {option.description}
                      </p>
                    </div>
                    <div className="text-golden-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      →
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Easter Egg Hint */}
        <div className="text-center mt-12 animate-fadeIn" style={{ animationDelay: '1.2s' }}>
          <p className="text-xs text-neutral-600">
            Hint: Try the Konami Code for a special surprise...
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;