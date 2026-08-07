import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Camera } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/common/Button';

export const NotFoundPage = () => {
  return (
    <Container className="text-center py-20 space-y-6">
      <div className="text-8xl font-black gradient-text font-sans tracking-tight">404</div>
      <h1 className="text-2xl font-bold text-slate-100">Page Not Found</h1>
      <p className="text-xs text-slate-400 max-w-md mx-auto">
        The sign language gesture route you are searching for does not exist or has been moved.
      </p>

      <div className="flex justify-center gap-4 pt-4">
        <Link to="/">
          <Button variant="primary" icon={Home}>
            Return Home
          </Button>
        </Link>
        <Link to="/live">
          <Button variant="secondary" icon={Camera}>
            Live Camera
          </Button>
        </Link>
      </div>
    </Container>
  );
};

export default NotFoundPage;
