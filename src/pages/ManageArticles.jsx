import React, { useState, useEffect, useCallback } from "react";
import { Article } from "@/entities/Article";
import { User } from "@/entities/User";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit, Trash2, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";

import ImageUploader from "../components/admin/ImageUploader";

const CATEGORIES = [
  "Breaking News",
  "Politics",
  "Sports",
  "Entertainment",
  "Technology",
  "Culture",
  "Local News",
  "Business",
  "Health"
];

export default function ManageArticlesPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    category: "Politics",
    image_url: "",
    author: "",
    is_featured: false,
    is_breaking: false,
    twitter_embed: "",
    youtube_url: "",
    published_date: new Date().toISOString(),
  });

  const loadArticles = async () => {
    const data = await Article.list("-created_date");
    setArticles(data);
  };

  const checkAdminAccess = useCallback(async () => {
    try {
      const currentUser = await User.me();
      if (currentUser.role !== 'admin') {
        navigate(createPageUrl("Home"));
        return;
      }
      setUser(currentUser);
      loadArticles();
    } catch (error) {
      navigate(createPageUrl("Home"));
    }
    setIsLoading(false);
  }, [navigate]);

  useEffect(() => {
    checkAdminAccess();
  }, [checkAdminAccess]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingArticle) {
        await Article.update(editingArticle.id, formData);
        alert("వార్త విజయవంతంగా నవీకరించబడింది!");
      } else {
        await Article.create(formData);
        alert("వార్త విజయవంతంగా ప్రచురించబడింది!");
      }

      resetForm();
      loadArticles();
    } catch (error) {
      console.error("Error saving article:", error);
      alert("వార్తను సేవ్ చేయడంలో లోపం ఏర్పడింది. దయచేసి మళ్లీ ప్రయత్నించండి.");
    }
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      content: article.content,
      excerpt: article.excerpt || "",
      category: article.category,
      image_url: article.image_url || "",
      author: article.author || "",
      is_featured: article.is_featured || false,
      is_breaking: article.is_breaking || false,
      twitter_embed: article.twitter_embed || "",
      youtube_url: article.youtube_url || "",
      published_date: article.published_date || new Date().toISOString(),
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm("ఈ వార్తను తొలగించాలనుకుంటున్నారా?")) {
      await Article.delete(id);
      loadArticles();
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      content: "",
      excerpt: "",
      category: "Politics",
      image_url: "",
      author: "",
      is_featured: false,
      is_breaking: false,
      twitter_embed: "",
      youtube_url: "",
      published_date: new Date().toISOString(),
    });
    setEditingArticle(null);
    setShowForm(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">వార్తలను నిర్వహించండి</h1>
            <p className="text-gray-600 mt-1">వార్తా కథనాలను సృష్టించండి మరియు సవరించండి</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-700 hover:bg-green-800 gap-2"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showForm ? 'రద్దు చేయండి' : 'కొత్త వార్త'}
          </Button>
        </div>

        {/* Article Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="shadow-xl border-2 border-green-100">
                <CardHeader className="bg-gradient-to-r from-green-50 to-white">
                  <CardTitle className="text-2xl">
                    {editingArticle ? 'వార్తను సవరించండి' : 'కొత్త వార్తను సృష్టించండి'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="title">శీర్షిక (తెలుగు) *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        required
                        placeholder="వార్తా శీర్షికను నమోదు చేయండి"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="excerpt">సంక్షిప్త సారాంశం *</Label>
                      <Textarea
                        id="excerpt"
                        value={formData.excerpt}
                        onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                        required
                        placeholder="వార్త సంక్షిప్త వివరణ"
                        rows={2}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="content">పూర్తి కథనం (తెలుగు) *</Label>
                      <Textarea
                        id="content"
                        value={formData.content}
                        onChange={(e) => setFormData({...formData, content: e.target.value})}
                        required
                        placeholder="పూర్తి వార్తా విషయం"
                        rows={12}
                      />
                    </div>

                    <ImageUploader
                      currentImageUrl={formData.image_url}
                      onImageUploaded={(url) => setFormData({...formData, image_url: url})}
                    />

                    <div className="space-y-2">
                      <Label htmlFor="twitter_embed">Twitter Embed Code (ఐచ్ఛికం)</Label>
                      <Textarea
                        id="twitter_embed"
                        value={formData.twitter_embed}
                        onChange={(e) => setFormData({...formData, twitter_embed: e.target.value})}
                        placeholder="Paste Twitter embed code here..."
                        rows={4}
                      />
                      <p className="text-sm text-gray-500">
                        Twitter embed code ని ఇక్కడ paste చేయండి. Twitter లో "Embed Tweet" option ని use చేసి code copy చేయండి.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="youtube_url">YouTube URL (ఐచ్ఛికం)</Label>
                      <Input
                        id="youtube_url"
                        type="url"
                        value={formData.youtube_url}
                        onChange={(e) => setFormData({...formData, youtube_url: e.target.value})}
                        placeholder="https://www.youtube.com/watch?v=VIDEO_ID"
                      />
                      <p className="text-sm text-gray-500">
                        YouTube video URL ని ఇక్కడ నమోదు చేయండి. ఇది వార్తలో video player గా embed అవుతుంది.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="category">వర్గం *</Label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) => setFormData({...formData, category: value})}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CATEGORIES.map((cat) => (
                              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="author">రచయిత</Label>
                        <Input
                          id="author"
                          value={formData.author}
                          onChange={(e) => setFormData({...formData, author: e.target.value})}
                          placeholder="రచయిత పేరు"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="published_date">ప్రచురణ తేదీ</Label>
                        <Input
                          id="published_date"
                          type="datetime-local"
                          value={formData.published_date.slice(0, 16)}
                          onChange={(e) => setFormData({...formData, published_date: new Date(e.target.value).toISOString()})}
                        />
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="flex items-center gap-3">
                        <Switch
                          id="is_featured"
                          checked={formData.is_featured}
                          onCheckedChange={(checked) => setFormData({...formData, is_featured: checked})}
                        />
                        <Label htmlFor="is_featured" className="cursor-pointer">ఫీచర్డ్ వార్త</Label>
                      </div>
                      <div className="flex items-center gap-3">
                        <Switch
                          id="is_breaking"
                          checked={formData.is_breaking}
                          onCheckedChange={(checked) => setFormData({...formData, is_breaking: checked})}
                        />
                        <Label htmlFor="is_breaking" className="cursor-pointer">బ్రేకింగ్ న్యూస్</Label>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                      <Button type="button" variant="outline" onClick={resetForm}>
                        రద్దు చేయండి
                      </Button>
                      <Button type="submit" className="bg-green-700 hover:bg-green-800">
                        {editingArticle ? 'నవీకరించండి' : 'ప్రచురించండి'}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Articles List */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>అన్ని వార్తలు ({articles.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {articles.map((article) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        {article.image_url && (
                          <div className="w-20 h-20 flex-shrink-0">
                            <img
                              src={article.image_url}
                              alt={article.title}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge variant="secondary" className="text-xs">
                              {article.category}
                            </Badge>
                            {article.is_featured && (
                              <Badge className="bg-blue-600 text-xs">Featured</Badge>
                            )}
                            {article.is_breaking && (
                              <Badge className="bg-red-600 text-xs">Breaking</Badge>
                            )}
                          </div>
                          <h3 className="font-semibold text-lg mb-1 break-words">{article.title}</h3>
                          <p className="text-sm text-gray-600 line-clamp-2">{article.excerpt}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 flex-wrap">
                            <span>{article.author || 'Staff'}</span>
                            <span>{format(new Date(article.published_date || article.created_date), "MMM d, yyyy")}</span>
                            <span>{article.views || 0} views</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleEdit(article)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(article.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
              {articles.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <p>ఇంకా వార్తలు లేవు. మీ మొదటి వార్తను సృష్టించండి!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
