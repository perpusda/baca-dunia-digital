
import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { User, Settings, BookOpen, Heart, MessageCircle, Download, Camera, Edit3, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const Account = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'Ahmad Suryadi',
    email: 'ahmad.suryadi@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    joinDate: '15 Januari 2024',
    membershipType: 'Premium'
  });

  const readingStats = {
    booksRead: 24,
    currentlyReading: 3,
    favorites: 12,
    reviews: 8
  };

  const recentActivity = [
    {
      id: 1,
      type: 'read',
      title: 'Selesai membaca "Laskar Pelangi"',
      date: '2 hari yang lalu',
      icon: BookOpen
    },
    {
      id: 2,
      type: 'review',
      title: 'Memberikan ulasan untuk "Bumi Manusia"',
      date: '1 minggu yang lalu',
      icon: MessageCircle
    },
    {
      id: 3,
      type: 'favorite',
      title: 'Menambahkan "Negeri 5 Menara" ke favorit',
      date: '2 minggu yang lalu',
      icon: Heart
    }
  ];

  const favoriteBooks = [
    {
      id: '1',
      title: 'Laskar Pelangi',
      author: 'Andrea Hirata',
      cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=120&h=160&fit=crop'
    },
    {
      id: '2',
      title: 'Bumi Manusia',
      author: 'Pramoedya Ananta Toer',
      cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=160&fit=crop'
    },
    {
      id: '3',
      title: 'Negeri 5 Menara',
      author: 'Ahmad Fuadi',
      cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=120&h=160&fit=crop'
    }
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
    // Here you would typically save to backend
    console.log('Profile saved:', userProfile);
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-8 custom-shadow animate-slide-up">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-primary/20">
                  <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
                  <AvatarFallback className="text-2xl">{userProfile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  variant="secondary"
                  className="absolute -bottom-2 -right-2 rounded-full w-10 h-10 p-0"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <h1 className="text-3xl font-bold">{userProfile.name}</h1>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {userProfile.membershipType}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-2">{userProfile.email}</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Bergabung sejak {userProfile.joinDate}
                </p>
                
                {/* Reading Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{readingStats.booksRead}</div>
                    <div className="text-sm text-muted-foreground">Buku Dibaca</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{readingStats.currentlyReading}</div>
                    <div className="text-sm text-muted-foreground">Sedang Dibaca</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{readingStats.favorites}</div>
                    <div className="text-sm text-muted-foreground">Favorit</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{readingStats.reviews}</div>
                    <div className="text-sm text-muted-foreground">Ulasan</div>
                  </div>
                </div>
                
                <Button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="btn-glow"
                >
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit Profil
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Edit Modal */}
        {isEditing && (
          <div className="modal-overlay flex items-center justify-center p-4">
            <div className="modal-content w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Edit Profil</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    value={userProfile.name}
                    onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={userProfile.email}
                    onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                  />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button onClick={handleSaveProfile} className="flex-1">
                    <Save className="h-4 w-4 mr-2" />
                    Simpan
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsEditing(false)}
                    className="flex-1"
                  >
                    Batal
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Tabs */}
        <Tabs defaultValue="activity" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="activity">Aktivitas</TabsTrigger>
            <TabsTrigger value="favorites">Favorit</TabsTrigger>
            <TabsTrigger value="settings">Pengaturan</TabsTrigger>
          </TabsList>

          <TabsContent value="activity" className="space-y-6">
            <Card className="custom-shadow animate-slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Aktivitas Terkini
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="p-2 rounded-full bg-primary/10">
                        <activity.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.title}</p>
                        <p className="text-sm text-muted-foreground">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="favorites" className="space-y-6">
            <Card className="custom-shadow animate-slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Buku Favorit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {favoriteBooks.map((book) => (
                    <div key={book.id} className="group cursor-pointer">
                      <div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-2">
                        <img
                          src={book.cover}
                          alt={book.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button size="sm" variant="secondary">
                            Baca
                          </Button>
                        </div>
                      </div>
                      <h4 className="font-medium text-sm mb-1 line-clamp-2">{book.title}</h4>
                      <p className="text-xs text-muted-foreground">{book.author}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card className="custom-shadow animate-slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Pengaturan Akun
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Notifikasi Email</h4>
                      <p className="text-sm text-muted-foreground">Terima email tentang buku baru dan update</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Aktif
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Mode Gelap</h4>
                      <p className="text-sm text-muted-foreground">Gunakan tema gelap untuk kenyamanan mata</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Auto
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Privasi Profil</h4>
                      <p className="text-sm text-muted-foreground">Kontrol siapa yang dapat melihat aktivitas Anda</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Publik
                    </Button>
                  </div>
                </div>
                
                <div className="pt-6 border-t">
                  <Button variant="destructive" className="w-full">
                    Hapus Akun
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Account;
