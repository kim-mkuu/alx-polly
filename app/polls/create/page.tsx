'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type PollOption = {
  id: string;
  text: string;
};

export default function CreatePollPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [options, setOptions] = useState<PollOption[]>([
    { id: '1', text: '' },
    { id: '2', text: '' },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleOptionChange = (id: string, value: string) => {
    setOptions(options.map(option => 
      option.id === id ? { ...option, text: value } : option
    ));
  };

  const addOption = () => {
    const newId = String(options.length + 1);
    setOptions([...options, { id: newId, text: '' }]);
  };

  const removeOption = (id: string) => {
    if (options.length <= 2) {
      setError('A poll must have at least 2 options');
      return;
    }
    setOptions(options.filter(option => option.id !== id));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    
    if (!description.trim()) {
      setError('Description is required');
      return;
    }
    
    const emptyOptions = options.filter(option => !option.text.trim());
    if (emptyOptions.length > 0) {
      setError('All options must have text');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // TODO: Replace with actual API call
      // Simulate API call
      console.log('Creating poll:', { title, description, options });
      
      // Simulate successful creation
      setTimeout(() => {
        setIsSubmitting(false);
        router.push('/polls');
      }, 1000);
    } catch (error) {
      console.error('Error creating poll:', error);
      setIsSubmitting(false);
      setError('Failed to create poll. Please try again.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link 
        href="/polls" 
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        ← Back to all polls
      </Link>
      
      <h1 className="text-3xl font-bold mb-6">Create a New Poll</h1>
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-800 rounded-md">
          <p>{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1">
            Poll Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter a clear, specific question"
            required
          />
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Provide additional context for your poll"
            rows={3}
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-3">
            Poll Options
          </label>
          
          <div className="space-y-3">
            {options.map((option) => (
              <div key={option.id} className="flex items-center gap-2">
                <input
                  type="text"
                  value={option.text}
                  onChange={(e) => handleOptionChange(option.id, e.target.value)}
                  className="flex-grow px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={`Option ${option.id}`}
                  required
                />
                <button
                  type="button"
                  onClick={() => removeOption(option.id)}
                  className="p-2 text-red-600 hover:text-red-800"
                  aria-label="Remove option"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          
          <button
            type="button"
            onClick={addOption}
            className="mt-3 text-blue-600 hover:text-blue-800 text-sm flex items-center"
          >
            + Add another option
          </button>
        </div>
        
        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400 w-full sm:w-auto"
          >
            {isSubmitting ? 'Creating Poll...' : 'Create Poll'}
          </button>
        </div>
      </form>
    </div>
  );
}