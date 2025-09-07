import React, { useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export const PhotoViewer = ({
    album,
    currentPhotoIndex,
    onClose,
    onNext,
    onPrev,
}) => {
    const currentPhoto = album.photos[currentPhotoIndex];

    const handleKeyDown = useCallback(
        (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") onNext();
            if (e.key === "ArrowLeft") onPrev();
        },
        [onClose, onNext, onPrev]
    );

    useEffect(() => {
        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "auto";
        };
    }, [handleKeyDown]);

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex flex-col items-center">
            <div className="w-full px-4 py-4 flex justify-between items-center">
                <div className="text-white">
                    <h2 className="text-xl font-semibold">{album.title}</h2>
                    <p className="text-sm text-slate-300">
                        Photo {currentPhotoIndex + 1} of {album.photos.length}
                    </p>
                </div>
                <button
                    className="p-2 text-white hover:text-orange-400 transition-colors rounded-full"
                    onClick={onClose}
                >
                    <X className="h-6 w-6" />
                </button>
            </div>

            <div className="flex-1 w-full flex items-center justify-center relative">
                <button
                    className="absolute left-4 p-3 bg-slate-800 bg-opacity-50 text-white rounded-full hover:bg-orange-500 transition-colors"
                    onClick={onPrev}
                >
                    <ChevronLeft className="h-6 w-6" />
                </button>

                <div className="max-w-screen-lg max-h-[calc(100vh-200px)] overflow-hidden">
                    <img
                        src={currentPhoto.url}
                        alt={currentPhoto.caption || album.title}
                        className="max-w-full max-h-[calc(100vh-200px)] object-contain"
                    />
                </div>

                <button
                    className="absolute right-4 p-3 bg-slate-800 bg-opacity-50 text-white rounded-full hover:bg-orange-500 transition-colors"
                    onClick={onNext}
                >
                    <ChevronRight className="h-6 w-6" />
                </button>
            </div>

            <div className="w-full max-w-screen-lg p-4 bg-slate-800 bg-opacity-80">
                <p className="text-white text-center">
                    {currentPhoto.caption || "NSS LNMIIT Event"}
                </p>
                <p className="text-slate-300 text-sm text-center mt-1">
                    {currentPhoto.date || album.date}
                </p>
            </div>
        </div>
    );
};

export default PhotoViewer;