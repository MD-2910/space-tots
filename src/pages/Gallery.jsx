import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import ClassFilter from '../components/ClassFilter';
import { X, Trash2, Download } from 'lucide-react';

import PostForm from '../components/PostForm';

const Gallery = () => {
    const { user } = useAuth();
    const { gallery, deletePhoto, fetchGallery } = useData();
    const [selectedImage, setSelectedImage] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchGallery();
    }, []);

    const filteredGallery = gallery.filter(img => filter === 'all' || img.category === 'all' || img.category === filter);
    const isAdmin = user?.role === 'admin';
    const canPost = isAdmin || user?.role === 'teacher';

    const handleDownload = async (img) => {
        try {
            const imageUrl = img.url.startsWith('http') ? img.url : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${img.url}`;
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = img.caption || 'space-adventure.jpg';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            alert('Mission failure: Could not download the image. Please check your data core.');
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-8">Galaxy Gallery</h1>

            {canPost && <PostForm initialType="gallery" />}

            <ClassFilter selected={filter} onChange={setFilter} />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredGallery.length === 0 ? (
                    <p className="col-span-full text-center text-gray-500">No images found in this sector.</p>
                ) : (
                    filteredGallery.map((img) => (
                        <div
                            key={img._id}
                            className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-space-accent/50 transition-all hover:-translate-y-2"
                            onClick={() => setSelectedImage(img)}
                        >
                            <div className="absolute inset-0 bg-space-light animate-pulse" /> {/* Placeholder while loading */}
                            <img
                                src={img.url.startsWith('http') ? img.url : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${img.url}`}
                                alt={img.caption}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 relative z-10"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-space-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-end p-4">
                                <p className="text-white font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform">{img.caption}</p>
                            </div>

                            {isAdmin && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deletePhoto(img._id);
                                    }}
                                    className="absolute top-2 right-2 z-30 bg-red-500/80 hover:bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                                    title="Delete Photo"
                                >
                                    <Trash2 size={16} />
                                </button>
                            )}

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDownload(img);
                                }}
                                className="absolute bottom-2 right-2 z-30 bg-space-accent/80 hover:bg-space-accent text-white p-2 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all flex items-center justify-center"
                                title="Download Image"
                            >
                                <Download size={16} />
                            </button>
                        </div>
                    ))
                )}
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedImage(null)}>
                    <button className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white transition-colors">
                        <X size={32} />
                    </button>
                    <div className="max-w-4xl w-full max-h-[90vh] relative" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={selectedImage.url.startsWith('http') ? selectedImage.url : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${selectedImage.url}`}
                            alt={selectedImage.caption}
                            className="w-full h-full object-contain rounded-lg shadow-2xl border border-white/10"
                        />
                        <div className="absolute top-4 left-4">
                             <button
                                onClick={() => handleDownload(selectedImage)}
                                className="bg-space-accent hover:opacity-90 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transition-all"
                            >
                                <Download size={20} />
                                <span className="font-bold uppercase text-xs tracking-wider">Download</span>
                            </button>
                        </div>
                        <div className="absolute bottom-4 left-0 right-0 text-center">
                            <span className="bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur-md">
                                {selectedImage.caption}
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
