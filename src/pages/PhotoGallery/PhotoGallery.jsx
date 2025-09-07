import React, { useState } from "react";
import { AlbumCard } from "./AlbumCard";
import { PhotoViewer } from "./PhotoViewer";
import { albumsData } from "./AlbumsData";

export const PhotoGallery = () => {
    const [selectedAlbum, setSelectedAlbum] = useState(null);
    const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
    const [isViewerOpen, setIsViewerOpen] = useState(false);

    const handleAlbumClick = (albumId) => {
        setSelectedAlbum(albumId);
        setSelectedPhotoIndex(0);
        setIsViewerOpen(true);
    };

    const closeViewer = () => {
        setIsViewerOpen(false);
    };

    const nextPhoto = () => {
        if (selectedAlbum === null) return;

        const albumPhotos = albumsData[selectedAlbum].photos;
        setSelectedPhotoIndex((prev) =>
            prev === albumPhotos.length - 1 ? 0 : prev + 1
        );
    };

    const prevPhoto = () => {
        if (selectedAlbum === null) return;

        const albumPhotos = albumsData[selectedAlbum].photos;
        setSelectedPhotoIndex((prev) =>
            prev === 0 ? albumPhotos.length - 1 : prev - 1
        );
    };

    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-15 pt-25 bg-gradient-to-b from-slate-900 to-slate-800">
                {albumsData.map((album, index) => (
                    <AlbumCard
                        key={index}
                        album={album}
                        onClick={() => handleAlbumClick(index)}
                    />
                ))}
            </div>

            {isViewerOpen && selectedAlbum !== null && (
                <PhotoViewer
                    album={albumsData[selectedAlbum]}
                    currentPhotoIndex={selectedPhotoIndex}
                    onClose={closeViewer}
                    onNext={nextPhoto}
                    onPrev={prevPhoto}
                />
            )}
        </div>
    );
};

export default PhotoGallery;