
import React, { useState } from 'react';
import { Star, User, Eye, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={cn(
          'h-3 w-3 transition-colors',
          index < rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground/30'
        )}
      />
    ));
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  return (
    <Card 
      className="book-card group cursor-pointer overflow-hidden bg-card border-border/50"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[3/4] relative overflow-hidden">
        <img
          src={coverImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Hover Actions */}
        <div className={cn(
          "absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}>
          <Button
            size="sm"
            variant="secondary"
            className="backdrop-blur-sm bg-white/90 hover:bg-white text-black shadow-lg"
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
          >
            <Eye className="h-4 w-4 mr-1" />
            Lihat
          </Button>
          <Button
            size="sm"
            variant="secondary"
            className={cn(
              "backdrop-blur-sm shadow-lg transition-colors",
              isFavorited 
                ? "bg-red-500/90 hover:bg-red-600 text-white" 
                : "bg-white/90 hover:bg-white text-black"
            )}
            onClick={handleFavoriteClick}
          >
            <Heart className={cn("h-4 w-4", isFavorited && "fill-current")} />
          </Button>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
          <Star className="h-3 w-3 text-yellow-400 fill-current" />
          {rating.toFixed(1)}
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center text-sm text-muted-foreground mb-2">
            <User className="h-3 w-3 mr-1 flex-shrink-0" />
            <span className="truncate">{author}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {renderStars(rating)}
          </div>
          <span className="text-xs text-muted-foreground font-medium">
            {rating}/5
          </span>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};
