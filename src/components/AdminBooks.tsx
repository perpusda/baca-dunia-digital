
import React, { useState } from 'react';
import { useBooks } from '@/hooks/useBooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const AdminBooks = () => {
  const { books, loading, addBook, updateBook, deleteBook } = useBooks();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBook, setEditingBook] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    description: '',
    cover_url: '',
    pdf_url: '',
    published_year: '',
    isbn: '',
    pages: '',
    language: 'Indonesian',
    status: 'available'
  });

  const categories = [
    'Fiksi', 'Non-Fiksi', 'Sains', 'Teknologi', 'Sejarah', 
    'Biografi', 'Pendidikan', 'Agama', 'Seni', 'Lainnya'
  ];

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      category: '',
      description: '',
      cover_url: '',
      pdf_url: '',
      published_year: '',
      isbn: '',
      pages: '',
      language: 'Indonesian',
      status: 'available'
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const bookData = {
      title: formData.title,
      author: formData.author,
      category: formData.category,
      description: formData.description || undefined,
      cover_url: formData.cover_url || undefined,
      pdf_url: formData.pdf_url || undefined,
      published_year: formData.published_year ? parseInt(formData.published_year) : undefined,
      isbn: formData.isbn || undefined,
      pages: formData.pages ? parseInt(formData.pages) : undefined,
      language: formData.language,
      status: formData.status
    };

    if (editingBook) {
      const { error } = await updateBook(editingBook, bookData);
      if (error) {
        toast({
          title: "Error",
          description: "Gagal memperbarui buku",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Berhasil",
          description: "Buku berhasil diperbarui",
        });
        setEditingBook(null);
      }
    } else {
      const { error } = await addBook(bookData);
      if (error) {
        toast({
          title: "Error",
          description: "Gagal menambahkan buku",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Berhasil",
          description: "Buku berhasil ditambahkan",
        });
        setShowAddForm(false);
      }
    }
    
    resetForm();
  };

  const handleEdit = (book: any) => {
    setFormData({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description || '',
      cover_url: book.cover_url || '',
      pdf_url: book.pdf_url || '',
      published_year: book.published_year?.toString() || '',
      isbn: book.isbn || '',
      pages: book.pages?.toString() || '',
      language: book.language || 'Indonesian',
      status: book.status || 'available'
    });
    setEditingBook(book.id);
    setShowAddForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
      const { error } = await deleteBook(id);
      if (error) {
        toast({
          title: "Error",
          description: "Gagal menghapus buku",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Berhasil",
          description: "Buku berhasil dihapus",
        });
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Kelola Buku</h2>
        <Button 
          onClick={() => {
            setShowAddForm(true);
            setEditingBook(null);
            resetForm();
          }}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Tambah Buku
        </Button>
      </div>

      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingBook ? 'Edit Buku' : 'Tambah Buku Baru'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Judul Buku *
                  </label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Penulis *
                  </label>
                  <Input
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Kategori *
                  </label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Bahasa
                  </label>
                  <Select value={formData.language} onValueChange={(value) => setFormData({ ...formData, language: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Indonesian">Indonesia</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Other">Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Deskripsi
                </label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Tahun Terbit
                  </label>
                  <Input
                    type="number"
                    value={formData.published_year}
                    onChange={(e) => setFormData({ ...formData, published_year: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    ISBN
                  </label>
                  <Input
                    value={formData.isbn}
                    onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Jumlah Halaman
                  </label>
                  <Input
                    type="number"
                    value={formData.pages}
                    onChange={(e) => setFormData({ ...formData, pages: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    URL Cover
                  </label>
                  <Input
                    value={formData.cover_url}
                    onChange={(e) => setFormData({ ...formData, cover_url: e.target.value })}
                    placeholder="https://example.com/cover.jpg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    URL PDF
                  </label>
                  <Input
                    value={formData.pdf_url}
                    onChange={(e) => setFormData({ ...formData, pdf_url: e.target.value })}
                    placeholder="https://example.com/book.pdf"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Status
                </label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Tersedia</SelectItem>
                    <SelectItem value="unavailable">Tidak Tersedia</SelectItem>
                    <SelectItem value="archived">Diarsipkan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  {editingBook ? 'Perbarui' : 'Simpan'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingBook(null);
                    resetForm();
                  }}
                  className="flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Batal
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {books.map((book) => (
          <Card key={book.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{book.title}</h3>
                  <p className="text-gray-600">oleh {book.author}</p>
                  <div className="flex gap-4 mt-2 text-sm text-gray-500">
                    <span>Kategori: {book.category}</span>
                    <span>Bahasa: {book.language}</span>
                    {book.published_year && <span>Tahun: {book.published_year}</span>}
                  </div>
                  {book.description && (
                    <p className="text-gray-600 mt-2 text-sm">{book.description}</p>
                  )}
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(book)}
                    className="flex items-center gap-1"
                  >
                    <Edit className="h-3 w-3" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(book.id)}
                    className="flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    Hapus
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
