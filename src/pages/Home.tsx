
import React, { useState, useEffect } from 'react';
import { BookOpen, TrendingUp, Users, Award, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Navigation } from '@/components/Navigation';
import { BookCard } from '@/components/BookCard';
import { HelpChat } from '@/components/HelpChat';
import { useAuth } from '@/hooks/useAuth';
import { useBooks } from '@/hooks/useBooks';
import { aiService } from '@/services/aiService';

const Home = () => {
  const navigate = useNavigate();
  const { userProfile, isAdmin } = useAuth();
  const { books, loading } = useBooks();
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [readingChallenges, setReadingChallenges] = useState<any[]>([]);

  useEffect(() => {
    if (books.length > 0) {
      // Get AI recommendations
      const recs = aiService.getRecommendations(books);
      setRecommendations(recs);
      
      // Get reading challenges
      const challenges = aiService.getReadingChallenges();
      setReadingChallenges(challenges);
    }
  }, [books]);

  const stats = [
    { 
      icon: BookOpen, 
      label: 'Total Buku', 
      value: books.length.toString(),
      description: 'Koleksi lengkap'
    },
    { 
      icon: TrendingUp, 
      label: 'Buku Populer', 
      value: books.filter(book => (book.rating || 0) >= 4.5).length.toString(),
      description: 'Rating tinggi'
    },
    { 
      icon: Users, 
      label: 'Pembaca Aktif', 
      value: '127',
      description: 'Pengguna terdaftar'
    },
    { 
      icon: Award, 
      label: 'Kategori', 
      value: new Set(books.map(book => book.category)).size.toString(),
      description: 'Beragam genre'
    },
  ];

  const featuredBooks = books
    .filter(book => (book.rating || 0) >= 4.0)
    .slice(0, 6);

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
      
      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Welcome Section */}
        <section className="text-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Selamat Datang di <span className="text-primary">Baca Kita</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Jelajahi ribuan buku digital dan temukan pengetahuan baru untuk memperkaya wawasan Anda
            </p>
            {userProfile && (
              <div className="flex items-center justify-center gap-2">
                <Badge variant="secondary" className="text-sm">
                  Hai, {userProfile.full_name || 'Pengguna'}!
                </Badge>
                {isAdmin && (
                  <Badge variant="default" className="text-sm">
                    Administrator
                  </Badge>
                )}
              </div>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate('/books')}
              className="bg-primary hover:bg-primary/90"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              Jelajahi Koleksi
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/search')}
            >
              Cari Buku
            </Button>
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-gray-700 mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        {/* AI Recommendations Section */}
        {recommendations.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold text-gray-900">Rekomendasi untuk Anda</h2>
              <Badge variant="secondary" className="ml-2">AI Powered</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((rec) => {
                const book = books.find(b => b.id === rec.id);
                if (!book) return null;
                
                return (
                  <Card key={book.id} className="group hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="w-16 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                          {book.title.charAt(0)}
                        </div>
                        <div className="flex-1 space-y-2">
                          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                            {book.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">{book.author}</p>
                          <Badge variant="outline" className="text-xs">
                            {book.category}
                          </Badge>
                          <p className="text-xs text-blue-600 font-medium">
                            💡 {rec.reason}
                          </p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        className="w-full mt-3"
                        onClick={() => navigate(`/book/${book.id}`)}
                      >
                        Lihat Detail
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Featured Books Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-gray-900">Buku Pilihan</h2>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/books')}
              className="text-primary hover:text-primary/80"
            >
              Lihat Semua
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBooks.map((book) => (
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
        </section>

        {/* Reading Challenges Section */}
        {readingChallenges.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-bold text-gray-900">Jalur Membaca Rekomendasi</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {readingChallenges.map((challenge) => (
                <Card key={challenge.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{challenge.title}</CardTitle>
                    <CardDescription>{challenge.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Durasi: {challenge.duration}</span>
                      <Badge variant="outline">{challenge.difficulty}</Badge>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Buku yang disarankan:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {challenge.books.slice(0, 3).map((bookTitle: string, idx: number) => (
                          <li key={idx}>• {bookTitle}</li>
                        ))}
                      </ul>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      Mulai Tantangan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </main>

      <HelpChat />
    </div>
  );
};

export default Home;
