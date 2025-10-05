import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, X, Image as ImageIcon } from "lucide-react";

export default function ImageUploader({ currentImageUrl, onImageUploaded }) {
  const [imageUrl, setImageUrl] = useState(currentImageUrl || "");
  const [isUploading, setIsUploading] = useState(false);

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    onImageUploaded(url);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      
      try {
        // Convert file to base64 for now
        // In production, you'd upload to a service like Cloudinary, AWS S3, etc.
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64Url = event.target.result;
          setImageUrl(base64Url);
          onImageUploaded(base64Url);
          setIsUploading(false);
        };
        reader.readAsDataURL(file);
      } catch (error) {
        console.error("Error uploading image:", error);
        setIsUploading(false);
        alert("Image upload failed. Please try again.");
      }
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          చిత్ర URL లేదా ఫైల్ అప్‌లోడ్ చేయండి
        </label>
        <Input
          type="url"
          placeholder="చిత్ర URL నమోదు చేయండి (ఉదా: https://example.com/image.jpg)"
          value={imageUrl}
          onChange={handleUrlChange}
        />
        <p className="text-sm text-gray-500 mt-1">
          మీరు చిత్ర URL ని నమోదు చేయవచ్చు లేదా ఫైల్ అప్‌లోడ్ చేయవచ్చు
        </p>
      </div>
      
      <div className="flex items-center gap-2">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
          id="image-upload"
          disabled={isUploading}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => document.getElementById('image-upload').click()}
          className="gap-2"
          disabled={isUploading}
        >
          {isUploading ? (
            <>
              <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
              అప్‌లోడ్ అవుతోంది...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              ఫైల్ అప్‌లోడ్ చేయండి
            </>
          )}
        </Button>
      </div>

      {imageUrl && (
        <div className="relative">
          <div className="border rounded-lg overflow-hidden">
            <img
              src={imageUrl}
              alt="Preview"
              className="w-full h-48 object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div 
              className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-500"
              style={{ display: 'none' }}
            >
              <div className="text-center">
                <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p>చిత్ర లోడ్ కాలేదు</p>
              </div>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => {
              setImageUrl("");
              onImageUploaded("");
            }}
            className="absolute top-2 right-2 bg-white/90 hover:bg-white border-red-200 hover:border-red-300"
          >
            <X className="w-4 h-4 text-red-600" />
          </Button>
        </div>
      )}
    </div>
  );
}
