
import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BookOpen, User, Settings, Star, Clock, Heart, Edit, Mail, Phone, MapPin } from 'lucide-react';

const Account = () => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'Ahmad Rizki',
    email: 'ahmad.rizki@email.com',
    phone: '+62 812 3456 7890',
    location: 'Blora, Jawa Tengah',
    bio: 'Seorang pembaca yang gemar membaca buku fiksi dan non-fiksi. Bergabung dengan Baca Kita untuk berbagi pengalaman membaca.',
    joinDate: 'Januari 2024',
    avatar: ''
  });

  const readingStats = {
    totalBooks: 47,
    currentlyReading: 3,
    completedThisMonth: 8,
    favoriteGenre: 'Fiksi Ilmiah',
    totalHours: 156,
    averageRating: 4.2
  };

  const recentActivity = [
    {
      type: 'finished',
      book: 'Dune',
      author: 'Frank Herbert',
      date: '2 hari lalu',
      rating: 5
    },
    {
      type: 'started',
      book: 'The Martian',
      author: 'Andy Weir',
      date: '5 hari lalu',
      rating: null
    },
    {
      type: 'reviewed',
      book: 'Foundation',
      author: 'Isaac Asimov',
      date: '1 minggu lalu',
      rating: 4
    }
  ];

  const currentlyReading = [
    {
      title: 'Project Hail Mary',
      author: 'Andy Weir',
      progress: 65,
      cover: '/placeholder.svg'
    },
    {
      title: 'Klara and the Sun',
      author: 'Kazuo Ishiguro',
      progress: 23,
      cover: '/placeholder.svg'
    },
    {
      title: 'The Seven Husbands of Evelyn Hugo',
      author: 'Taylor Jenkins Reid',
      progress: 89,
      cover: '/placeholder.svg'
    }
  ];

  const handleSaveProfile = () => {
    setIsEditOpen(false);
    // Here you would typically save to backend
    console.log('Profile saved:', userProfile);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Akun Saya</h1>
          <p className="text-muted-foreground">Kelola profil dan aktivitas membaca Anda di Baca Kita</p>
        </div>

        {/* Profile Overview */}
        <Card className="mb-8 book-card">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
                <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
                  {userProfile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{userProfile.name}</h2>
                    <p className="text-muted-foreground mb-2">Bergabung sejak {userProfile.joinDate}</p>
                    <Badge variant="secondary" className="mb-2">
                      <Star className="h-3 w-3 mr-1" />
                      Pembaca Aktif
                    </Badge>
                  </div>
                  
                  <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="hover-lift">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Profil
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Edit Profil</DialogTitle>
                        <DialogDescription>
                          Perbarui informasi profil Anda di sini.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="name">Nama Lengkap</Label>
                          <Input
                            id="name"
                            value={userProfile.name}
                            onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            value={userProfile.email}
                            onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="phone">Nomor Telepon</Label>
                          <Input
                            id="phone"
                            value={userProfile.phone}
                            onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="location">Lokasi</Label>
                          <Input
                            id="location"
                            value={userProfile.location}
                            onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            value={userProfile.bio}
                            onChange={(e) => setUserProfile({...userProfile, bio: e.target.value})}
                            rows={3}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setIsEditOpen(false)}>
                          Batal
                        </Button>
                        <Button onClick={handleSaveProfile}>
                          Simpan Perubahan
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{userProfile.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{userProfile.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{userProfile.location}</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mt-3">{userProfile.bio}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reading Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card className="book-card">
            <CardContent className="p-4 text-center">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{readingStats.totalBooks}</div>
              <div className="text-sm text-muted-foreground">Total Buku</div>
            </CardContent>
          </Card>
          
          <Card className="book-card">
            <CardContent className="p-4 text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{readingStats.currentlyReading}</div>
              <div className="text-sm text-muted-foreground">Sedang Dibaca</div>
            </CardContent>
          </Card>
          
          <Card className="book-card">
            <CardContent className="p-4 text-center">
              <Star className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{readingStats.completedThisMonth}</div>
              <div className="text-sm text-muted-foreground">Selesai Bulan Ini</div>
            </CardContent>
          </Card>
          
          <Card className="book-card">
            <CardContent className="p-4 text-center">
              <Heart className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{readingStats.averageRating}</div>
              <div className="text-sm text-muted-foreground">Rating Rata-rata</div>
            </CardContent>
          </Card>
          
          <Card className="book-card">
            <CardContent className="p-4 text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{readingStats.totalHours}</div>
              <div className="text-sm text-muted-foreground">Jam Membaca</div>
            </CardContent>
          </Card>
          
          <Card className="book-card">
            <CardContent className="p-4 text-center">
              <User className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-lg font-bold text-primary">{readingStats.favoriteGenre}</div>
              <div className="text-sm text-muted-foreground">Genre Favorit</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Content */}
        <Tabs defaultValue="currently-reading" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="currently-reading">Sedang Dibaca</TabsTrigger>
            <TabsTrigger value="activity">Aktivitas Terbaru</TabsTrigger>
            <TabsTrigger value="settings">Pengaturan</TabsTrigger>
          </TabsList>
          
          <TabsContent value="currently-reading" className="space-y-4">
            <div className="grid gap-4">
              {currentlyReading.map((book, index) => (
                <Card key={index} className="book-card">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-20 bg-muted rounded-lg flex items-center justify-center">
                        <BookOpen className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{book.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${book.progress}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground">{book.progress}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="activity" className="space-y-4">
            <div className="grid gap-4">
              {recentActivity.map((activity, index) => (
                <Card key={index} className="book-card">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        {activity.type === 'finished' && <BookOpen className="h-5 w-5 text-primary" />}
                        {activity.type === 'started' && <Clock className="h-5 w-5 text-primary" />}
                        {activity.type === 'reviewed' && <Star className="h-5 w-5 text-primary" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{activity.book}</span>
                          <span className="text-sm text-muted-foreground">oleh {activity.author}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>
                            {activity.type === 'finished' && 'Selesai dibaca'}
                            {activity.type === 'started' && 'Mulai membaca'}
                            {activity.type === 'reviewed' && 'Memberikan ulasan'}
                          </span>
                          <span>•</span>
                          <span>{activity.date}</span>
                          {activity.rating && (
                            <>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                <span>{activity.rating}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="settings" className="space-y-6">
            <Card className="book-card">
              <CardHeader>
                <CardTitle>Preferensi Notifikasi</CardTitle>
                <CardDescription>
                  Atur notifikasi yang ingin Anda terima
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Notifikasi Email</div>
                    <div className="text-sm text-muted-foreground">Terima notifikasi melalui email</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Aktif
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Rekomendasi Buku</div>
                    <div className="text-sm text-muted-foreground">Dapatkan rekomendasi buku baru</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Aktif
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Pengingat Membaca</div>
                    <div className="text-sm text-muted-foreground">Pengingat untuk melanjutkan membaca</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Nonaktif
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card className="book-card">
              <CardHeader>
                <CardTitle>Privasi Akun</CardTitle>
                <CardDescription>
                  Kelola pengaturan privasi akun Anda
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Profil Publik</div>
                    <div className="text-sm text-muted-foreground">Tampilkan aktivitas membaca Anda</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Aktif
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Berbagi Aktivitas</div>
                    <div className="text-sm text-muted-foreground">Izinkan orang lain melihat aktivitas Anda</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Aktif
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
