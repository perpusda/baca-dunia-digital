
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Star, TrendingUp, Users, Award } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Home = () => {
  const stats = [
    { label: 'Total Buku', value: '2,500+', icon: BookOpen },
    { label: 'Pengguna Aktif', value: '1,200+', icon: Users },
    { label: 'Rating Rata-rata', value: '4.8', icon: Star },
    { label: 'Trending Bulan Ini', value: '150+', icon: TrendingUp },
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Koleksi Lengkap',
      description: 'Ribuan buku dari berbagai genre dan kategori tersedia untuk dibaca'
    },
    {
      icon: Search,
      title: 'Pencarian Mudah',
      description: 'Temukan buku favorit Anda dengan sistem pencarian yang canggih'
    },
    {
      icon: Star,
      title: 'Review & Rating',
      description: 'Baca ulasan dari pembaca lain dan berikan rating untuk buku favorit'
    },
    {
      icon: Award,
      title: 'Rekomendasi Personal',
      description: 'Dapatkan rekomendasi buku yang sesuai dengan minat baca Anda'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent">
              Selamat Datang di Baca Kita
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Platform digital untuk membaca dan mengelola koleksi buku. 
              Temukan ribuan buku berkualitas dan nikmati pengalaman membaca yang tak terlupakan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="btn-glow hover-lift">
                <Link to="/books">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Jelajahi Koleksi
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="hover-lift">
                <Link to="/search">
                  <Search className="mr-2 h-5 w-5" />
                  Cari Buku
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Mengapa Memilih Baca Kita?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Kami menyediakan platform terbaik untuk pengalaman membaca digital yang nyaman dan menyenangkan
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="book-card group">
                <CardHeader className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Mulai Petualangan Membaca Anda</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Bergabunglah dengan ribuan pembaca lainnya dan temukan buku-buku terbaik di Baca Kita
          </p>
          <Button asChild size="lg" className="btn-glow hover-lift">
            <Link to="/account">
              Mulai Sekarang
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/10">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold">Baca Kita</span>
              <span className="text-sm text-muted-foreground">
                Blora Membaca, Blora Bercahaya
              </span>
            </div>
          </div>
          <p className="text-muted-foreground">
            © 2024 Baca Kita. Platform digital untuk membaca dan mengelola koleksi buku.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
