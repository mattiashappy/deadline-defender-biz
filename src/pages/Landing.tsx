
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { ArrowRight } from 'lucide-react';

const Landing = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Thank you for your interest!", {
        description: "We'll notify you when the app is available."
      });
      setEmail('');
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="bg-primary text-white py-4 px-6">
        <div className="container mx-auto flex justify-between items-center">
          <div className="h-8">
            <img 
              src="/lovable-uploads/1d605f69-7af3-4c01-8d56-72ab57cbe5e4.png" 
              alt="Bättrekoll.se" 
              className="h-full"
            />
          </div>
          <nav>
            <Link to="/app">
              <Button variant="ghost" className="text-white hover:bg-primary-light">
                Demo App
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary to-purple-dark py-16 text-white flex-grow">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Never Miss a Business Deadline Again</h1>
              <p className="text-xl mb-8">Track important tax dates, regulatory deadlines, and business milestones all in one place.</p>
              
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-purple-dark text-xl font-semibold mb-4">Get Early Access</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Enter your email to be notified when we launch
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-purple-light text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Notify Me"}
                    {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
                  </Button>
                </form>
              </div>
            </div>
            
            <div className="md:w-1/2 md:pl-10">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-light to-accent rounded-lg blur opacity-75"></div>
                <div className="bg-white rounded-lg shadow-xl p-2 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=600&q=80" 
                    alt="App Preview" 
                    className="rounded-md w-full"
                  />
                </div>
              </div>
              
              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <div className="bg-white bg-opacity-10 p-4 rounded-lg">
                  <h3 className="font-bold text-2xl">100%</h3>
                  <p className="text-sm">Business Compliance</p>
                </div>
                <div className="bg-white bg-opacity-10 p-4 rounded-lg">
                  <h3 className="font-bold text-2xl">0</h3>
                  <p className="text-sm">Missed Deadlines</p>
                </div>
                <div className="bg-white bg-opacity-10 p-4 rounded-lg">
                  <h3 className="font-bold text-2xl">24/7</h3>
                  <p className="text-sm">Peace of Mind</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">Key Features</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Deadline Alerts</h3>
              <p className="text-gray-600">Receive timely notifications before important deadlines to avoid penalties and late fees.</p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Business Categories</h3>
              <p className="text-gray-600">Organize your tasks by category: taxes, licenses, insurance, payroll and more.</p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Progress Tracking</h3>
              <p className="text-gray-600">Visualize your task completion progress and stay on top of your business obligations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <img 
                src="/lovable-uploads/1d605f69-7af3-4c01-8d56-72ab57cbe5e4.png" 
                alt="Bättrekoll.se" 
                className="h-8"
              />
              <p className="text-gray-600 mt-2">© 2025 Bättrekoll. All rights reserved.</p>
            </div>
            
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-primary">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-primary">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-primary">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
