
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Navigation } from '@/components/Navigation';
import { AdminBooks } from '@/components/AdminBooks';
import { AdminPosts } from '@/components/AdminPosts';
import { Book, FileText, Users, BarChart3 } from 'lucide-react';

const Admin = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation userRole="admin" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Kelola koleksi buku dan postingan</p>
        </div>

        <Tabs defaultValue="books" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="books" className="flex items-center gap-2">
              <Book className="h-4 w-4" />
              Kelola Buku
            </TabsTrigger>
            <TabsTrigger value="posts" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Postingan
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Pengguna
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Laporan
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="books" className="mt-6">
            <AdminBooks />
          </TabsContent>
          
          <TabsContent value="posts" className="mt-6">
            <AdminPosts />
          </TabsContent>
          
          <TabsContent value="users" className="mt-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Kelola Pengguna</h3>
              <p className="text-gray-500">Fitur kelola pengguna akan segera tersedia.</p>
            </div>
          </TabsContent>
          
          <TabsContent value="reports" className="mt-6">
            <div className="bg-white rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Laporan</h3>
              <p className="text-gray-500">Fitur laporan akan segera tersedia.</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;
