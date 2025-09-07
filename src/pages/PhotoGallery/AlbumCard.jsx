import React from "react";

export const AlbumCard = ({ album, onClick }) => {
    return (
        <div
            className="group relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            onClick={onClick}
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={album.coverImage}
                    alt={album.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="text-xl font-semibold text-white">
                        {album.title}
                    </h3>
                    <p className="text-slate-200 text-sm mt-1">
                        {album.photos.length} photos
                    </p>
                </div>
            </div>
            <div className="p-4 bg-slate-50">
                <p className="text-slate-700">{album.description}</p>
                <div className="mt-3 flex justify-between items-center">
                    <span className="text-sm text-slate-500">{album.date}</span>
                    <span className="px-3 py-1 bg-orange-500 text-white rounded-full text-xs font-medium">
                        View Album
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AlbumCard;