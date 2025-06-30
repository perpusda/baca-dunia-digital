
import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { BookCard } from '@/components/BookCard';
import { Search as SearchIcon, Clock, TrendingUp, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HelpChat } from '@/components/HelpChat';
import { aiService } from '@/services/aiService';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSmartResults, setShowSmartResults] = useState(false);

  const trendingSearches = [
    'Laskar Pelangi',
    'Bumi Manusia',
    'Filosofi Teras',
    'Negeri 5 Menara',
    'Ayat-Ayat Cinta'
  ];

  const recentSearches = [
    'Andrea Hirata',
    'Novel Indonesia',
    'Buku Motivasi',
    'Sejarah Indonesia'
  ];

  const sampleBooks = [
    {
      id: '1',
      title: 'Laskar Pelangi',
      author: 'Andrea Hirata',
      coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop',
      rating: 5,
      description: 'Novel klasik Indonesia tentang perjuangan pendidikan di Belitung.',
      category: 'Sastra Indonesia'
    },
    {
      id: '2',
      title: 'Bumi Manusia',
      author: 'Pramoedya Ananta Toer',
      coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
      rating: 4,
      description: 'Bagian pertama dari Tetralogi Buru yang menggambarkan kehidupan di masa kolonial.',
      category: 'Sejarah'
    },
    {
      id: '3',
      title: 'Filosofi Teras',
      author: 'Henry Manampiring',
      coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
      rating: 5,
      description: 'Pengenalan filosofi Stoikisme untuk kehidupan modern.',
      category: 'Filosofi'
    },
    {
      id: '4',
      title: 'Resep Nusantara',
      author: 'Chef Indonesia',
      coverImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=400&fit=crop',
      rating: 4,
      description: 'Kumpulan resep masakan tradisional Indonesia.',
      category: 'Kuliner'
    }
  ];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      setIsSearching(true);
      setShowSmartResults(true);
      
      // Simulate search delay
      setTimeout(() => {
        // Use AI enhanced search
        const results = aiService.enhancedSearch(searchTerm, sampleBooks);
        setSearchResults(results);
        setIsSearching(false);
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleTrendingClick = (term) => {
    setSearchTerm(term);
    setTimeout(handleSearch, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Pencarian Buku Pintar
          </h1>
          <p className="text-gray-600 mb-6">
            Temukan buku yang Anda cari dengan bantuan AI dari ribuan koleksi kami
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex">
              <Input
                type="text"
                placeholder="Cari judul buku, penulis, kata kunci, atau topik..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 text-lg py-3"
              />
              <Button 
                onClick={handleSearch}
                className="ml-2 px-6"
                disabled={isSearching}
              >
                {showSmartResults ? (
                  <Sparkles className="h-5 w-5" />
                ) : (
                  <SearchIcon className="h-5 w-5" />
                )}
              </Button>
            </div>
            {showSmartResults && (
              <p className="text-sm text-primary mt-2 flex items-center justify-center">
                <Sparkles className="h-4 w-4 mr-1" />
                Pencarian ditingkatkan dengan AI
              </p>
            )}
          </div>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <Sparkles className="h-6 w-6 text-primary mr-2" />
              Hasil Pencarian Pintar "{searchTerm}"
            </h2>
            <p className="text-gray-600 mb-6">
              Ditemukan {searchResults.length} buku (termasuk hasil berdasarkan topik terkait)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {searchResults.map((book) => (
                <BookCard key={book.id} {...book} />
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {isSearching && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">AI sedang mencari buku terbaik untuk Anda...</p>
          </div>
        )}

        {/* No search performed yet */}
        {searchResults.length === 0 && !isSearching && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Trending Searches */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
                  Pencarian Trending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {trendingSearches.map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handleTrendingClick(term)}
                      className="block w-full text-left p-2 rounded hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-blue-600 hover:text-blue-800">{term}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Searches */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-blue-500" />
                  Pencarian Terkini
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {recentSearches.map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handleTrendingClick(term)}
                      className="block w-full text-left p-2 rounded hover:bg-gray-100 transition-colors"
                    >
                      <span className="text-gray-600 hover:text-gray-800">{term}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Smart Search Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Sparkles className="h-5 w-5 mr-2 text-primary" />
              Tips Pencarian Pintar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Pencarian Topik</h4>
                <p className="text-gray-600">Coba "buku tentang memasak" untuk hasil yang lebih luas</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Sinonim Otomatis</h4>
                <p className="text-gray-600">AI akan mencari kata terkait seperti "filosofi" dan "filsafat"</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Konteks Cerdas</h4>
                <p className="text-gray-600">Pencarian memahami konteks dan memberikan hasil relevan</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <HelpChat />
    </div>
  );
};

export default Search;
