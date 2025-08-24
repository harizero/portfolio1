import React from 'react';
import { Brain, Zap, Heart, Shield, Sword, Star } from 'lucide-react';

const Character: React.FC = () => {
  const stats = [
    { name: 'Problem Solving', value: 95, icon: Brain, color: 'bg-blue-500' },
    { name: 'Coding Skills', value: 90, icon: Zap, color: 'bg-purple-500' },
    { name: 'Creativity', value: 85, icon: Star, color: 'bg-pink-500' },
    { name: 'Team Collaboration', value: 88, icon: Heart, color: 'bg-green-500' },
    { name: 'Adaptability', value: 92, icon: Shield, color: 'bg-yellow-500' },
    { name: 'Leadership', value: 80, icon: Sword, color: 'bg-red-500' }
  ];

  const achievements = [
    { title: 'Code Warrior', description: 'Mastered multiple programming languages' },
    { title: 'Bug Slayer', description: 'Debugged over 1000 issues across projects' },
    { title: 'Team Builder', description: 'Led successful collaborative projects' },
    { title: 'Innovation Mage', description: 'Created unique solutions to complex problems' }
  ];

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-5xl font-cinzel font-bold magic-text mb-4">
            Character Sheet
          </h1>
          <p className="text-xl text-neutral-400">
            The developer behind the magic
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Character Portrait */}
          <div className="lg:col-span-1">
            <div className="leather rounded-lg p-6 animate-slideIn">
              <div className="text-center mb-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-golden-400 to-amber-600 p-1">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center">
                    <span className="text-4xl">👨‍💻</span>
                  </div>
                </div>
                <h2 className="text-2xl font-cinzel font-bold text-golden-400 mb-2">
                  Alex Developer
                </h2>
                <p className="text-neutral-400 text-sm">
                  Level 25 Full-Stack Developer
                </p>
              </div>

              {/* Basic Info */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Class:</span>
                  <span className="text-golden-400">Full-Stack Mage</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Specialization:</span>
                  <span className="text-golden-400">Web Development</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Experience:</span>
                  <span className="text-golden-400">5+ Years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Location:</span>
                  <span className="text-golden-400">Remote Realm</span>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-lg font-semibold text-golden-400 mb-3">Achievements</h3>
                <div className="space-y-2">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={achievement.title}
                      className="bg-golden-400 bg-opacity-10 rounded p-3 animate-fadeIn"
                      style={{ animationDelay: `${index * 0.1 + 0.5}s` }}
                    >
                      <h4 className="font-semibold text-golden-400 text-sm">{achievement.title}</h4>
                      <p className="text-neutral-400 text-xs">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats and Lore */}
          <div className="lg:col-span-2 space-y-8">
            {/* Character Stats */}
            <div className="leather rounded-lg p-6 animate-slideIn" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-cinzel font-semibold text-golden-400 mb-6">
                Character Stats
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div 
                      key={stat.name}
                      className="bg-neutral-900 bg-opacity-50 rounded-lg p-4 animate-fadeIn"
                      style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Icon className="w-5 h-5 text-golden-400" />
                          <span className="text-neutral-300 font-medium">{stat.name}</span>
                        </div>
                        <span className="text-golden-400 font-bold">{stat.value}/100</span>
                      </div>
                      <div className="w-full bg-neutral-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${stat.color} transition-all duration-1000 ease-out`}
                          style={{ 
                            width: `${stat.value}%`,
                            animationDelay: `${index * 0.1 + 0.5}s`
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Character Lore */}
            <div className="leather rounded-lg p-6 animate-slideIn" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-2xl font-cinzel font-semibold text-golden-400 mb-6">
                Character Lore
              </h3>
              <div className="prose prose-invert max-w-none text-neutral-300">
                <p className="mb-4 leading-relaxed">
                  Born in the digital realm of endless possibilities, Alex discovered the ancient art of 
                  code-weaving at a young age. Through countless hours of study in the great libraries 
                  of Stack Overflow and documentation scrolls, they mastered the arcane languages of 
                  JavaScript, Python, and the mystical React framework.
                </p>
                <p className="mb-4 leading-relaxed">
                  Their journey began as a humble apprentice, crafting simple spells with HTML and CSS. 
                  But as their power grew, they ventured into the deeper dungeons of backend development, 
                  taming wild databases and forging powerful APIs. Each project became a quest, each 
                  bug a monster to be defeated.
                </p>
                <p className="mb-4 leading-relaxed">
                  Known throughout the kingdom for their ability to transform complex business requirements 
                  into elegant, maintainable code, Alex has become a sought-after ally for guilds seeking 
                  to build digital empires. Their weapon of choice: clean, efficient code that stands 
                  the test of time.
                </p>
                <p className="leading-relaxed">
                  When not battling in the code dungeons, Alex can be found exploring new technologies, 
                  mentoring fellow developers, and sharing knowledge with the community. Their ultimate 
                  quest: to create software that makes the world a better place, one line of code at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Character;