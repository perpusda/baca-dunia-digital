
import React from 'react';
import { BookCard } from '@/components/BookCard';
import { Navigation } from '@/components/Navigation';
import { Search, TrendingUp, Clock, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Home = () => {
  // Sample data for featured books
  const featuredBooks = [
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
    },
    {
      id: '3',
      title: 'Negeri 5 Menara',
      author: 'Ahmad Fuadi',
      coverImage: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop',
      rating: 5,
      description: 'Kisah inspiratif tentang persahabatan dan mimpi di pesantren.'
    },
    {
      id: '4',
      title: 'Ayat-Ayat Cinta',
      author: 'Habiburrahman El Shirazy',
      coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
      rating: 4,
      description: 'Novel romantis yang mengangkat nilai-nilai islami dalam kehidupan.'
    }
  ];

  const recentNews = [
    {
      title: 'Koleksi Buku Digital Terbaru Bulan Ini',
      date: '15 Desember 2024',
      excerpt: 'Kami telah menambahkan 50 judul buku baru ke dalam koleksi digital...'
    },
    {
      title: 'Program Literasi Digital untuk Pelajar',
      date: '10 Desember 2024',
      excerpt: 'Bergabunglah dalam program literasi digital gratis untuk pelajar...'
    },
    {
      title: 'Maintenance Sistem Terjadwal',
      date: '5 Desember 2024',
      excerpt: 'Sistem akan mengalami maintenance pada tanggal 20 Desember...'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Selamat Datang di PustakaWeb
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Perpustakaan Digital Modern untuk Semua
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="flex">
                <Input
                  type="text"
                  placeholder="Cari buku, penulis, atau topik..."
                  className="flex-1 text-gray-900 bg-white"
                />
                <Button className="ml-2 bg-gray-700 hover:bg-gray-600">
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">2,450</h3>
              <p className="text-gray-600">Total Buku Digital</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">1,234</h3>
              <p className="text-gray-600">Pembaca Aktif</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Star className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
              <h3 className="text-2xl font-bold text-gray-900">4.8</h3>
              <p className="text-gray-600">Rating Rata-rata</p>
            </CardContent>
          </Card>
        </div>

        {/* Featured Books */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-900">Buku Pilihan</h2>
            <Button variant="outline">Lihat Semua</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} {...book} />
            ))}
          </div>
        </div>

        {/* News & Information */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Berita & Informasi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentNews.map((news, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{news.title}</CardTitle>
                  <p className="text-sm text-gray-500">{news.date}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{news.excerpt}</p>
                  <Button variant="link" className="p-0 mt-2">
                    Baca Selengkapnya
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
