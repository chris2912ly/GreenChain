import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { NFTTree } from '../../types';
import { Calendar, MapPin, Leaf, TrendingUp, Camera } from 'lucide-react';
import GlassCard from '../UI/GlassCard';
import GlassButton from '../UI/GlassButton';

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css';

interface TreeMapProps {
  trees: NFTTree[];
  selectedTree?: NFTTree | null;
  onTreeSelect: (tree: NFTTree) => void;
}

// Custom tree icon
const treeIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjMTBCOTgxIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIvPgo8L3N2Zz4K',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const TreeMap: React.FC<TreeMapProps> = ({ trees, selectedTree, onTreeSelect }) => {
  const [showCurrentPhoto, setShowCurrentPhoto] = useState<{ [key: string]: boolean }>({});

  const togglePhoto = (treeId: string) => {
    setShowCurrentPhoto(prev => ({
      ...prev,
      [treeId]: !prev[treeId]
    }));
  };

  // Calculate center point of all trees
  const centerLat = trees.reduce((sum, tree) => sum + tree.metadata.coordinates.lat, 0) / trees.length;
  const centerLng = trees.reduce((sum, tree) => sum + tree.metadata.coordinates.lng, 0) / trees.length;

  return (
    <div className="h-96 w-full rounded-2xl overflow-hidden glass-card">
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        className="rounded-2xl"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {trees.map((tree) => (
          <Marker
            key={tree.id}
            position={[tree.metadata.coordinates.lat, tree.metadata.coordinates.lng]}
            icon={treeIcon}
            eventHandlers={{
              click: () => onTreeSelect(tree),
            }}
          >
            <Popup className="custom-popup" minWidth={300}>
              <div className="p-2">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {tree.treeType} Tree #{tree.tokenId}
                  </h3>
                  <div className="flex items-center gap-1">
                    <Leaf className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-600 font-medium">
                      {tree.metadata.healthStatus}
                    </span>
                  </div>
                </div>

                <div className="mb-3">
                  <img
                    src={showCurrentPhoto[tree.id] ? tree.currentPhoto : tree.image}
                    alt={`${tree.treeType} tree`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-600">
                      {showCurrentPhoto[tree.id] ? 'Current Photo' : 'Original Photo'}
                    </span>
                    {tree.currentPhoto && (
                      <button
                        onClick={() => togglePhoto(tree.id)}
                        className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800"
                      >
                        <Camera className="h-3 w-3" />
                        {showCurrentPhoto[tree.id] ? 'Show Original' : 'Show Current'}
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{tree.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Planted {new Date(tree.plantedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    <span>{tree.metadata.carbonOffset} kg CO₂ offset</span>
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

                <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Species</div>
                  <div className="text-sm font-medium text-gray-800">{tree.metadata.species}</div>
                </div>

                <div className="mt-3 p-2 bg-green-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Sponsored by</div>
                  <div className="text-sm font-medium text-green-800">{tree.metadata.sponsor}</div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default TreeMap;
