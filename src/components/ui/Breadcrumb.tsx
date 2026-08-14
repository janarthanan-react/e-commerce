import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: Crumb[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex items-center gap-2 lg:gap-3 mb-4 overflow-x-auto no-scrollbar">
      <Link to="/" className="flex items-center text-ink-light hover:text-primary transition-colors shrink-0">
        <Home className="w-4 h-4 lg:w-7 lg:h-7" />
      </Link>
      {items.map((item, i) => (
        <React.Fragment key={i}>
          <ChevronRight className="h-3.5 w-3.5 lg:h-5 lg:w-5 text-gray-300 shrink-0" />
          {item.path && i < items.length - 1 ? (
            <Link to={item.path} className="text-sm lg:text-base text-ink-light hover:text-primary whitespace-nowrap transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-lg lg:text-3xl font-bold text-gray-800 whitespace-nowrap">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
