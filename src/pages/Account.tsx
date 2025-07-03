
import React, { useState } from 'react';
import { User, Mail, Shield, LogOut, Edit, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Navigation } from '@/components/Navigation';
import { HelpChat } from '@/components/HelpChat';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

const Account = () => {
  const { user, userProfile, signOut, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(userProfile?.full_name || '');
  const [updateLoading, setUpdateLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSaveProfile = async () => {
    if (!user || !editedName.trim()) return;
    
    setUpdateLoading(true);
    setMessage('');
    
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ full_name: editedName.trim() })
        .eq('id', user.id);
      
      if (error) {
        console.error('Update profile error:', error);
        setMessage('Gagal memperbarui profil');
      } else {
        setMessage('Profil berhasil diperbarui!');
        setIsEditing(false);
        // Refresh the page to get updated profile
        window.location.reload();
      }
    } catch (error) {
      console.error('Update profile error:', error);
      setMessage('Terjadi kesalahan');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Memuat data akun...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state if no user or profile
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <p className="text-gray-600 mb-4">Tidak dapat memuat data akun</p>
            <Button onClick={() => window.location.href = '/auth'}>
              Masuk Kembali
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Akun Saya</h1>
            <p className="text-gray-600">Kelola informasi akun dan preferensi Anda</p>
          </div>

          {/* Profile Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Informasi Profil
                  </CardTitle>
                  <CardDescription>
                    Informasi dasar akun Anda
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {userProfile?.role === 'admin' && (
                    <Badge variant="default">
                      <Shield className="h-3 w-3 mr-1" />
                      Administrator
                    </Badge>
                  )}
                  {!isEditing ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setIsEditing(true);
                        setEditedName(userProfile?.full_name || '');
                      }}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setIsEditing(false);
                          setEditedName(userProfile?.full_name || '');
                          setMessage('');
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSaveProfile}
                        disabled={updateLoading}
                      >
                        <Save className="h-4 w-4 mr-1" />
                        {updateLoading ? 'Menyimpan...' : 'Simpan'}
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {message && (
                <Alert>
                  <AlertDescription>{message}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lengkap</Label>
                {isEditing ? (
                  <Input
                    id="name"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    placeholder="Masukkan nama lengkap"
                  />
                ) : (
                  <div className="p-3 bg-gray-50 rounded-md">
                    {userProfile?.full_name || 'Belum diatur'}
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-md">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span>{user.email}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Peran</Label>
                <div className="p-3 bg-gray-50 rounded-md">
                  <Badge variant={userProfile?.role === 'admin' ? 'default' : 'secondary'}>
                    {userProfile?.role === 'admin' ? 'Administrator' : 'Pengguna'}
                  </Badge>
                </div>
              </div>
              
              {userProfile?.created_at && (
                <div className="space-y-2">
                  <Label>Tanggal Bergabung</Label>
                  <div className="p-3 bg-gray-50 rounded-md">
                    {new Date(userProfile.created_at).toLocaleDateString('id-ID', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Aksi Akun</CardTitle>
              <CardDescription>
                Kelola sesi dan akses akun Anda
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="destructive"
                onClick={handleSignOut}
                className="w-full"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Keluar dari Akun
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <HelpChat />
    </div>
  );
};

export default Account;
