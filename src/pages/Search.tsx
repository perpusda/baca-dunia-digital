
import React, { useState, useMemo } from 'react';
import { Search as SearchIcon, BookOpen, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { BookCard } from '@/components/BookCard';
import { HelpChat } from '@/components/HelpChat';
import { useBooks } from '@/hooks/useBooks';
import { aiService } from '@/services/aiService';

const Search = () => {
  const navigate = useNavigate();
  const { books, loading } = useBooks();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    setHasSearched(true);
    
    // Use AI enhanced search
    const results = aiService.enhancedSearch(searchQuery.trim(), books);
    setSearchResults(results);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const popularCategories = useMemo(() => {
    const categoryCounts = books.reduce((acc, book) => {
      acc[book.category] = (acc[book.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(categoryCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8)
      .map(([category, count]) => ({ category, count }));
  }, [books]);

  const popularSearches = ['filosofi', 'sejarah', 'novel', 'pengembangan diri', 'bisnis'];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Cari Buku
          </h1>
          <div className="flex items-center gap-2 justify-center mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <p className="text-gray-600">
              Pencarian pintar dengan AI - coba kata kunci seperti "buku tentang memasak" 
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Masukkan kata kunci pencarian..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <Button 
              onClick={handleSearch}
              size="lg"
              disabled={!searchQuery.trim()}
            >
              <SearchIcon className="mr-2 h-4 w-4" />
              Cari
            </Button>
          </div>
        </div>

        {/* Quick Search Suggestions */}
        {!hasSearched && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Popular Searches */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Pencarian Populer</h3>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((term) => (
                    <Badge
                      key={term}
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                      onClick={() => {
                        setSearchQuery(term);
                        const results = aiService.enhancedSearch(term, books);
                        setSearchResults(results);
                        setHasSearched(true);
                      }}
                    >
                      {term}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Popular Categories */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Kategori Populer</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {popularCategories.map(({ category, count }) => (
                    <div
                      key={category}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                      onClick={() => {
                        setSearchQuery(category);
                        const results = aiService.enhancedSearch(category, books);
                        setSearchResults(results);
                        setHasSearched(true);
                      }}
                    >
                      <div className="font-medium text-gray-900">{category}</div>
                      <div className="text-sm text-gray-500">{count} buku</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Search Results */}
        {hasSearched && (
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Hasil Pencarian
              </h2>
              {searchQuery && (
                <Badge variant="outline">
                  "{searchQuery}" - {searchResults.length} hasil
                </Badge>
              )}
            </div>

            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {searchResults.map((book) => (
                  <BookCard
                    key={book.id}
                    id={book.id}
                    title={book.title}
                    author={book.author}
                    coverImage={book.cover_url || `/placeholder.svg`}
                    rating={book.rating || 0}
                    description={book.description || ''}
                    onClick={() => navigate(`/book/${book.id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Tidak ada hasil ditemukan
                </h3>
                <p className="text-gray-500 mb-4">
                  Coba gunakan kata kunci yang berbeda atau lebih spesifik
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchResults([]);
                    setHasSearched(false);
                  }}
                >
                  Reset Pencarian
                </Button>
              </div>
            )}
          </div>
        )}
      </main>

      <HelpChat />
    </div>
  );
};

export default Search;
