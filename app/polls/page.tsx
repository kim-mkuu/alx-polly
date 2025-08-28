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
};

export default function PollsPage() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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
          },
          {
            id: '2',
            title: 'Best Frontend Framework',
            description: 'Which frontend framework do you think is the best?',
            createdAt: new Date().toISOString(),
            createdBy: 'Jane Smith',
            totalVotes: 36,
          },
          {
            id: '3',
            title: 'Remote Work Preferences',
            description: 'Do you prefer working remotely or in an office?',
            createdAt: new Date().toISOString(),
            createdBy: 'Alex Johnson',
            totalVotes: 28,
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

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Loading polls...</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Polls</h1>
        <Link 
          href="/polls/create" 
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Create Poll
        </Link>
      </div>

      {polls.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg">No polls found. Create your first poll!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {polls.map((poll) => (
            <Link 
              href={`/polls/${poll.id}`} 
              key={poll.id}
              className="block border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{poll.title}</h2>
                <p className="text-gray-600 mb-4 line-clamp-2">{poll.description}</p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{poll.totalVotes} votes</span>
                  <span>By {poll.createdBy}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}