import React from "react";
import { motion } from "framer-motion";
import { Clock, Eye, Share2 } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";

const categoryColors = {
  "Breaking News": "bg-red-100 text-red-800 border-red-200",
  "Politics": "bg-blue-100 text-blue-800 border-blue-200",
  "Sports": "bg-green-100 text-green-800 border-green-200",
  "Entertainment": "bg-purple-100 text-purple-800 border-purple-200",
  "Technology": "bg-cyan-100 text-cyan-800 border-cyan-200",
  "Culture": "bg-orange-100 text-orange-800 border-orange-200",
  "Local News": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Business": "bg-indigo-100 text-indigo-800 border-indigo-200",
  "Health": "bg-pink-100 text-pink-800 border-pink-200",
};

export default function NewsCard({ article, featured = false }) {
  const shareArticle = (e) => {
    e.stopPropagation();
    const url = window.location.origin + createPageUrl(`Article?id=${article.id}`);
    const text = article.title;
    
    if (navigator.share) {
      navigator.share({
        title: text,
        url: url,
      });
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  const openArticle = () => {
    window.location.href = createPageUrl(`Article?id=${article.id}`);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`cursor-pointer group ${
        featured ? "col-span-full" : ""
      }`}
      onClick={openArticle}
    >
      <div className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 ${
        featured ? "md:flex" : ""
      }`}>
        {article.image_url && (
          <div className={`relative overflow-hidden ${
            featured ? "md:w-1/2" : "aspect-[4/3]"
          }`}>
            <img
              src={article.image_url}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {article.is_breaking && (
              <div className="absolute top-4 left-4">
                <Badge className="bg-red-600 text-white border-0">
                  బ్రేకింగ్ న్యూస్
                </Badge>
              </div>
            )}
          </div>
        )}
        
        <div className={`p-6 ${featured ? "md:w-1/2 md:flex md:flex-col md:justify-center" : ""}`}>
          <div className="flex items-center gap-2 mb-3">
            <Badge 
              variant="secondary"
              className={`${categoryColors[article.category]} border text-sm font-semibold`}
            >
              {article.category}
            </Badge>
            {article.is_featured && (
              <Badge className="bg-blue-600 text-white border-0">
                ఫీచర్డ్
              </Badge>
            )}
          </div>
          
          <h3 className={`font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors ${
            featured ? "text-2xl md:text-3xl" : "text-lg"
          }`}>
            {article.title}
          </h3>
          
          {article.excerpt && (
            <p className={`text-gray-600 mb-4 ${
              featured ? "text-lg" : "text-sm"
            }`}>
              {article.excerpt}
            </p>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>
                  {format(new Date(article.published_date || article.created_date), "MMM d, yyyy")}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{article.views || 0}</span>
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={shareArticle}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
