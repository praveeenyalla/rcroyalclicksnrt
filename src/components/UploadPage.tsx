import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, LogOut, Trash2, Eye, Lock, X, Loader, Camera, Star } from 'lucide-react';
import { supabase, PortfolioImage } from '../lib/supabase';
import { getImages, deleteImage as localDeleteImage, updateImage } from '../lib/localdb';
import { useLogoUrl, setLogoUrl, resetLogoUrl } from '../lib/logo';

const UploadPage = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'all_images' | 'portfolio' | 'logo'>('portfolio');
  const [selectedLogoFile, setSelectedLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const logoUrl = useLogoUrl();

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('wedding');
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [portfolioImages, setPortfolioImages] = useState<PortfolioImage[]>([]);
  const [imageTitle, setImageTitle] = useState('');
  const [imageDescription, setImageDescription] = useState('');

  const categories = [
    { id: 'all_work', name: 'All Work (Featured)', icon: '⭐' },
    { id: 'wedding', name: 'Weddings', icon: '💒' },
    { id: 'portrait', name: 'Portraits', icon: '👤' },
    { id: 'maternity', name: 'Maternity', icon: '🤰' },
    { id: 'fashion', name: 'Fashion', icon: '👗' },
    { id: 'event', name: 'Events', icon: '🎉' },
    { id: 'album', name: 'Album', icon: '📖' },
  ];

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadPortfolioImages();
    }
  }, [isAuthenticated]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();

    if (session?.user) {
      const { data: adminUser } = await supabase
        .from('admin_users')
        .select('*')
        .eq('id', session.user.id)
        .maybeSingle();

      setIsAuthenticated(!!adminUser);
    }

    setIsLoading(false);
  };

  const loadPortfolioImages = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolio_images')
        .select('*')
        .order('created_at', { ascending: false });

      const localImgs = await getImages();
      
      let allImgs = [...(localImgs as any[])];
      if (!error && data) {
         allImgs = [...allImgs, ...data];
      }
      setPortfolioImages(allImgs);
    } catch (error) {
      console.error('Error loading images:', error);
      const localImgs = await getImages();
      setPortfolioImages(localImgs as any[]);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        const { data: adminUser } = await supabase
          .from('admin_users')
          .select('*')
          .eq('id', data.user.id)
          .maybeSingle();

        if (!adminUser) {
          await supabase.auth.signOut();
          setLoginError('You do not have admin access.');
          setIsLoading(false);
          return;
        }

        setIsAuthenticated(true);
        setIsLoading(false);
        return;
      }
    } catch (error: any) {
      setLoginError(error.message || 'Login failed');
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_: any, i: number) => i !== index));
  };

  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedLogoFile(file);
      const url = URL.createObjectURL(file);
      setLogoPreviewUrl(url);
    }
  };

  const handleUploadLogo = async () => {
    if (!selectedLogoFile) return;
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setLogoUrl(base64);
        alert('Logo updated successfully!');
        setSelectedLogoFile(null);
        setLogoPreviewUrl(null);
      };
      reader.readAsDataURL(selectedLogoFile);
    } catch (error) {
      console.error('Failed to read logo:', error);
      alert('Failed to update logo. Please try again.');
    }
  };

  const handleResetLogo = () => {
    if (confirm('Are you sure you want to reset the logo to default?')) {
      resetLogoUrl();
      setSelectedLogoFile(null);
      setLogoPreviewUrl(null);
      alert('Logo reset to default.');
    }
  };

  // Compress image using canvas to stay within Supabase 10MB limit
  const compressImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_DIM = 2000;
          let { width, height } = img;

          // Resize if either dimension exceeds max
          if (width > MAX_DIM || height > MAX_DIM) {
            if (width > height) {
              height = Math.round((height * MAX_DIM) / width);
              width = MAX_DIM;
            } else {
              width = Math.round((width * MAX_DIM) / height);
              height = MAX_DIM;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d')!;
          ctx.drawImage(img, 0, 0, width, height);

          // Try progressively lower quality until under 9MB
          const tryCompress = (quality: number) => {
            canvas.toBlob((blob) => {
              if (!blob) { reject(new Error('Compression failed')); return; }
              if (blob.size > 9437184 && quality > 0.3) {
                tryCompress(quality - 0.1);
              } else {
                resolve(blob);
              }
            }, 'image/jpeg', quality);
          };

          tryCompress(0.85);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const uploadImage = async (index: number) => {
    const file = selectedFiles[index];
    if (!file) return;

    setUploadingIndex(index);

    try {
      // Auto-compress image before uploading
      let uploadBlob: Blob = file;
      if (file.size > 1048576) { // Compress if > 1MB
        uploadBlob = await compressImage(file);
      }

      const fileExt = 'jpg'; // compressed output is always JPEG
      const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
      const filePath = `${selectedCategory}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, uploadBlob, { contentType: 'image/jpeg' });

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      const title = imageTitle || file.name.replace(/\.[^/.]+$/, '');
      const description = imageDescription || `Professional ${selectedCategory} photography by Rc Royal Clicks`;
      const isFeatured = selectedCategory === 'all_work';

      let dbCategory = isFeatured ? 'wedding' : selectedCategory;
      if (selectedCategory === 'all_work') {
        dbCategory = 'wedding'; // Fallback to a valid category since 'all_work' violates the constraint
      }

      const newImage = {
        title,
        description,
        category: dbCategory,
        image_url: publicUrl,
        ai_confidence: 100,
        likes_count: 0,
        is_featured: isFeatured,
        sort_order: 0,
        featured_section: isFeatured ? 'all_work' : null,
      };

      const { error: dbError } = await supabase
        .from('portfolio_images')
        .insert([newImage]);

      if (dbError) throw dbError;

      setSelectedFiles(prev => prev.filter((_: any, i: number) => i !== index));
      setImageTitle('');
      setImageDescription('');
      await loadPortfolioImages();
    } catch (error: any) {
      console.error('Upload error:', error);
      alert(`Upload failed: ${error.message}`);
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleReplaceImage = async (e: React.ChangeEvent<HTMLInputElement>, image: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (image.id.toString().startsWith('local-')) {
       alert('Local images cannot be replaced this way, please delete and re-upload.');
       return;
    }

    try {
      setIsLoading(true);

      // Auto-compress replacement image before uploading
      let uploadBlob: Blob = file;
      if (file.size > 1048576) {
        uploadBlob = await compressImage(file);
      }

      const fileExt = 'jpg';
      const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
      const filePath = `replacements/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, uploadBlob, { contentType: 'image/jpeg' });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      const { error: updateError } = await supabase
        .from('portfolio_images')
        .update({ image_url: publicUrl })
        .eq('id', image.id);

      if (updateError) throw updateError;

      await loadPortfolioImages();
    } catch (error: any) {
      console.error('Replace error:', error);
      alert(`Replacement failed: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteImage = async (imageId: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    try {
      if (imageId.startsWith('local-')) {
        await localDeleteImage(imageId);
      } else {
        const { error } = await supabase
          .from('portfolio_images')
          .delete()
          .eq('id', imageId);

        if (error) throw error;
      }
      await loadPortfolioImages();
    } catch (error: any) {
      console.error('Delete error:', error);
      alert(`Delete failed: ${error.message}`);
    }
  };

  const toggleFeatureImage = async (imageId: string, currentFeatured: string | null) => {
    try {
      const newFeaturedSection = currentFeatured === 'all_work' ? null : 'all_work';

      if (imageId.startsWith('local-')) {
        await updateImage(imageId, { featured_section: newFeaturedSection });
      } else {
        const { error } = await supabase
          .from('portfolio_images')
          .update({ featured_section: newFeaturedSection })
          .eq('id', imageId);

        if (error) throw error;
      }
      await loadPortfolioImages();
    } catch (error: any) {
      console.error('Update error:', error);
      alert(`Update failed: ${error.message}`);
    }
  };

  const featuredImages = portfolioImages.filter(img => img.featured_section === 'all_work');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <Loader className="w-12 h-12 animate-spin text-amber-400" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-amber-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Login</h1>
            <p className="text-gray-600">Access portfolio upload system</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="admin@rcroyalclicks.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Enter your password"
                required
              />
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-amber-600 hover:text-amber-700 text-sm"
            >
              Back to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={logoUrl}
                alt="Rc Royal Clicks"
                className="h-12 w-12 rounded-full object-cover border-2 border-amber-400"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Portfolio Admin</h1>
                <p className="text-sm text-amber-600">Manage your portfolio</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 text-gray-600 hover:text-amber-600 transition-colors"
              >
                <Eye className="w-5 h-5" />
                <span>View Website</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('portfolio')}
            className={`pb-4 px-6 font-semibold transition-colors ${
              activeTab === 'portfolio'
                ? 'text-amber-600 border-b-2 border-amber-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Portfolio
          </button>
          <button
            onClick={() => setActiveTab('all_images')}
            className={`pb-4 px-6 font-semibold transition-colors ${
              activeTab === 'all_images'
                ? 'text-amber-600 border-b-2 border-amber-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5" />
              <span>All Images</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`pb-4 px-6 font-semibold transition-colors ${
              activeTab === 'upload'
                ? 'text-amber-600 border-b-2 border-amber-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Upload</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('logo')}
            className={`pb-4 px-6 font-semibold transition-colors ${
              activeTab === 'logo'
                ? 'text-amber-600 border-b-2 border-amber-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Camera className="w-5 h-5" />
              <span>Logo Update</span>
            </div>
          </button>
        </div>

        {activeTab === 'portfolio' && (
          <div className="space-y-8">
            {/* All Work Featured Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                <Star className="w-6 h-6 text-amber-500" />
                <span>All Work (Featured)</span>
              </h3>

              {featuredImages.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                  <Camera className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">
                    Drag images from sections below to feature them here
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {featuredImages.map((image) => (
                    <div key={image.id} className="group relative rounded-lg overflow-hidden shadow-md">
                      <img
                        src={image.image_url}
                        alt={image.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors flex items-center justify-center gap-2">
                        <button
                          onClick={() => toggleFeatureImage(image.id, image.featured_section)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity bg-amber-500 hover:bg-amber-600 text-white p-2 rounded-lg"
                          title="Remove from featured"
                        >
                          <Star className="w-5 h-5 fill-current" />
                        </button>
                        <button
                          onClick={() => deleteImage(image.id)}
                          title="Delete image"
                          className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="p-3 bg-gray-50">
                        <p className="text-sm font-medium text-gray-900 truncate">{image.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Category Sections */}
            {categories.map((category) => {
              const categoryImages = portfolioImages.filter((img: any) => 
                 category.id === 'all_work' ? img.featured_section === 'all_work' : img.category === category.id
              );
              // For all_work we already show featured above, so no need to duplicate unless we want it separate. 
              // Since the "Featured" section up top has the same images, we can skip rendering all_work here:
              if (category.id === 'all_work' || categoryImages.length === 0) return null;

              return (
                <div key={category.id} className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {category.icon} {category.name} ({categoryImages.length})
                  </h3>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {categoryImages.map((image) => (
                      <div
                        key={image.id}
                        draggable
                        className="group relative rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-grab active:cursor-grabbing"
                      >
                        <img
                          src={image.image_url}
                          alt={image.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors flex items-center justify-center gap-2">
                          <button
                            onClick={() => toggleFeatureImage(image.id, image.featured_section)}
                            className={`opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg ${
                              image.featured_section === 'all_work'
                                ? 'bg-amber-500 hover:bg-amber-600 text-white'
                                : 'bg-gray-700 hover:bg-gray-800 text-white'
                            }`}
                            title={image.featured_section === 'all_work' ? 'Remove from featured' : 'Add to featured'}
                          >
                            <Star className={`w-5 h-5 ${image.featured_section === 'all_work' ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => deleteImage(image.id)}
                            title="Delete image"
                            className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="p-3 bg-gray-50">
                          <p className="text-sm font-medium text-gray-900 truncate">{image.title}</p>
                          <p className="text-xs text-gray-500 truncate">{image.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload New Images</h2>
              <p className="text-gray-600">Select a category, upload images, and add titles/descriptions</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-4">
                Select Category
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedCategory === cat.id
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-gray-200 bg-white hover:border-amber-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{cat.icon}</div>
                    <p className="font-semibold text-gray-900">{cat.name}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-amber-400 transition-colors">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Click to select images
                </h3>
                <p className="text-gray-600">
                  or drag and drop your images here
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Supports: JPG, PNG, WebP — Auto-compressed before upload
                </p>
              </label>
            </div>

            {selectedFiles.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Images to Upload ({selectedFiles.length})
                </h3>

                {selectedFiles.map((file: any, index: number) => (
                  <div key={`${file.name}-${index}`} className="border border-gray-200 rounded-lg p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{file.name}</p>
                        <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      {uploadingIndex !== index && (
                        <button
                          onClick={() => handleRemoveFile(index)}
                          title="Remove file"
                          className="ml-4 text-red-500 hover:text-red-700"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Title
                        </label>
                        <input
                          type="text"
                          placeholder="e.g., Beautiful Bride Portrait"
                          value={imageTitle}
                          onChange={(e) => setImageTitle(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          placeholder="e.g., Professional photography capturing special moments"
                          value={imageDescription}
                          onChange={(e) => setImageDescription(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent h-20 resize-none"
                        />
                      </div>

                      <button
                        onClick={() => uploadImage(index)}
                        disabled={uploadingIndex === index}
                        className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
                      >
                        {uploadingIndex === index ? (
                          <>
                            <Loader className="w-5 h-5 animate-spin" />
                            <span>Uploading...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="w-5 h-5" />
                            <span>Upload This Image</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {activeTab === 'all_images' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-lg p-6 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">All Images</h2>
              <p className="text-gray-600">View, delete, or replace any image across all categories</p>
            </div>
            {portfolioImages.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">No images found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {portfolioImages.map((image) => (
                  <div key={`all-${image.id}`} className="group relative rounded-lg overflow-hidden shadow-md bg-gray-50 flex flex-col">
                    <img
                      src={image.image_url}
                      alt={image.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                      <button
                        onClick={() => deleteImage(image.id)}
                        className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg shadow-lg"
                        title="Delete image"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-3 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <p className="text-sm font-medium text-gray-900 truncate">{image.title}</p>
                        <p className="text-xs font-semibold text-amber-600 capitalize mt-1">
                          {image.category.replace('_', ' ')}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-gray-200">
                        <input
                          type="file"
                          accept="image/*"
                          id={`replace-${image.id}`}
                          className="hidden"
                          onChange={(e) => handleReplaceImage(e, image)}
                        />
                        <label
                          htmlFor={`replace-${image.id}`}
                          className="cursor-pointer block text-center w-full bg-gray-900 hover:bg-gray-800 text-white text-xs font-semibold py-2 rounded-lg transition-colors"
                        >
                          Replace Image
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'logo' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Update Website Logo</h2>
              <p className="text-gray-600">Change the logo displayed on all pages of the website</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center pt-4">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">Current Logo</h3>
                <div className="bg-gray-100 p-6 rounded-xl flex items-center justify-center border border-gray-200">
                  <img
                    src={logoUrl}
                    alt="Current Logo"
                    className="w-36 h-36 rounded-full object-cover border-4 border-amber-400 shadow-lg bg-white"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">New Logo Preview</h3>
                <div className="bg-gray-100 p-6 rounded-xl flex items-center justify-center border border-gray-200 min-h-[194px]">
                  {logoPreviewUrl ? (
                    <img
                      src={logoPreviewUrl}
                      alt="New Logo Preview"
                      className="w-36 h-36 rounded-full object-cover border-4 border-amber-500 shadow-lg bg-white"
                    />
                  ) : (
                    <div className="text-center text-gray-500 flex flex-col items-center">
                      <Camera className="w-12 h-12 text-gray-400 mb-2" />
                      <span>Select a file to preview</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8 space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleLogoSelect}
                    className="hidden"
                    id="logo-file-upload"
                  />
                  <label
                    htmlFor="logo-file-upload"
                    className="cursor-pointer inline-flex items-center space-x-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    <Upload className="w-5 h-5" />
                    <span>Select New Logo File</span>
                  </label>
                  {selectedLogoFile && (
                    <span className="ml-3 text-sm text-gray-600 font-medium truncate max-w-[200px] inline-block align-middle">
                      {selectedLogoFile.name}
                    </span>
                  )}
                </div>

                <div className="flex gap-4 w-full sm:w-auto">
                  <button
                    onClick={handleResetLogo}
                    className="w-full sm:w-auto border border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    Reset to Default
                  </button>
                  <button
                    onClick={handleUploadLogo}
                    disabled={!selectedLogoFile}
                    className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Update Logo</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPage;
