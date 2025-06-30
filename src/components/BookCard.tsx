
import React from 'react';
import { Star, User } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  rating: number;
  description: string;
  onClick?: () => void;
}

export const BookCard = ({ 
  id, 
  title, 
  author, 
  coverImage, 
  rating, 
  description,
  onClick 
}: BookCardProps) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={cn(
          'h-4 w-4',
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        )}
      />
    ));
  };

  return (
    <Card 
      className="book-card cursor-pointer overflow-hidden bg-white"
      onClick={onClick}
    >
      <div className="aspect-[3/4] relative overflow-hidden">
        <img
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{title}</h3>
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <User className="h-3 w-3 mr-1" />
          <span>{author}</span>
        </div>
        <div className="flex items-center mb-2">
          {renderStars(rating)}
          <span className="text-sm text-gray-600 ml-2">({rating}/5)</span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
      </CardContent>
    </Card>
  );
};

// Helper function for className concatenation
const cn = (...classes: string[]) => {
  return classes.filter(Boolean).join(' ');
};
