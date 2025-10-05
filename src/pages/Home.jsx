import React, { useState, useEffect, useCallback } from "react";
import { Article } from "@/entities/Article";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

import BreakingNewsTicker from "../components/news/BreakingNewsTicker";
import NewsCard from "../components/news/NewsCard";
import CategoryFilter from "../components/news/CategoryFilter";
import SearchBar from "../components/news/SearchBar";
import NewsletterSignup from "../components/news/NewsletterSignup";

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, []);

  const filterArticles = useCallback(() => {
    let filtered = articles;

    if (activeCategory !== "All") {
      filtered = filtered.filter(article => article.category === activeCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredArticles(filtered);
  }, [activeCategory, searchQuery, articles]);

  useEffect(() => {
    filterArticles();
  }, [filterArticles]);

  const loadArticles = async () => {
    setIsLoading(true);
    try {
      const data = await Article.list("-published_date"); 
      console.log("Loaded articles:", data);
      setArticles(data);
    } catch (error) {
      console.error("Error loading articles:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const featuredArticles = filteredArticles.filter(article => article.is_featured).slice(0, 1);
  const regularArticles = filteredArticles.filter(article => !article.is_featured);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <BreakingNewsTicker articles={articles} />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Search and Filter */}
        <div className="space-y-4">
          <SearchBar onSearch={setSearchQuery} />
          <CategoryFilter 
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* Featured Article */}
        {featuredArticles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl font-bold text-gray-900">ముఖ్య వార్త</h2>
            </div>
            <NewsCard article={featuredArticles[0]} featured={true} />
          </motion.div>
        )}

        {/* Latest News Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">తాజా వార్తలు</h2>
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-gray-200 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : regularArticles.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {regularArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <NewsCard article={article} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">వార్తలు కనుగొనబడలేదు. వేరే వర్గాన్ని ప్రయత్నించండి.</p>
            </div>
          )}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto mt-12"
        >
          <NewsletterSignup />
        </motion.div>
      </div>
    </div>
  );
}
