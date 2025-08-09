// src/components/TreeGallery.tsx
import React, { useState } from 'react';
import { NFTTree } from '../../types';
import { Calendar, MapPin, Leaf, Camera, X } from 'lucide-react';
import GlassCard from '../UI/GlassCard';
import GlassButton from '../UI/GlassButton';

interface TreeGalleryProps {
  trees: NFTTree[];
  selectedTree?: NFTTree | null;
  onTreeSelect: (tree: NFTTree) => void;
}

const TreeGallery: React.FC<TreeGalleryProps> = ({ trees, selectedTree, onTreeSelect }) => {
  const [photoModal, setPhotoModal] = useState<{ tree: NFTTree; photo: string } | null>(null);
  const [commentBoxOpenFor, setCommentBoxOpenFor] = useState<string | null>(null);
  const [comments, setComments] = useState<Record<string, string>>({});

  const openPhotoModal = (tree: NFTTree, photo: string) => {
    setPhotoModal({ tree, photo });
  };

  const closePhotoModal = () => {
    setPhotoModal(null);
  };

  const handleCommentSubmit = (treeId: string) => {
    const comment = comments[treeId];
    if (!comment || comment.trim() === '') {
      alert('Please enter a comment before submitting.');
      return;
    }
    alert(`Comment submitted for Tree ID ${treeId}:\n\n${comment}`);
    // Clear comment and close textarea after submit
    setComments(prev => ({ ...prev, [treeId]: '' }));
    setCommentBoxOpenFor(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trees.map(tree => (
          <GlassCard
            key={tree.id}
            hover
            className={`cursor-pointer transition-all duration-300 ${
              selectedTree?.id === tree.id ? 'ring-2 ring-white/50 scale-105' : ''
            }`}
            onClick={() => onTreeSelect(tree)}
          >
            <div className="space-y-4">
              {/* Tree Photos */}
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <img
                    src={tree.image}
                    alt={`${tree.treeType} original`}
                    className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={e => {
                      e.stopPropagation();
                      openPhotoModal(tree, tree.image);
                    }}
                  />
                  <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-2 py-1 rounded">
                    Original
                  </div>
                </div>
                {tree.currentPhoto && (
                  <div className="relative">
                    <img
                      src={tree.currentPhoto}
                      alt={`${tree.treeType} current`}
                      className="w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={e => {
                        e.stopPropagation();
                        openPhotoModal(tree, tree.currentPhoto!);
                      }}
                    />
                    <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-2 py-1 rounded">
                      Current
                    </div>
                    <div className="absolute top-1 right-1 bg-green-500 text-white p-1 rounded-full">
                      <Camera className="h-3 w-3" />
                    </div>
                  </div>
                )}
              </div>

              {/* Tree Info */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-white">
                    {tree.treeType} #{tree.tokenId}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Leaf className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-green-400 font-medium">
                      {tree.metadata.healthStatus}
                    </span>
                  </div>
                </div>

                <p className="text-white/70 text-sm mb-3">{tree.metadata.species}</p>

                <div className="space-y-2 text-sm text-white/60">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{tree.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Planted {new Date(tree.plantedDate).toLocaleDateString()}</span>
                  </div>
                  {tree.metadata.height && (
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4" />
                      <span>Height: {tree.metadata.height}</span>
                    </div>
                  )}
                  {tree.metadata.age && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>Age: {tree.metadata.age}</span>
                    </div>
                  )}
                </div>

                <div className="mt-3 p-2 glass rounded-lg">
                  <div className="text-xs text-white/50 mb-1">CO₂ Offset</div>
                  <div className="text-sm font-medium text-green-400">
                    {tree.metadata.carbonOffset} kg
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-4 mt-3" onClick={e => e.stopPropagation()}>
                  <GlassButton onClick={() => alert(`Share tree ${tree.treeType} #${tree.tokenId}`)}>
                    Share
                  </GlassButton>
                  <GlassButton
                    onClick={() =>
                      commentBoxOpenFor === tree.id ? setCommentBoxOpenFor(null) : setCommentBoxOpenFor(tree.id)
                    }
                  >
                    Comment
                  </GlassButton>
                </div>

                {/* Comment Box */}
                {commentBoxOpenFor === tree.id && (
                  <div className="mt-4 space-y-2">
                    <textarea
                      rows={3}
                      placeholder="Add your comment..."
                      className="w-full rounded-md p-2 text-black"
                      value={comments[tree.id] || ''}
                      onChange={e => setComments(prev => ({ ...prev, [tree.id]: e.target.value }))}
                    />
                    <GlassButton onClick={() => handleCommentSubmit(tree.id)}>Submit Comment</GlassButton>
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Photo Modal */}
      {photoModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <button
              onClick={closePhotoModal}
              className="absolute top-4 right-4 z-10 glass-button p-2 rounded-full text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <GlassCard className="p-6">
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {photoModal.tree.treeType} Tree #{photoModal.tree.tokenId}
                </h3>
                <p className="text-white/70">{photoModal.tree.location}</p>
              </div>

              <img
                src={photoModal.photo}
                alt={`${photoModal.tree.treeType} tree`}
                className="w-full max-h-96 object-contain rounded-xl mb-4"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-white/60">Species:</span>
                    <span className="text-white">{photoModal.tree.metadata.species}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Planted:</span>
                    <span className="text-white">
                      {new Date(photoModal.tree.plantedDate).toLocaleDateString()}
                    </span>
                  </div>
                  {photoModal.tree.metadata.height && (
                    <div className="flex justify-between">
                      <span className="text-white/60">Height:</span>
                      <span className="text-white">{photoModal.tree.metadata.height}</span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-white/60">CO₂ Offset:</span>
                    <span className="text-green-400">{photoModal.tree.metadata.carbonOffset} kg</span>
                  </div>
                  {photoModal.tree.metadata.age && (
                    <div className="flex justify-between">
                      <span className="text-white/60">Age:</span>
                      <span className="text-white">{photoModal.tree.metadata.age}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-white/60">Health:</span>
                    <span className="text-green-400">{photoModal.tree.metadata.healthStatus}</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </>
  );
};

export default TreeGallery;
