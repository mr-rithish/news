import React, { useState, useEffect, useCallback } from "react";
import { Article as ArticleEntity } from "@/entities/Article";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Clock, User, Eye, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import TwitterEmbed from "@/components/news/TwitterEmbed";
import YouTubeEmbed from "@/components/news/YouTubeEmbed";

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

export default function ArticlePage() {
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadArticle = useCallback(async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = urlParams.get("id");

    if (!articleId) {
      navigate(createPageUrl("Home"));
      return;
    }

    setIsLoading(true);
    try {
      const articles = await ArticleEntity.list();
      console.log("All articles:", articles);
      console.log("Looking for article ID:", articleId, "Type:", typeof articleId);
      const currentArticle = articles.find(a => a.id == articleId); // Use == for type coercion
      console.log("Found article:", currentArticle);
    
      if (currentArticle) {
        setArticle(currentArticle);
        await ArticleEntity.update(articleId, {
          views: (currentArticle.views || 0) + 1
        });

        const related = articles
          .filter(a => a.id != articleId && a.category === currentArticle.category)
          .slice(0, 3);
        setRelatedArticles(related);
      }
    } catch (error) {
      console.error("Error loading article:", error);
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadArticle();
  }, [loadArticle]);

  const shareArticle = (platform) => {
    const url = window.location.href;
    const text = article.title;
    
    const shareUrls = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    };
    
    window.open(shareUrls[platform], '_blank', 'width=600,height=400');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="h-8 bg-gray-200 rounded animate-pulse w-32" />
          <div className="h-12 bg-gray-200 rounded animate-pulse" />
          <div className="h-96 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">వార్త కనుగొనబడలేదు</h2>
          <Button onClick={() => navigate(createPageUrl("Home"))}>
            హోమ్‌కు తిరిగి వెళ్ళండి
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => navigate(createPageUrl("Home"))}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          హోమ్‌కు తిరిగి వెళ్ళండి
        </Button>

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge 
              variant="secondary"
              className={`${categoryColors[article.category]} border text-sm font-semibold px-3 py-1`}
            >
              {article.category}
            </Badge>
            {article.is_breaking && (
              <Badge className="bg-red-600 text-white border-0">
                బ్రేకింగ్ న్యూస్
              </Badge>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span className="font-medium">{article.author || 'స్టాఫ్ రిపోర్టర్'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{format(new Date(article.published_date || article.created_date), "MMMM d, yyyy 'at' h:mm a")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              <span>{article.views || 0} వీక్షణలు</span>
            </div>
          </div>

          {/* Share Buttons */}
          <Card className="p-4 bg-gray-50 border-gray-200">
            <div className="flex flex-wrap items-center gap-4">
              <Share2 className="w-5 h-5 text-gray-600" />
              <span className="font-medium text-gray-700">షేర్ చేయండి:</span>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => shareArticle('whatsapp')}
                  className="gap-2 bg-green-50 hover:bg-green-100 border-green-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => shareArticle('facebook')}
                  className="gap-2"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => shareArticle('twitter')}
                  className="gap-2"
                >
                  <Twitter className="w-4 h-4" />
                  Twitter
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Featured Image */}
        {article.image_url && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl md:rounded-2xl overflow-hidden shadow-2xl"
          >
            <div style={{ aspectRatio: '4/3' }}>
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        )}

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose prose-lg max-w-none"
        >
          <Card className="p-6 md:p-8 bg-white shadow-md">
            <div className="text-gray-800 leading-relaxed whitespace-pre-line text-base md:text-lg">
              {article.content}
            </div>
            
            {/* Twitter Embed */}
            {article.twitter_embed && (
              <div className="mt-6">
                <TwitterEmbed embedCode={article.twitter_embed} />
              </div>
            )}

            {/* YouTube Embed */}
            {article.youtube_url && (
              <div className="mt-6">
                <YouTubeEmbed youtubeUrl={article.youtube_url} />
              </div>
            )}
          </Card>
        </motion.div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="pt-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">సంబంధిత వార్తలు</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {relatedArticles.map((related) => (
                <Card
                  key={related.id}
                  className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                  onClick={() => {
                    window.location.href = createPageUrl(`Article?id=${related.id}`);
                  }}
                >
                  {related.image_url && (
                    <div style={{ aspectRatio: '4/3' }}>
                      <img
                        src={related.image_url}
                        alt={related.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <Badge 
                      variant="secondary"
                      className={`${categoryColors[related.category]} border text-xs mb-2`}
                    >
                      {related.category}
                    </Badge>
                    <h4 className="font-semibold text-gray-900 line-clamp-2">
                      {related.title}
                    </h4>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}