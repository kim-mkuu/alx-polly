'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type PollOption = {
  id: string;
  text: string;
  votes: number;
};

type Poll = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  createdBy: string;
  options: PollOption[];
  totalVotes: number;
};

export default function PollDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [poll, setPoll] = useState<Poll | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchPoll = async () => {
      try {
        // TODO: Replace with actual API call
        // Simulate API call with mock data
        const mockPoll: Poll = {
          id: params.id,
          title: 'Favorite Programming Language',
          description: 'What programming language do you prefer to work with?',
          createdAt: new Date().toISOString(),
          createdBy: 'John Doe',
          options: [
            { id: '1', text: 'JavaScript', votes: 15 },
            { id: '2', text: 'Python', votes: 12 },
            { id: '3', text: 'Java', votes: 8 },
            { id: '4', text: 'C#', votes: 7 },
          ],
          totalVotes: 42,
        };

        setPoll(mockPoll);
      } catch (error) {
        console.error('Error fetching poll:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPoll();
  }, [params.id]);

  const handleVote = async () => {
    if (!selectedOption) return;
    
    setIsSubmitting(true);
    
    try {
      // TODO: Replace with actual API call
      // Simulate API call
      console.log(`Voted for option ${selectedOption} in poll ${params.id}`);
      
      // Update UI optimistically
      if (poll) {
        const updatedOptions = poll.options.map(option => {
          if (option.id === selectedOption) {
            return { ...option, votes: option.votes + 1 };
          }
          return option;
        });
        
        setPoll({
          ...poll,
          options: updatedOptions,
          totalVotes: poll.totalVotes + 1,
        });
        
        setHasVoted(true);
      }
    } catch (error) {
      console.error('Error submitting vote:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Loading poll...</h1>
      </div>
    );
  }

  if (!poll) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Poll not found</h1>
        <Link 
          href="/polls" 
          className="text-blue-600 hover:underline"
        >
          Back to all polls
        </Link>
      </div>
    );
  }

  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link 
        href="/polls" 
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← Back to all polls
      </Link>
      
      <h1 className="text-3xl font-bold mb-2">{poll.title}</h1>
      <p className="text-gray-600 mb-6">{poll.description}</p>
      
      <div className="mb-6">
        <p className="text-sm text-gray-500">Created by {poll.createdBy}</p>
        <p className="text-sm text-gray-500">
          {new Date(poll.createdAt).toLocaleDateString()}
        </p>
      </div>
      
      <div className="space-y-4">
        {poll.options.map((option) => {
          const percentage = totalVotes > 0 
            ? Math.round((option.votes / totalVotes) * 100) 
            : 0;
            
          return (
            <div key={option.id} className="border rounded-lg p-4">
              <div className="flex items-center mb-2">
                {!hasVoted && (
                  <input
                    type="radio"
                    id={option.id}
                    name="poll-option"
                    value={option.id}
                    checked={selectedOption === option.id}
                    onChange={() => setSelectedOption(option.id)}
                    className="mr-3"
                    disabled={hasVoted || isSubmitting}
                  />
                )}
                <label 
                  htmlFor={option.id} 
                  className={`flex-grow ${hasVoted ? '' : 'cursor-pointer'}`}
                >
                  {option.text}
                </label>
                {hasVoted && (
                  <span className="text-gray-600 ml-2">{percentage}%</span>
                )}
              </div>
              
              {hasVoted && (
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full" 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {!hasVoted && (
        <button
          onClick={handleVote}
          disabled={!selectedOption || isSubmitting}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Vote'}
        </button>
      )}
      
      {hasVoted && (
        <div className="mt-6 p-4 bg-green-50 text-green-800 rounded-md">
          <p>Thank you for voting! Your response has been recorded.</p>
        </div>
      )}
      
      <div className="mt-6 text-sm text-gray-500">
        <p>Total votes: {poll.totalVotes}</p>
      </div>
    </div>
  );
}