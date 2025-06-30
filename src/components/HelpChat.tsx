
import React, { useState } from 'react';
import { MessageCircle, X, Send, Home, Search, BookOpen, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';

interface ChatMessage {
  id: number;
  text: string;
  isUser: boolean;
  action?: () => void;
  actionText?: string;
}

export const HelpChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: 'Halo! Saya asisten AI Baca Kita. Ada yang bisa saya bantu?',
      isUser: false
    }
  ]);
  const [inputText, setInputText] = useState('');
  const navigate = useNavigate();

  const predefinedResponses = [
    {
      keywords: ['cara', 'membaca', 'buku'],
      response: 'Untuk membaca buku, klik "Jelajahi Koleksi" di beranda, pilih buku yang ingin dibaca, lalu klik "Baca Sekarang".',
      actionText: 'Lihat Koleksi',
      action: () => navigate('/books')
    },
    {
      keywords: ['cari', 'pencarian', 'filosofi'],
      response: 'Anda bisa mencari buku filosofi menggunakan fitur pencarian. Saya akan membantu Anda menemukan buku yang tepat!',
      actionText: 'Buka Pencarian',
      action: () => navigate('/search')
    },
    {
      keywords: ['buku', 'terbaru', 'rekomendasi'],
      response: 'Lihat rekomendasi terbaru dan koleksi lengkap kami di halaman beranda. Ada banyak buku menarik untuk Anda!',
      actionText: 'Ke Beranda',
      action: () => navigate('/')
    },
    {
      keywords: ['akun', 'profil', 'pengaturan'],
      response: 'Anda bisa mengelola akun dan melihat riwayat bacaan di halaman Akun Saya.',
      actionText: 'Buka Akun',
      action: () => navigate('/account')
    },
    {
      keywords: ['rating', 'ulasan', 'review'],
      response: 'Anda bisa memberikan rating dan ulasan setelah membaca buku. Buka detail buku untuk memberikan penilaian.',
      actionText: 'Lihat Detail Buku',
      action: () => navigate('/book/1')
    }
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      text: inputText,
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);

    // Find matching response
    const normalizedInput = inputText.toLowerCase();
    const matchedResponse = predefinedResponses.find(response =>
      response.keywords.some(keyword => normalizedInput.includes(keyword))
    );

    const botResponse: ChatMessage = {
      id: Date.now() + 1,
      text: matchedResponse?.response || 'Maaf, saya belum mengerti pertanyaan Anda. Coba tanyakan tentang cara membaca buku, pencarian, atau rekomendasi.',
      isUser: false,
      action: matchedResponse?.action,
      actionText: matchedResponse?.actionText
    };

    setTimeout(() => {
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90 z-50"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-2xl z-50 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-lg">Bantuan AI</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-4">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.isUser
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    {message.action && message.actionText && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 w-full"
                        onClick={message.action}
                      >
                        {message.actionText}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex space-x-2">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ketik pertanyaan Anda..."
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};
