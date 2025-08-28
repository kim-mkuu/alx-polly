'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../context/auth-context';

type UserPoll = {
  id: string;
  title: string;
  createdAt: string;
  totalVotes: number;
};

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const [userPolls, setUserPolls] = useState<UserPoll[]>([]);
  const [isLoadingPolls, setIsLoadingPolls] = useState(true);

  useEffect(() => {
    const fetchUserPolls = async () => {
      if (!user) return;
      
      try {
        // TODO: Replace with actual API call
        // Simulate API call with mock data
        const mockPolls: UserPoll[] = [
          {
            id: '1',
            title: 'Favorite Programming Language',
            createdAt: new Date().toISOString(),
            totalVotes: 42,
          },
          {
            id: '2',
            title: 'Best Frontend Framework',
            createdAt: new Date().toISOString(),
            totalVotes: 36,
          },
        ];

        setUserPolls(mockPolls);
      } catch (error) {
        console.error('Error fetching user polls:', error);
      } finally {
        setIsLoadingPolls(false);
      }
    };

    fetchUserPolls();
  }, [user]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Loading...</h1>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
          <div className="flex">
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                You need to be logged in to view your dashboard.
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <Link 
            href="/auth/login" 
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Sign in
          </Link>
          <Link 
            href="/auth/register" 
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Create an account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user.name}!</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Your Polls</h2>
          <p className="text-3xl font-bold">{userPolls.length}</p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Total Votes</h2>
          <p className="text-3xl font-bold">
            {userPolls.reduce((sum, poll) => sum + poll.totalVotes, 0)}
          </p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Account Type</h2>
          <p className="text-3xl font-bold">Free</p>
        </div>
      </div>
      
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-semibold">Your Polls</h2>
        <Link 
          href="/polls/create" 
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Create New Poll
        </Link>
      </div>
      
      {isLoadingPolls ? (
        <p>Loading your polls...</p>
      ) : userPolls.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
          <p className="mb-4">You haven't created any polls yet.</p>
          <Link 
            href="/polls/create" 
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Create Your First Poll
          </Link>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Title
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Created
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Votes
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {userPolls.map((poll) => (
                <tr key={poll.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium">
                      {poll.title}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 dark:text-gray-300">
                      {new Date(poll.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      {poll.totalVotes}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Link 
                      href={`/polls/${poll.id}`} 
                      className="text-blue-600 hover:text-blue-900 dark:hover:text-blue-400 mr-4"
                    >
                      View
                    </Link>
                    <Link 
                      href={`/polls/${poll.id}/edit`} 
                      className="text-green-600 hover:text-green-900 dark:hover:text-green-400 mr-4"
                    >
                      Edit
                    </Link>
                    <button 
                      className="text-red-600 hover:text-red-900 dark:hover:text-red-400"
                      onClick={() => alert(`Delete poll ${poll.id}`)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}