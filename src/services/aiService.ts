
// Simple AI service for book recommendations and insights
export interface UserPreference {
  genre: string;
  count: number;
}

export interface BookRecommendation {
  id: string;
  title: string;
  author: string;
  genre: string;
  reason: string;
}

export interface SentimentResult {
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
}

export interface BookInsight {
  title: string;
  insights: string[];
  summary: string;
}

// Mock user preferences (in real app, this would come from user activity)
const mockUserPreferences: UserPreference[] = [
  { genre: 'Filosofi', count: 5 },
  { genre: 'Sastra Indonesia', count: 3 },
  { genre: 'Sejarah', count: 2 },
];

// Search keyword mapping
const searchKeywordMap: Record<string, string[]> = {
  'memasak': ['kuliner', 'resep', 'chef', 'dapur'],
  'filosofi': ['filsafat', 'pemikiran', 'kebijaksanaan', 'hidup'],
  'sejarah': ['masa lalu', 'peradaban', 'kronologi', 'zaman'],
  'novel': ['cerita', 'narasi', 'fiksi', 'sastra'],
  'motivasi': ['inspirasi', 'semangat', 'pengembangan diri', 'sukses'],
  'bisnis': ['ekonomi', 'usaha', 'entrepreneur', 'keuangan'],
};

// Book insights data
const bookInsights: Record<string, BookInsight> = {
  '1': {
    title: 'Laskar Pelangi',
    insights: [
      'Pentingnya pendidikan dalam mengubah nasib',
      'Kekuatan persahabatan dalam menghadapi tantangan',
      'Optimisme di tengah keterbatasan ekonomi',
      'Nilai-nilai lokal Belitung yang kaya dan autentik'
    ],
    summary: 'Novel ini mengajarkan bahwa pendidikan adalah kunci perubahan, persahabatan adalah kekuatan, dan optimisme dapat mengalahkan segala keterbatasan.'
  },
  '2': {
    title: 'Bumi Manusia',
    insights: [
      'Kritik terhadap sistem kolonial dan rasisme',
      'Pentingnya identitas nasional dan kebangsaan',
      'Konflik antara tradisi dan modernitas',
      'Peran pendidikan dalam pembebasan mental'
    ],
    summary: 'Karya Pramoedya ini menggambarkan perjuangan identitas dan kemanusiaan di era kolonial, sambil menekankan pentingnya pendidikan sebagai alat pembebasan.'
  }
};

// Positive and negative words for sentiment analysis
const positiveWords = ['baik', 'bagus', 'suka', 'inspiratif', 'luar biasa', 'menakjubkan', 'fantastis', 'recommended', 'terbaik'];
const negativeWords = ['buruk', 'kurang', 'tidak', 'sulit', 'jelek', 'mengecewakan', 'membosankan', 'terburuk'];

export const aiService = {
  // Get book recommendations based on user preferences
  getRecommendations: (books: any[]): BookRecommendation[] => {
    const topGenre = mockUserPreferences[0]?.genre || 'Sastra Indonesia';
    
    return books
      .filter(book => book.category === topGenre)
      .slice(0, 3)
      .map(book => ({
        id: book.id,
        title: book.title,
        author: book.author,
        genre: book.category,
        reason: `Berdasarkan minat Anda pada ${topGenre}`
      }));
  },

  // Enhanced search with keyword mapping
  enhancedSearch: (query: string, books: any[]) => {
    const normalizedQuery = query.toLowerCase();
    let searchTerms = [normalizedQuery];

    // Add synonyms based on keyword mapping
    Object.entries(searchKeywordMap).forEach(([key, synonyms]) => {
      if (normalizedQuery.includes(key)) {
        searchTerms.push(...synonyms);
      }
    });

    return books.filter(book => {
      return searchTerms.some(term => 
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.category.toLowerCase().includes(term) ||
        book.description.toLowerCase().includes(term)
      );
    });
  },

  // Simple sentiment analysis
  analyzeSentiment: (text: string): SentimentResult => {
    const words = text.toLowerCase().split(/\s+/);
    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
      if (positiveWords.some(pos => word.includes(pos))) {
        positiveCount++;
      }
      if (negativeWords.some(neg => word.includes(neg))) {
        negativeCount++;
      }
    });

    if (positiveCount > negativeCount) {
      return { sentiment: 'positive', confidence: 0.8 };
    } else if (negativeCount > positiveCount) {
      return { sentiment: 'negative', confidence: 0.7 };
    } else {
      return { sentiment: 'neutral', confidence: 0.6 };
    }
  },

  // Get AI insights for a book
  getBookInsights: (bookId: string): BookInsight | null => {
    return bookInsights[bookId] || null;
  },

  // Get reading challenges
  getReadingChallenges: () => [
    {
      id: 1,
      title: 'Jalur Stoicisme',
      description: '3 Buku Pilihan untuk Memahami Filosofi Stoik',
      books: ['Filosofi Teras', 'Letters from a Stoic', 'Meditations'],
      duration: '2 bulan',
      difficulty: 'Menengah'
    },
    {
      id: 2,
      title: 'Tantangan Sastra Indonesia',
      description: '5 Novel Klasik Indonesia dalam Sebulan',
      books: ['Laskar Pelangi', 'Bumi Manusia', 'Negeri 5 Menara'],
      duration: '1 bulan',
      difficulty: 'Mudah'
    },
    {
      id: 3,
      title: 'Pengembangan Diri',
      description: 'Transformasi Mental dalam 4 Minggu',
      books: ['Atomic Habits', 'Mindset', 'The 7 Habits'],
      duration: '1 bulan',
      difficulty: 'Mudah'
    }
  ]
};
