
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Book, Users, FileText, TrendingUp, Calendar, Star } from 'lucide-react';

const AdminReports = () => {
  // Fetch books statistics
  const { data: booksStats } = useQuery({
    queryKey: ['admin-books-stats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('books')
        .select('id, category, rating, created_at, status');
      
      if (error) throw error;
      
      const total = data.length;
      const byCategory = data.reduce((acc: Record<string, number>, book) => {
        acc[book.category] = (acc[book.category] || 0) + 1;
        return acc;
      }, {});
      
      const avgRating = data.reduce((sum, book) => sum + (book.rating || 0), 0) / total;
      const available = data.filter(book => book.status === 'available').length;
      
      return {
        total,
        byCategory,
        avgRating: avgRating.toFixed(1),
        available,
        unavailable: total - available
      };
    }
  });

  // Fetch users statistics
  const { data: usersStats } = useQuery({
    queryKey: ['admin-users-stats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, role, created_at');
      
      if (error) throw error;
      
      const total = data.length;
      const admins = data.filter(user => user.role === 'admin').length;
      const users = data.filter(user => user.role === 'user').length;
      
      // Get new users this month
      const thisMonth = new Date();
      thisMonth.setDate(1);
      const newThisMonth = data.filter(user => 
        new Date(user.created_at) >= thisMonth
      ).length;
      
      return {
        total,
        admins,
        users,
        newThisMonth
      };
    }
  });

  // Fetch posts statistics
  const { data: postsStats } = useQuery({
    queryKey: ['admin-posts-stats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('posts')
        .select('id, status, category, created_at');
      
      if (error) throw error;
      
      const total = data.length;
      const published = data.filter(post => post.status === 'published').length;
      const draft = data.filter(post => post.status === 'draft').length;
      
      const byCategory = data.reduce((acc: Record<string, number>, post) => {
        acc[post.category || 'uncategorized'] = (acc[post.category || 'uncategorized'] || 0) + 1;
        return acc;
      }, {});
      
      return {
        total,
        published,
        draft,
        byCategory
      };
    }
  });

  // Fetch reading history statistics
  const { data: readingStats } = useQuery({
    queryKey: ['admin-reading-stats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reading_history')
        .select('id, status, progress, created_at, completed_at');
      
      if (error) throw error;
      
      const total = data.length;
      const completed = data.filter(record => record.status === 'completed').length;
      const reading = data.filter(record => record.status === 'reading').length;
      
      // Calculate completion rate
      const completionRate = total > 0 ? ((completed / total) * 100).toFixed(1) : '0';
      
      return {
        total,
        completed,
        reading,
        completionRate
      };
    }
  });

  const StatCard = ({ 
    title, 
    value, 
    description, 
    icon: Icon, 
    trend 
  }: {
    title: string;
    value: string | number;
    description: string;
    icon: any;
    trend?: string;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {trend && (
          <div className="flex items-center pt-1">
            <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
            <span className="text-xs text-green-500">{trend}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Laporan & Statistik</h2>
        <p className="text-gray-600">Ringkasan aktivitas dan statistik perpustakaan digital</p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Buku"
          value={booksStats?.total || 0}
          description={`${booksStats?.available || 0} tersedia, ${booksStats?.unavailable || 0} tidak tersedia`}
          icon={Book}
        />
        <StatCard
          title="Total Pengguna"
          value={usersStats?.total || 0}
          description={`${usersStats?.newThisMonth || 0} pengguna baru bulan ini`}
          icon={Users}
          trend={usersStats?.newThisMonth ? `+${usersStats.newThisMonth}` : undefined}
        />
        <StatCard
          title="Total Postingan"
          value={postsStats?.total || 0}
          description={`${postsStats?.published || 0} dipublikasi, ${postsStats?.draft || 0} draft`}
          icon={FileText}
        />
        <StatCard
          title="Tingkat Penyelesaian"
          value={`${readingStats?.completionRate || 0}%`}
          description={`${readingStats?.completed || 0} dari ${readingStats?.total || 0} sesi baca`}
          icon={Star}
        />
      </div>

      {/* Detailed Reports */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Books by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Buku per Kategori</CardTitle>
            <CardDescription>Distribusi buku berdasarkan kategori</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {booksStats?.byCategory && Object.entries(booksStats.byCategory).map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">{category}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${((count as number) / (booksStats?.total || 1)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Posts by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Postingan per Kategori</CardTitle>
            <CardDescription>Distribusi postingan berdasarkan kategori</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {postsStats?.byCategory && Object.entries(postsStats.byCategory).map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm font-medium capitalize">{category}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${((count as number) / (postsStats?.total || 1)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* User Roles */}
        <Card>
          <CardHeader>
            <CardTitle>Pengguna per Peran</CardTitle>
            <CardDescription>Distribusi pengguna berdasarkan peran</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Admin</span>
                <span className="text-2xl font-bold text-blue-600">{usersStats?.admins || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Pengguna</span>
                <span className="text-2xl font-bold text-green-600">{usersStats?.users || 0}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reading Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Membaca</CardTitle>
            <CardDescription>Status aktivitas membaca pengguna</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Sedang Membaca</span>
                <span className="text-2xl font-bold text-orange-600">{readingStats?.reading || 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Selesai</span>
                <span className="text-2xl font-bold text-green-600">{readingStats?.completed || 0}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Ringkasan Rating Buku</CardTitle>
          <CardDescription>Rating rata-rata semua buku di perpustakaan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Star className="h-6 w-6 text-yellow-500 fill-current" />
            <span className="text-3xl font-bold">{booksStats?.avgRating || '0.0'}</span>
            <span className="text-gray-500">dari 5.0</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminReports;
