import React, { useState } from 'react';
import { Music, BookOpen, Coffee, ExternalLink } from 'lucide-react';

interface JournalEntry {
  id: string;
  type: 'music' | 'books' | 'thoughts';
  title: string;
  date: string;
  content: string;
  details?: string[];
  links?: { name: string; url: string }[];
}

const Journal: React.FC = () => {
  const [activeEntry, setActiveEntry] = useState<JournalEntry | null>(null);

  const entries: JournalEntry[] = [
    {
      id: '1',
      type: 'music',
      title: 'Epic Coding Playlist',
      date: 'Winter 2024',
      content: 'Discovered the perfect collection of instrumental tracks that enhance focus during deep coding sessions. These mystical melodies help channel the flow state.',
      details: [
        'Two Steps From Hell - Heart of Courage',
        'Audiomachine - Breath and Life',
        'Thomas Bergersen - Empire of Angels',
        'Immediate Music - Lacrimosa Dominae',
        'Epic Score - Time Will Remember Us'
      ],
      links: [
        { name: 'Spotify Playlist', url: 'https://spotify.com/playlist/epic-coding' }
      ]
    },
    {
      id: '2',
      type: 'books',
      title: 'The Art of Clean Code',
      date: 'Autumn 2024',
      content: 'A sacred tome that transformed my understanding of software craftsmanship. Robert Martin\'s wisdom on writing maintainable, readable code has become my guiding philosophy.',
      details: [
        'Functions should do one thing well',
        'Names should reveal intent',
        'Comments should explain why, not what',
        'Code should be self-documenting',
        'Leave the code cleaner than you found it'
      ]
    },
    {
      id: '3',
      type: 'books',
      title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
      date: 'Summer 2024',
      content: 'The legendary "Gang of Four" book that revealed the ancient patterns used by master developers. Each pattern is like a spell in the grimoire of software design.',
      details: [
        'Singleton - Ensure only one instance exists',
        'Observer - Define one-to-many dependencies',
        'Factory - Create objects without specifying classes',
        'Strategy - Define family of algorithms',
        'Decorator - Add behavior to objects dynamically'
      ]
    },
    {
      id: '4',
      type: 'thoughts',
      title: 'The Philosophy of Debugging',
      date: 'Present Day',
      content: 'Debugging is not just about fixing broken code - it\'s a meditative practice that teaches patience, logical thinking, and humility. Every bug is a teacher in disguise.',
      details: [
        'Read error messages carefully - they often contain the solution',
        'Reproduce the bug consistently before attempting fixes',
        'Use the scientific method: hypothesis, test, analyze',
        'Sometimes the best solution is to step away and return fresh',
        'Document your discoveries for future adventurers'
      ]
    },
    {
      id: '5',
      type: 'music',
      title: 'Ambient Focus Tracks',
      date: 'Ongoing Collection',
      content: 'For those deep-thinking moments when complexity requires complete mental immersion. These ethereal soundscapes create the perfect environment for problem-solving.',
      details: [
        'Brian Eno - Music for Airports',
        'Stars of the Lid - The Tired Sounds of Stars of the Lid',
        'Tim Hecker - Ravedeath, 1972',
        'Grouper - Dragging a Dead Deer',
        'William Basinski - The Disintegration Loops'
      ]
    },
    {
      id: '6',
      type: 'thoughts',
      title: 'On Continuous Learning',
      date: 'Every Day',
      content: 'In the ever-evolving realm of technology, the only constant is change. Embracing lifelong learning is not just beneficial—it\'s essential for survival and growth.',
      details: [
        'Stay curious about emerging technologies',
        'Build small projects to test new concepts',
        'Share knowledge with the community',
        'Learn from failures as much as successes',
        'Remember that every expert was once a beginner'
      ]
    }
  ];

  const getEntryIcon = (type: JournalEntry['type']) => {
    switch (type) {
      case 'music': return <Music className="w-5 h-5" />;
      case 'books': return <BookOpen className="w-5 h-5" />;
      case 'thoughts': return <Coffee className="w-5 h-5" />;
    }
  };

  const getEntryColor = (type: JournalEntry['type']) => {
    switch (type) {
      case 'music': return 'text-purple-400 bg-purple-400';
      case 'books': return 'text-blue-400 bg-blue-400';
      case 'thoughts': return 'text-green-400 bg-green-400';
    }
  };

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fadeIn">
          <h1 className="text-5xl font-cinzel font-bold magic-text mb-4">
            Personal Journal
          </h1>
          <p className="text-xl text-neutral-400">
            Reflections, discoveries, and inspirations from the journey
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Journal Entries List */}
          <div className="space-y-4">
            {entries.map((entry, index) => (
              <div
                key={entry.id}
                onClick={() => setActiveEntry(entry)}
                className={`quest-scroll rounded-lg p-6 cursor-pointer transition-all duration-300 hover:scale-105 animate-slideIn ${
                  activeEntry?.id === entry.id ? 'ring-2 ring-golden-400' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded ${getEntryColor(entry.type)} bg-opacity-20`}>
                    {getEntryIcon(entry.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-brown-900">
                        {entry.title}
                      </h3>
                      <span className="text-xs text-brown-600">
                        {entry.date}
                      </span>
                    </div>
                    <p className="text-brown-800 text-sm leading-relaxed">
                      {entry.content.substring(0, 150)}...
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Entry Details */}
          <div className="sticky top-20 h-fit">
            {activeEntry ? (
              <div className="leather rounded-lg p-6 animate-fadeIn">
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`p-3 rounded ${getEntryColor(activeEntry.type)} bg-opacity-20`}>
                    {getEntryIcon(activeEntry.type)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-cinzel font-bold text-golden-400">
                      {activeEntry.title}
                    </h2>
                    <p className="text-neutral-400 text-sm">{activeEntry.date}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-neutral-300 leading-relaxed">
                    {activeEntry.content}
                  </p>
                </div>

                {activeEntry.details && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-golden-400 mb-3">
                      {activeEntry.type === 'music' ? 'Tracks' : 
                       activeEntry.type === 'books' ? 'Key Insights' : 
                       'Reflections'}
                    </h3>
                    <div className="space-y-2">
                      {activeEntry.details.map((detail, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-golden-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-neutral-300 text-sm">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeEntry.links && (
                  <div>
                    <h3 className="text-lg font-semibold text-golden-400 mb-3">Links</h3>
                    <div className="space-y-2">
                      {activeEntry.links.map((link) => (
                        <a
                          key={link.name}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-golden-400 hover:text-golden-300 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>{link.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="leather rounded-lg p-8 text-center">
                <BookOpen className="w-16 h-16 text-golden-400 mx-auto mb-4 opacity-50" />
                <p className="text-neutral-400 text-lg">
                  Select an entry to read its contents
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journal;