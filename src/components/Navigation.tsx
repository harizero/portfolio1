import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Sword, User, Package, BookOpen, Mail } from 'lucide-react';

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Main Menu', icon: Home },
    { path: '/quests', label: 'Quests', icon: Sword },
    { path: '/character', label: 'Character', icon: User },
    { path: '/inventory', label: 'Inventory', icon: Package },
    { path: '/journal', label: 'Journal', icon: BookOpen },
    { path: '/contact', label: 'Contact', icon: Mail }
  ];

  if (location.pathname === '/') return null;

  return (
    <nav className="fixed top-6 left-6 z-40 parchment rounded-lg p-4">
      <div className="flex flex-col space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center space-x-3 px-3 py-2 rounded transition-all duration-300 ${
                isActive 
                  ? 'bg-golden-400 bg-opacity-20 text-golden-400 magic-text' 
                  : 'text-neutral-300 hover:text-golden-400 hover:bg-golden-400 hover:bg-opacity-10'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;