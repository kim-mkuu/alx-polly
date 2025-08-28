'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Poll = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  createdBy: string;
  totalVotes: number;
  category?: string;
};

export default function PollsPage() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        // TODO: Replace with actual API call
        // Simulate API call with mock data
        const mockPolls: Poll[] = [
          {
            id: '1',
            title: 'Favorite Programming Language',
            description: 'What programming language do you prefer to work with?',
            createdAt: new Date().toISOString(),
            createdBy: 'John Doe',
            totalVotes: 42,
            category: 'Technology'
          },
          {
            id: '2',
            title: 'Best Frontend Framework',
            description: 'Which frontend framework do you think is the best?',
            createdAt: new Date().toISOString(),
            createdBy: 'Jane Smith',
            totalVotes: 36,
            category: 'Technology'
          },
          {
            id: '3',
            title: 'Remote Work Preferences',
            description: 'Do you prefer working remotely or in an office?',
            createdAt: new Date().toISOString(),
            createdBy: 'Alex Johnson',
            totalVotes: 28,
            category: 'Work'
          },
          {
            id: '4',
            title: 'Favorite Movie Genre',
            description: 'What type of movies do you enjoy watching the most?',
            createdAt: new Date().toISOString(),
            createdBy: 'Sarah Williams',
            totalVotes: 124,
            category: 'Entertainment'
          },
        ];

        setPolls(mockPolls);
      } catch (error) {
        console.error('Error fetching polls:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPolls();
  }, []);
  
  // Filter polls based on search input
  const filteredPolls = polls.filter(poll => 
    poll.title.toLowerCase().includes(filter.toLowerCase()) ||
    poll.description.toLowerCase().includes(filter.toLowerCase()) ||
    poll.category?.toLowerCase().includes(filter.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Polls</h1>
        <div className="flex justify-center items-center h-64">
          <p className="text-lg">Loading polls...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Polls</h1>
        <Link 
          href="/polls/create" 
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Create Poll
        </Link>
      </div>
      
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search polls..."
          className="w-full p-2 border rounded-md"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      {polls.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg">No polls found. Create your first poll!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPolls.map((poll) => (
            <Link 
              href={`/polls/${poll.id}`} 
              key={poll.id}
              className="block border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-semibold">{poll.title}</h2>
                  {poll.category && (
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                      {poll.category}
                    </span>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{poll.description}</p>
                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>By {poll.createdBy} • {new Date(poll.createdAt).toLocaleDateString()}</span>
                  <span>{poll.totalVotes} votes</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}