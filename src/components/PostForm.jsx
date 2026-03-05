import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Send, Image as ImageIcon, Calendar, Upload, CheckCircle, AlertTriangle } from 'lucide-react';

const PostForm = ({ initialType = 'notice' }) => {
    const { user } = useAuth();
    const { addNotice, addPhoto, CLASSES } = useData();

    const canPost = user?.role === 'admin' || user?.role === 'teacher';
    if (!canPost) return null;
    const [content, setContent] = useState('');
    const [title, setTitle] = useState('');
    const [type, setType] = useState(initialType); // 'notice' or 'gallery'
    const [selectedClass, setSelectedClass] = useState(user?.role === 'teacher' ? user.assignedClass : 'all');
    const [imageBase64, setImageBase64] = useState(null);
    const [fileName, setFileName] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setErrorMsg('');
        if (file) {
            if (file.size > 800000) { // Limit to ~800KB for localStorage sanity
                setErrorMsg("File is too large! Please upload an image smaller than 800KB.");
                return;
            }
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageBase64(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMsg('');
        setErrorMsg('');

        if (type === 'notice') {
            if (!title || !content) return;
            addNotice({
                title,
                content,
                type: 'notice',
                category: selectedClass
            });
            setSuccessMsg('Notice broadcasted successfully!');
        } else {
            // Use uploaded image file OR text-based URL/placeholder
            const file = fileInputRef.current?.files[0];

            if (!file && !content) {
                setErrorMsg("Please select an image or provide a caption.");
                return;
            }

            if (file) {
                // Multi-part Form Data for proper file upload
                const formData = new FormData();
                formData.append('image', file);
                formData.append('caption', content);
                formData.append('category', selectedClass);

                await addPhoto(formData);
            } else {
                // Fallback to URL logic if no file selected
                const isUrl = content.startsWith('http');
                const finalUrl = isUrl ? content : `https://placehold.co/600x600/2D1B69/FFF?text=${encodeURIComponent(content)}`;

                await addPhoto({
                    url: finalUrl,
                    caption: content,
                    category: selectedClass
                });
            }

            setSuccessMsg('Cosmic capture broadcasted to the galaxy!');
        }

        // Reset Form
        setContent('');
        setTitle('');
        setImageBase64(null);
        setFileName('');
        if (fileInputRef.current) fileInputRef.current.value = '';

        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    return (
        <div className="glass-panel p-6 mb-8 border-l-4 border-l-space-accent">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="bg-space-light p-2 rounded-full">🚀</span>
                Mission Control: New Update
            </h3>

            {successMsg && (
                <div className="bg-green-500/20 border border-green-500/50 text-green-200 p-3 rounded-lg mb-4 flex items-center gap-2 animate-bounce-short">
                    <CheckCircle size={18} />
                    {successMsg}
                </div>
            )}

            {errorMsg && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-4 flex items-center gap-2 animate-pulse">
                    <AlertTriangle size={18} />
                    {errorMsg}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="flex flex-wrap gap-4 mb-4">
                    {/* Post Type Toggles */}
                    <label className={`flex items-center gap-2 cursor-pointer px-4 py-2 rounded-full transition-colors ${type === 'notice' ? 'bg-space-accent text-white' : 'bg-space-dark/50 hover:bg-space-dark'}`}>
                        <input
                            type="radio"
                            name="type"
                            value="notice"
                            checked={type === 'notice'}
                            onChange={() => setType('notice')}
                            className="hidden"
                        />
                        <Calendar size={18} />
                        Notice
                    </label>
                    <label className={`flex items-center gap-2 cursor-pointer px-4 py-2 rounded-full transition-colors ${type === 'gallery' ? 'bg-space-accent text-white' : 'bg-space-dark/50 hover:bg-space-dark'}`}>
                        <input
                            type="radio"
                            name="type"
                            value="gallery"
                            checked={type === 'gallery'}
                            onChange={() => setType('gallery')}
                            className="hidden"
                        />
                        <ImageIcon size={18} />
                        Gallery Photo
                    </label>
                </div>

                {/* Class Selector */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1 text-gray-300">Target Squad</label>
                    <select
                        className={`w-full bg-space-dark/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-space-accent ${user?.role === 'teacher' ? 'opacity-70 cursor-not-allowed' : ''}`}
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        disabled={user?.role === 'teacher'}
                    >
                        {user?.role === 'admin' && <option value="all">All Cadets (General)</option>}
                        {CLASSES.map(cls => (
                            <option key={cls.id} value={cls.id}>{cls.name}</option>
                        ))}
                    </select>
                    {user?.role === 'teacher' && <p className="text-[10px] text-space-accent mt-1 uppercase font-bold">Restricted to your assigned sector</p>}
                </div>

                {/* Fields based on Type */}
                {type === 'notice' ? (
                    <div className="mb-4">
                        <input
                            type="text"
                            className="w-full bg-space-dark/50 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-space-accent text-white placeholder-gray-400"
                            placeholder="Mission Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>
                ) : (
                    <div className="mb-4">
                        <div className="flex items-center gap-4">
                            <label className="flex-1 cursor-pointer">
                                <div className="bg-space-dark/50 border border-dashed border-white/30 rounded-lg p-6 text-center hover:bg-space-dark hover:border-space-accent transition-all group">
                                    <Upload className="mx-auto mb-2 text-gray-400 group-hover:text-space-accent" size={24} />
                                    <span className="text-sm text-gray-300 group-hover:text-white">
                                        {fileName || "Click to upload image (Max 800KB)"}
                                    </span>
                                </div>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </label>
                        </div>
                    </div>
                )}

                <textarea
                    className="w-full bg-space-dark/50 border border-white/10 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-space-accent text-white placeholder-gray-400 mb-4 h-32 resize-none"
                    placeholder={type === 'notice' ? "What's the latest mission update?" : "Add a caption for this cosmic capture..."}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required={type === 'notice'} // Caption optional for gallery if image present?
                />

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-white text-space-dark hover:bg-gray-100 px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-transform hover:scale-105"
                    >
                        <Send size={18} />
                        Broadcast
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PostForm;
