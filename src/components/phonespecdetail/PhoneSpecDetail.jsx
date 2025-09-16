"use client"
import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Calendar, 
  Cpu, 
  HardDrive, 
  Monitor, 
  Camera, 
  DollarSign,
  Zap,
  Info,
  Star,
  Share,
  Heart,
  ArrowLeft,
  Battery,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const PhoneSpecDetail = ({ phoneSpecifications }) => {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('phoneModel');
  const [currentImage, setCurrentImage] = useState('');
  const [availableColors, setAvailableColors] = useState([]);
  const [isLiked, setIsLiked] = useState(false);
  const [allImages, setAllImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Extract colors from phoneModel colors + specImages
  useEffect(() => {
    if (phoneSpecifications?.phoneModel?.colors && phoneSpecifications?.phoneModel?.specImages) {
      const colorString = phoneSpecifications.phoneModel.colors; 
      const colorPairs = colorString.split("-");

      const specImages = Object.values(phoneSpecifications.phoneModel.specImages)
        .filter(img => img?.node?.sourceUrl);

      const colors = [];
      const imageSet = [];

      colorPairs.forEach((pair, index) => {
        const [name, hex] = pair.split(":");
        const imageNode = specImages[index];
        
        if (name && hex && imageNode) {
          const colorData = {
            name: name.toLowerCase(),
            displayName: name.charAt(0).toUpperCase() + name.slice(1),
            hexValue: hex.startsWith("#") ? hex : `#${hex}`,
            imageUrl: imageNode.node.sourceUrl,
            altText: imageNode.node.altText || `${name} variant`
          };
          
          colors.push(colorData);
          imageSet.push({
            id: `color-${name.toLowerCase()}`,
            url: imageNode.node.sourceUrl,
            alt: imageNode.node.altText || `${name} variant`,
            type: 'color',
            specKey: 'phoneModel',
            colorName: name.toLowerCase()
          });
        }
      });

      setAvailableColors(colors);

      if (colors.length > 0 && !selectedColor) {
        setSelectedColor(colors[0].name);
        setCurrentImage(colors[0].imageUrl);
        setCurrentImageIndex(0);
      }

      // Collect all images from all specs
      const allSpecImages = [];
      
      Object.entries(phoneSpecifications || {}).forEach(([specKey, specData]) => {
        if (specKey === 'phoneModel') {
          // Already handled above
          return;
        }

        if (specData?.specImages) {
          Object.values(specData.specImages)
            .filter(img => img?.node?.sourceUrl)
            .forEach((img, index) => {
              allSpecImages.push({
                id: `${specKey}-${index}`,
                url: img.node.sourceUrl,
                alt: img.node.altText || `${specKey} view ${index + 1}`,
                type: 'spec',
                specKey: specKey
              });
            });
        } else if (specData?.image?.node?.sourceUrl) {
          allSpecImages.push({
            id: `${specKey}-single`,
            url: specData.image.node.sourceUrl,
            alt: specData.image.node.altText || `${specKey} view`,
            type: 'spec',
            specKey: specKey
          });
        }
      });

      const combinedImages = [...imageSet, ...allSpecImages];
      setAllImages(combinedImages);
    }
  }, [phoneSpecifications]);

  const getSpecIcon = (key) => {
    const iconMap = {
      phoneModel: Smartphone,
      releaseDate: Calendar,
      os: Zap,
      processor: Cpu,
      ram: HardDrive,
      storage: HardDrive,
      displaySize: Monitor,
      camera: Camera,
      price: DollarSign,
      battery: Battery
    };
    return iconMap[key] || Info;
  };

  const getSpecLabel = (key) => {
    const labelMap = {
      phoneModel: "Phone Model",
      releaseDate: "Release Date",
      os: "Operating System",
      processor: "Processor",
      ram: "RAM Memory",
      storage: "Storage Capacity",
      displaySize: "Display Size",
      camera: "Camera System",
      price: "Starting Price",
      battery: "Battery"
    };
    return labelMap[key] || key;
  };

  const getSpecValue = (key, value) => {
    if (key === 'price') {
      return value || 'Not specified';
    }
    if (value && typeof value === 'object' && value.specName) {
      return value.specName;
    }
    return value || 'Not specified';
  };

  const getSpecDescription = (key, value) => {
    if (key === 'processor' && value?.specDesc) {
      return value.specDesc;
    }
    if (value && typeof value === 'object' && value.specDescription) {
      return value.specDescription;
    }
    return '';
  };

  // Get valid specifications
  const validSpecs = Object.entries(phoneSpecifications || {})
    .filter(([key, value]) => {
      if (value === null || value === undefined) return false;
      if (key === 'price') return typeof value === 'string' && value.trim() !== '';
      if (typeof value === 'object') {
        return value.specName && typeof value.specName === 'string' && value.specName.trim() !== '';
      }
      return typeof value === 'string' && value.trim() !== '';
    });

  const currentSpecData = phoneSpecifications?.[selectedSpec];

  // Find the current active image based on selected spec and color
  const getActiveImageIndex = () => {
    if (selectedSpec === 'phoneModel' && selectedColor) {
      const colorImage = allImages.find(img => 
        img.type === 'color' && img.colorName === selectedColor
      );
      return colorImage ? allImages.indexOf(colorImage) : 0;
    } else {
      const specImage = allImages.find(img => 
        img.type === 'spec' && img.specKey === selectedSpec
      );
      return specImage ? allImages.indexOf(specImage) : 0;
    }
  };

  useEffect(() => {
    const newIndex = getActiveImageIndex();
    setCurrentImageIndex(newIndex);
  }, [selectedSpec, selectedColor, allImages]);

  const handleColorChange = (colorName) => {
    setSelectedColor(colorName);
    const colorData = availableColors.find(c => c.name === colorName);
    if (colorData) {
      setCurrentImage(colorData.imageUrl);
    }
  };

  const handleSpecChange = (specKey) => {
    setSelectedSpec(specKey);
  };

  // Get additional images for current spec
  const getAdditionalImages = () => {
    if (selectedSpec === 'phoneModel') {
      return allImages.filter(img => img.type === 'color');
    }
    return allImages.filter(img => img.specKey === selectedSpec);
  };

  if (!phoneSpecifications) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Smartphone className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">No Phone Data</h2>
          <p className="text-gray-500">Phone specifications not available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              {phoneSpecifications.phoneModel?.specName || 'Premium Smartphone'}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {phoneSpecifications.phoneModel?.specDescription || 'Experience the future of mobile technology'}
            </p>
            {phoneSpecifications.price && (
              <div className="text-3xl font-bold text-blue-600">
                Starting at {phoneSpecifications.price}
              </div>
            )}
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Specifications */}
            <div className="space-y-8">
              {/* Specifications List */}
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Specifications</h3>
                <div className="space-y-3">
                  {/* Sort specs to put phoneModel first */}
                  {validSpecs
                    .sort(([keyA], [keyB]) => {
                      if (keyA === 'phoneModel') return -1;
                      if (keyB === 'phoneModel') return 1;
                      return 0;
                    })
                    .map(([key, value]) => {
                    const Icon = getSpecIcon(key);
                    const isSelected = selectedSpec === key;
                    
                    return (
                      <div key={key}>
                        <button
                          onClick={() => handleSpecChange(key)}
                          className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group
                            ${isSelected ? 'bg-blue-50 border-2 border-blue-200' : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'}`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600 group-hover:bg-gray-300'} transition-all duration-200`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="text-left">
                              <div className={`font-medium ${isSelected ? 'text-blue-900' : 'text-gray-900'}`}>
                                {getSpecLabel(key)}
                              </div>
                              <div className={`text-sm ${isSelected ? 'text-blue-700' : 'text-gray-500'}`}>
                                {getSpecValue(key, value)}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`w-5 h-5 transition-transform duration-200 ${isSelected ? 'text-blue-500 rotate-90' : 'text-gray-400'}`} />
                        </button>
                        
                        {/* Color Selection - Shows directly under Phone Model when selected */}
                        {key === 'phoneModel' && availableColors.length > 0 && selectedSpec === 'phoneModel' && (
                          <div className="mt-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100 animate-in slide-in-from-top-2 duration-300">
                            <h4 className="text-sm font-semibold text-gray-700 mb-3">Choose your color</h4>
                            <div className="flex flex-wrap gap-3">
                              {availableColors.map((color) => (
                                <div key={color.name} className="flex flex-col items-center">
                                  <button
                                    onClick={() => handleColorChange(color.name)}
                                    style={{backgroundColor: color.hexValue}}
                                    className={`relative w-10 h-10 rounded-full ${
                                      color.name.toLowerCase() === 'white' ? 'border-2 border-gray-300' : 'border border-gray-400'
                                    } ${
                                      selectedColor === color.name ? 'ring-3 ring-blue-500 ring-offset-1 scale-110' : 'hover:scale-105 hover:ring-2 hover:ring-gray-300 hover:ring-offset-1'
                                    } transition-all duration-300 shadow-md`}
                                    title={`${color.displayName} - ${color.hexValue}`}
                                  >
                                    {selectedColor === color.name && (
                                      <div className="absolute inset-0 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                        <div className="w-2 h-2 bg-white rounded-full shadow-lg"></div>
                                      </div>
                                    )}
                                  </button>
                                  <span className={`text-xs mt-1 font-medium transition-colors duration-200 ${
                                    selectedColor === color.name ? 'text-blue-600' : 'text-gray-600'
                                  }`}>
                                    {color.displayName}
                                  </span>
                                  <span className="text-xs text-gray-400 font-mono text-center">
                                    {color.hexValue}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Side - Image and Details */}
            <div className="sticky top-8">
              {/* Main Image Stack - Apple Style */}
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl  mb-8 aspect-square flex items-center justify-center overflow-hidden">
                {allImages.length > 0 ? (
                  <div className="relative w-full h-full">
                    {/* Stack all images with absolute positioning */}
                    {allImages.map((image, index) => (
                      <div
                        key={image.id}
                        className="absolute bottom-0 w-full h-full flex items-center justify-center transition-all duration-700 ease-in-out"
                        style={{
                          opacity: index === currentImageIndex ? 1 : 0,
                          transform: `scale(${index === currentImageIndex ? 1 : 1}) translateZ(0)`, 
                          zIndex: index === currentImageIndex ? 10 : 1,
                        }}
                      >
                        <img
                          src={image.url}
                          alt={image.alt}
                          className="w-full h-full object-conver drop-shadow-2xl"
                          style={{
                            filter: index === currentImageIndex ? 'none' : 'blur(1px)',
                          }}
                        />
                      </div>
                    ))}
                    
                    {/* Loading placeholder overlay */}
                    <div 
                      className="absolute inset-0 bg-gray-200 animate-pulse rounded-2xl"
                      style={{
                        opacity: allImages.length === 0 ? 1 : 0,
                        zIndex: 0
                      }}
                    />
                  </div>
                ) : (
                  <div className="text-center">
                    <Smartphone className="w-32 h-32 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No image available</p>
                  </div>
                )}
              </div>

              {/* Current Spec Details */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-3 mb-6">
                  {(() => {
                    const Icon = getSpecIcon(selectedSpec);
                    return <Icon className="w-6 h-6 text-blue-500" />;
                  })()}
                  <h2 className="text-2xl font-bold text-gray-900">
                    {getSpecLabel(selectedSpec)}
                  </h2>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {getSpecValue(selectedSpec, currentSpecData)}
                    </h3>
                    {getSpecDescription(selectedSpec, currentSpecData) && (
                      <p className="text-gray-600 leading-relaxed">
                        {getSpecDescription(selectedSpec, currentSpecData)}
                      </p>
                    )}
                  </div>

                  {/* Additional spec images thumbnails */}
                  {getAdditionalImages().length > 1 && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">Additional views</h4>
                      <div className="grid grid-cols-4 gap-3">
                        {getAdditionalImages().slice(0, 4).map((image, index) => {
                          const imageIndex = allImages.indexOf(image);
                          return (
                            <button
                              key={image.id}
                              onClick={() => setCurrentImageIndex(imageIndex)}
                              className={`bg-gray-100 rounded-xl p-3 transition-all duration-200 ${
                                imageIndex === currentImageIndex 
                                  ? 'ring-2 ring-blue-500 bg-blue-50' 
                                  : 'hover:bg-gray-200'
                              }`}
                            >
                              <img
                                src={image.url}
                                alt={image.alt}
                                className="w-full h-16 object-contain"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-8">
              Why choose {phoneSpecifications.phoneModel?.specName || 'this device'}?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {validSpecs.slice(0, 3).map(([key, value]) => {
                const Icon = getSpecIcon(key);
                return (
                  <div key={key} className="text-center">
                    <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/15 transition-all duration-300">
                      <Icon className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {getSpecLabel(key)}
                      </h3>
                      <p className="text-gray-300">
                        {getSpecValue(key, value)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneSpecDetail;