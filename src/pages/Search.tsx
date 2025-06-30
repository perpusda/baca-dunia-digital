
import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { BookCard } from '@/components/BookCard';
import { Search as SearchIcon, Clock, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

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
      description: 'Novel klasik Indonesia tentang perjuangan pendidikan di Belitung.'
    },
    {
      id: '2',
      title: 'Bumi Manusia',
      author: 'Pramoedya Ananta Toer',
      coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
      rating: 4,
      description: 'Bagian pertama dari Tetralogi Buru yang menggambarkan kehidupan di masa kolonial.'
    }
  ];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      setIsSearching(true);
      // Simulate search delay
      setTimeout(() => {
        setSearchResults(sampleBooks);
        setIsSearching(false);
      }, 1000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Pencarian Buku
          </h1>
          <p className="text-gray-600 mb-6">
            Temukan buku yang Anda cari dari ribuan koleksi kami
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex">
              <Input
                type="text"
                placeholder="Cari judul buku, penulis, atau kata kunci..."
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
                <SearchIcon className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Hasil Pencarian "{searchTerm}"
            </h2>
            <p className="text-gray-600 mb-6">
              Ditemukan {searchResults.length} buku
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
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Mencari buku...</p>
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
                      onClick={() => {
                        setSearchTerm(term);
                        setTimeout(handleSearch, 100);
                      }}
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
                      onClick={() => {
                        setSearchTerm(term);
                        setTimeout(handleSearch, 100);
                      }}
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

        {/* Search Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tips Pencarian</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Cari berdasarkan judul</h4>
                <p className="text-gray-600">Ketik judul buku yang ingin Anda cari</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Cari berdasarkan penulis</h4>
                <p className="text-gray-600">Masukkan nama penulis untuk melihat semua karyanya</p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Cari berdasarkan kata kunci</h4>
                <p className="text-gray-600">Gunakan kata kunci topik atau genre yang diminati</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Search;
