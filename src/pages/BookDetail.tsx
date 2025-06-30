
import React, { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Star, User, Calendar, Download, Heart, Share2, Smile, Frown, Meh, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { HelpChat } from '@/components/HelpChat';
import { aiService } from '@/services/aiService';

const BookDetail = () => {
  const [userRating, setUserRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isReading, setIsReading] = useState(false);
  const [bookInsights, setBookInsights] = useState(null);

  useEffect(() => {
    // Get AI insights for this book
    const insights = aiService.getBookInsights('1');
    setBookInsights(insights);
  }, []);

  // Sample book data
  const book = {
    id: '1',
    title: 'Laskar Pelangi',
    author: 'Andrea Hirata',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    rating: 4.8,
    totalRatings: 1247,
    publishedDate: '2005',
    pages: 529,
    category: 'Sastra Indonesia',
    isbn: '978-979-22-1952-8',
    description: 'Laskar Pelangi adalah novel pertama karya Andrea Hirata yang diterbitkan oleh Bentang Pustaka pada tahun 2005. Novel ini bercerita tentang kehidupan 10 anak dari keluarga miskin yang bersekolah di sebuah sekolah Muhammadiyah di Belitung yang penuh dengan keterbatasan. Mereka adalah Ahmad, Lintang, Sahara, A Kiong, Syahdan, Kucai, Borek, Trapani, Harun, dan Mahar. Kesepuluh anak ini tergabung dalam kelompok belajar yang mereka sebut "Laskar Pelangi".',
    pdfUrl: '/sample-book.pdf'
  };

  const reviews = [
    {
      id: 1,
      userName: 'Siti Nurhaliza',
      userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'Buku yang sangat menginspirasi! Cerita tentang perjuangan anak-anak untuk mendapatkan pendidikan sangat menyentuh hati.',
      date: '2 hari yang lalu'
    },
    {
      id: 2,
      userName: 'Ahmad Ridwan',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 4,
      comment: 'Narasi yang mengalir dengan baik dan karakter yang kuat. Sangat direkomendasikan untuk dibaca.',
      date: '1 minggu yang lalu'
    },
    {
      id: 3,
      userName: 'Maya Sari',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'Masterpiece sastra Indonesia! Membuat saya tertawa dan menangis di saat bersamaan.',
      date: '2 minggu yang lalu'
    }
  ];

  const renderStars = (rating: number, interactive = false) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
        onClick={interactive ? () => setUserRating(index + 1) : undefined}
      />
    ));
  };

  const getSentimentIcon = (comment: string) => {
    const sentiment = aiService.analyzeSentiment(comment);
    switch (sentiment.sentiment) {
      case 'positive':
        return <Smile className="h-4 w-4 text-green-500" />;
      case 'negative':
        return <Frown className="h-4 w-4 text-red-500" />;
      default:
        return <Meh className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleSubmitReview = () => {
    if (userRating > 0 && comment.trim()) {
      console.log('Submitting review:', { rating: userRating, comment });
      // Here you would typically send the review to your backend
      setUserRating(0);
      setComment('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Book Cover and Actions */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="text-center">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full max-w-sm mx-auto rounded-lg shadow-lg mb-6"
                  />
                  
                  <div className="space-y-3">
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      onClick={() => setIsReading(true)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Baca Sekarang
                    </Button>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" className="flex-1">
                        <Heart className="h-4 w-4 mr-2" />
                        Favorit
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Share2 className="h-4 w-4 mr-2" />
                        Bagikan
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Book Details and Reviews */}
          <div className="lg:col-span-2 space-y-6">
            {/* Book Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl font-bold">{book.title}</CardTitle>
                <div className="flex items-center space-x-4 text-gray-600">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    <span>{book.author}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{book.publishedDate}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {renderStars(Math.floor(book.rating))}
                  </div>
                  <span className="text-lg font-semibold text-gray-900">{book.rating}</span>
                  <span className="text-gray-600">({book.totalRatings} ulasan)</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Halaman:</span>
                    <p className="text-gray-600">{book.pages}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Kategori:</span>
                    <p className="text-gray-600">{book.category}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">ISBN:</span>
                    <p className="text-gray-600">{book.isbn}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Format:</span>
                    <p className="text-gray-600">PDF</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Deskripsi</h3>
                  <p className="text-gray-700 leading-relaxed">{book.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            {bookInsights && (
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-primary">
                    <Lightbulb className="h-6 w-6 mr-2" />
                    Wawasan Utama dari AI
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-700 font-medium bg-primary/5 p-4 rounded-lg">
                      {bookInsights.summary}
                    </p>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Poin-poin Kunci:</h4>
                      <ul className="space-y-2">
                        {bookInsights.insights.map((insight, index) => (
                          <li key={index} className="flex items-start">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span className="text-gray-700">{insight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Write Review */}
            <Card>
              <CardHeader>
                <CardTitle>Berikan Ulasan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating Anda
                    </label>
                    <div className="flex items-center space-x-1">
                      {renderStars(userRating, true)}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Komentar
                    </label>
                    <Textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tulis ulasan Anda tentang buku ini..."
                      rows={4}
                    />
                  </div>
                  <Button 
                    onClick={handleSubmitReview}
                    disabled={userRating === 0 || !comment.trim()}
                  >
                    Kirim Ulasan
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Reviews with Sentiment Analysis */}
            <Card>
              <CardHeader>
                <CardTitle>Ulasan Pembaca</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src={review.userAvatar} alt={review.userName} />
                          <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{review.userName}</h4>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <div className="flex items-center mb-2 space-x-2">
                            {renderStars(review.rating)}
                            {getSentimentIcon(review.comment)}
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* PDF Reader Modal - Simple placeholder */}
      {isReading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Membaca: {book.title}</h3>
              <Button variant="outline" onClick={() => setIsReading(false)}>
                Tutup
              </Button>
            </div>
            <div className="bg-gray-100 h-96 flex items-center justify-center rounded-lg">
              <p className="text-gray-600">PDF Reader akan ditampilkan di sini</p>
            </div>
          </div>
        </div>
      )}

      <HelpChat />
    </div>
  );
};

export default BookDetail;
