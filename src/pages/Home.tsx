
import React, { useEffect, useState } from 'react';
import { BookCard } from '@/components/BookCard';
import { Navigation } from '@/components/Navigation';
import { Search, TrendingUp, Clock, Star, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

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
      excerpt: 'Kami telah menambahkan 50 judul buku baru ke dalam koleksi digital...',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=200&fit=crop'
    },
    {
      title: 'Program Literasi Digital untuk Pelajar',
      date: '10 Desember 2024',
      excerpt: 'Bergabunglah dalam program literasi digital gratis untuk pelajar...',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=200&fit=crop'
    },
    {
      title: 'Maintenance Sistem Terjadwal',
      date: '5 Desember 2024',
      excerpt: 'Sistem akan mengalami maintenance pada tanggal 20 Desember...',
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=200&fit=crop'
    }
  ];

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className={`text-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Selamat Datang di PustakaWeb
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto">
              Perpustakaan Digital Modern untuk Semua
            </p>
            
            {/* Enhanced Search Bar */}
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative flex bg-card rounded-xl border border-border/50 shadow-lg">
                <Input
                  type="text"
                  placeholder="Cari buku, penulis, atau topik..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 border-0 bg-transparent text-lg px-6 py-4 focus-visible:ring-0"
                />
                <Button 
                  onClick={handleSearch}
                  className="m-2 px-6 btn-glow"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: TrendingUp, value: '2,450', label: 'Total Buku Digital', color: 'text-blue-500' },
            { icon: Clock, value: '1,234', label: 'Pembaca Aktif', color: 'text-green-500' },
            { icon: Star, value: '4.8', label: 'Rating Rata-rata', color: 'text-yellow-500' }
          ].map((stat, index) => (
            <Card key={index} className="custom-shadow hover-lift animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
              <CardContent className="p-8 text-center">
                <div className={`inline-flex p-4 rounded-full bg-muted/30 mb-4`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-2">{stat.value}</h3>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Books */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Buku Pilihan</h2>
              <p className="text-muted-foreground">Koleksi terbaik yang direkomendasikan untuk Anda</p>
            </div>
            <Button variant="outline" className="group hover:bg-primary hover:text-primary-foreground">
              Lihat Semua
              <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book, index) => (
              <div 
                key={book.id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <BookCard 
                  {...book} 
                  onClick={() => navigate(`/book/${book.id}`)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* News & Information */}
        <div>
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Berita & Informasi</h2>
            <p className="text-muted-foreground">Update terbaru dari PustakaWeb</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentNews.map((news, index) => (
              <Card 
                key={index} 
                className="group hover-lift custom-shadow animate-fade-in cursor-pointer overflow-hidden"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {news.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{news.date}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{news.excerpt}</p>
                  <Button variant="link" className="p-0 h-auto font-medium group">
                    Baca Selengkapnya
                    <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-1" />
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
