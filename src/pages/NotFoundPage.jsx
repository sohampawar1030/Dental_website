import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center px-6 py-12 text-center md:px-10">
      <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
        <AlertCircle className="h-12 w-12 text-primary" />
      </div>
      
      <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">
        404 - Page Not Found
      </h1>
      
      <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">
        Oops! The page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
      </p>

      <div className="mt-10">
        <Link 
          to="/" 
          className="btn-glow inline-flex items-center gap-2 rounded-xl gradient-blue px-8 py-4 text-sm font-semibold text-white shadow-soft transition-all hover:scale-105"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
