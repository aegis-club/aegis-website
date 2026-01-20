import React, { useState } from 'react';

interface GalleryImage {
    id: string;
    src: string;
    alt: string;
    span?: 'small' | 'medium' | 'large'; // Controls the size
}

interface GalleryProps {
    images: GalleryImage[];
}

export const Gallery: React.FC<GalleryProps> = ({ images }) => {
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    const getSpanClass = (span?: 'small' | 'medium' | 'large') => {
        switch (span) {
            case 'large':
                return 'row-span-2';
            case 'medium':
                return 'row-span-1';
            case 'small':
            default:
                return 'row-span-1';
        }
    };

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                {images.map((image) => (
                    <div
                        key={image.id}
                        className={`group relative overflow-hidden border-2 border-[var(--text-color)] bg-[#111] cursor-pointer transition-all duration-300 hover:border-[var(--accent-green)] ${getSpanClass(image.span)}`}
                        onClick={() => setSelectedImage(image)}
                    >
                        {/* Corner decorations */}
                        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[var(--accent-green)] opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[var(--accent-green)] opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>

                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                        />

                        {/* Scan line effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--accent-green)] to-transparent opacity-0 group-hover:opacity-10 pointer-events-none"></div>
                    </div>
                ))}
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-8"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-5xl max-h-full">
                        {/* Close button */}
                        <button
                            className="absolute -top-12 right-0 text-[var(--text-color)] hover:text-[var(--accent-green)] text-2xl font-mono"
                            onClick={() => setSelectedImage(null)}
                        >
                            [X_CLOSE]
                        </button>

                        <div className="border-4 border-[var(--text-color)] p-2 bg-black">
                            <img
                                src={selectedImage.src}
                                alt={selectedImage.alt}
                                className="max-w-full max-h-[80vh] object-contain"
                            />
                        </div>

                        <p className="text-center text-[var(--accent-green)] font-mono mt-4">
                            {selectedImage.alt}
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};
