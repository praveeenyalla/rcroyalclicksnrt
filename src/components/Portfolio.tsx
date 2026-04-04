import { useState, useEffect } from 'react';
import { ExternalLink, Heart, ArrowLeft, Loader } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { getImages, updateImage } from '../lib/localdb';

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [likedImages, setLikedImages] = useState<Set<string>>(new Set());
  const [portfolioItems, setPortfolioItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'wedding', name: 'Weddings' },
    { id: 'portrait', name: 'Portraits' },
    { id: 'maternity', name: 'Maternity' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'event', name: 'Events' },
    { id: 'album', name: 'Album' }
  ];

  const staticImages = [
    {
      id: 'static-1',
      category: 'maternity',
      title: 'Beautiful Maternity Session',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.00_8e78249c.jpg',
      description: 'Elegant maternity photography capturing precious moments'
    },
    {
      id: 'static-2',
      category: 'maternity',
      title: 'Expecting Mother Portrait',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.02_6b424282.jpg',
      description: 'Artistic maternity portraits with natural lighting'
    },
    {
      id: 'static-3',
      category: 'maternity',
      title: 'Maternity Lifestyle Shoot',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.02_ee433347.jpg',
      description: 'Lifestyle maternity photography session'
    },
    {
      id: 'static-4',
      category: 'maternity',
      title: 'Outdoor Maternity Session',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.03_46b32f91.jpg',
      description: 'Beautiful outdoor maternity photography'
    },
    {
      id: 'static-5',
      category: 'maternity',
      title: 'Studio Maternity Portrait',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.03_972d4ffa.jpg',
      description: 'Professional studio maternity portraits'
    },
    {
      id: 'static-6',
      category: 'maternity',
      title: 'Artistic Maternity Shot',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.03_24025710.jpg',
      description: 'Creative and artistic maternity photography'
    },
    {
      id: 'static-7',
      category: 'maternity',
      title: 'Elegant Maternity Session',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.04_9b694262.jpg',
      description: 'Elegant maternity photography with royal touch'
    },
    {
      id: 'static-8',
      category: 'maternity',
      title: 'Maternity Couple Session',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.04_cfa8924e.jpg',
      description: 'Beautiful couple maternity photography'
    },
    {
      id: 'static-9',
      category: 'maternity',
      title: 'Golden Hour Maternity',
      image: '/maternity/WhatsApp Image 2025-07-31 at 17.17.04_d1161760.jpg',
      description: 'Stunning golden hour maternity portraits'
    },
    {
      id: 'static-10',
      category: 'album',
      title: 'Professional Album Design',
      image: '/album/17.jpg',
      description: 'Elegant album page layout with royal styling'
    },
    {
      id: 'static-11',
      category: 'album',
      title: 'Creative Album Layout',
      image: '/album/18.jpg',
      description: 'Artistic album page with premium finishing'
    },
    {
      id: 'static-12',
      category: 'album',
      title: 'Premium Back Cover',
      image: '/album/back.jpg',
      description: 'Elegant back cover design with royal branding'
    },
    {
      id: 'static-13',
      category: 'album',
      title: 'Album Sample Pages',
      image: '/album/cover.jpg',
      description: 'Beautiful album cover with premium design elements'
    }
  ];

  useEffect(() => {
    loadPortfolioImages();
  }, []);

  const loadPortfolioImages = async () => {
    try {
      const { data, error } = await supabase
        .from('portfolio_images')
        .select('*')
        .order('created_at', { ascending: false });

      const dbImages = !error && data ? data.map((img: any) => ({
        id: img.id,
        category: img.category,
        title: img.title,
        image: img.image_url,
        description: img.description,
        likes_count: img.likes_count,
        featured_section: img.featured_section
      })) : [];

      const localImgs = await getImages();
      const localFormatted = localImgs.map((img: any) => ({
        id: img.id,
        category: img.category,
        title: img.title,
        image: img.image_url,
        description: img.description,
        likes_count: img.likes_count,
        featured_section: img.featured_section
      }));

      setPortfolioItems([...localFormatted, ...dbImages, ...staticImages]);
    } catch (error) {
      console.error('Error loading portfolio:', error);
      const localImgs = await getImages();
      const localFormatted = localImgs.map((img: any) => ({
        id: img.id,
        category: img.category,
        title: img.title,
        image: img.image_url,
        description: img.description,
        likes_count: img.likes_count,
        featured_section: img.featured_section
      }));
      setPortfolioItems([...localFormatted, ...staticImages]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async (imageId: string) => {
    const newLikedImages = new Set(likedImages);
    if (newLikedImages.has(imageId)) {
      newLikedImages.delete(imageId);
    } else {
      newLikedImages.add(imageId);
    }
    setLikedImages(newLikedImages);

    if (!imageId.startsWith('static-')) {
      try {
        const currentItem = portfolioItems.find((item: any) => item.id === imageId);
        const newLikesCount = newLikedImages.has(imageId)
          ? (currentItem?.likes_count || 0) + 1
          : Math.max((currentItem?.likes_count || 0) - 1, 0);

        if (imageId.startsWith('local-')) {
          await updateImage(imageId, { likes_count: newLikesCount });
        } else {
          await supabase
            .from('portfolio_images')
            .update({ likes_count: newLikesCount })
            .eq('id', imageId);
        }
      } catch (error) {
        console.error('Error updating likes:', error);
      }
    }
  };

  const openImageModal = (item: any) => {
    setSelectedImage(item);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const filteredItems = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter((item: any) => item.category === activeCategory);

  const getDisplayItems = () => {
    if (activeCategory === 'all' && !showAll) {
      const featuredItems = portfolioItems.filter((item: any) => item.featured_section === 'all_work');
      const categoriesWithItems = ['wedding', 'portrait', 'maternity', 'fashion', 'event', 'album'];
      const displayItems: any[] = [];

      categoriesWithItems.forEach(category => {
        const categoryItems = portfolioItems.filter((item: any) => item.category === category && item.featured_section !== 'all_work');
        displayItems.push(...categoryItems.slice(0, 3));
      });

      return [...featuredItems, ...displayItems];
    }

    if (!showAll && filteredItems.length > 8) {
      return filteredItems.slice(0, 8);
    }

    return filteredItems;
  };

  const displayItems = getDisplayItems();
  const hasMoreItems = activeCategory === 'all'
    ? portfolioItems.length > 18
    : filteredItems.length > 8;

  if (isLoading) {
    return (
      <section id="portfolio" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <Loader className="w-12 h-12 animate-spin text-amber-500 mx-auto mb-4" />
              <p className="text-gray-600">Loading portfolio...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-amber-500">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore a collection of my finest work, showcasing the royal elegance and artistic vision that defines Rc Royal Clicks.
          </p>

          {portfolioItems.filter((img: any) => img.featured_section === 'all_work').length > 0 && (
            <div className="mb-8 inline-block">
              <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-2">
                <span>✨ Featured Works</span>
              </span>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(category.id);
                  setShowAll(false);
                }}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-amber-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-amber-100 hover:text-amber-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 cursor-pointer"
              onClick={() => openImageModal(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm opacity-90 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(item.id);
                      }}
                      title={likedImages.has(item.id) ? 'Unlike image' : 'Like image'}
                      aria-label="Like button"
                      className={`flex items-center space-x-2 transition-colors ${
                        likedImages.has(item.id)
                          ? 'text-red-400 hover:text-red-300'
                          : 'text-amber-400 hover:text-amber-300'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${likedImages.has(item.id) ? 'fill-current' : ''}`} />
                      <span className="text-sm">
                        {likedImages.has(item.id) ? 'Liked' : 'Like'}
                      </span>
                    </button>
                    <button className="flex items-center space-x-2 text-white hover:text-amber-400">
                      <ExternalLink className="w-4 h-4" />
                      <span className="text-sm">View</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {hasMoreItems && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              {showAll ? 'Show Less' : `View Full Portfolio ${activeCategory === 'all' ? `(${portfolioItems.length - 18} more)` : `(${filteredItems.length - 8} more)`}`}
            </button>
          </div>
        )}

        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={closeImageModal}
                title="Close image"
                aria-label="Close image"
                className="absolute top-4 left-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors z-10"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-w-full max-h-full object-contain rounded-lg"
                loading="eager"
                decoding="async"
              />

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white rounded-b-lg">
                <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-lg opacity-90 mb-4">{selectedImage.description}</p>
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleLike(selectedImage.id)}
                    title={likedImages.has(selectedImage.id) ? 'Unlike image' : 'Like image'}
                    aria-label="Like button"
                    className={`flex items-center space-x-2 transition-colors ${
                      likedImages.has(selectedImage.id)
                        ? 'text-red-400 hover:text-red-300'
                        : 'text-amber-400 hover:text-amber-300'
                    }`}
                  >
                    <Heart className={`w-6 h-6 ${likedImages.has(selectedImage.id) ? 'fill-current' : ''}`} />
                    <span className="text-lg">
                      {likedImages.has(selectedImage.id) ? 'Liked' : 'Like'}
                    </span>
                  </button>
                  <span className="text-amber-400 capitalize">{selectedImage.category}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
