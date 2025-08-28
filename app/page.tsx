import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Welcome to Alx-Polly</h1>
        <p className="text-xl mb-8">Create, share, and analyze polls with ease</p>
        
        <div className="flex gap-4 mb-12">
          <Link 
            href="/polls" 
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Browse Polls
          </Link>
          <Link 
            href="/polls/create" 
            className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            Create Poll
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Create Polls</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Design custom polls with multiple options and share them with your audience.
            </p>
          </div>
          
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Collect Responses</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Gather feedback and opinions from participants in real-time.
            </p>
          </div>
          
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Analyze Results</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              View detailed analytics and visualizations of your poll results.
            </p>
          </div>
        </div>
        
        <div className="mt-16 p-8 bg-gray-50 dark:bg-gray-800 rounded-lg w-full">
          <h2 className="text-2xl font-semibold mb-4">Get Started Today</h2>
          <p className="mb-6">Join thousands of users who are already creating engaging polls.</p>
          <Link 
            href="/auth/register" 
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Sign Up for Free
          </Link>
        </div>
      </div>
    </div>
  );
}
