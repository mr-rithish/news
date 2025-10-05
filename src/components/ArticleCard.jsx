import React from "react";

export default function ArticleCard({ article }) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition">
      <img
        src={article.image_url}
        alt={article.title}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h2 className="text-lg font-semibold mb-2">{article.title}</h2>
      <p className="text-sm text-gray-600 mb-2">{article.excerpt}</p>
      <p className="text-xs text-gray-400">
        {new Date(article.published_date).toLocaleString()}
      </p>
      <div className="mt-2 flex justify-between">
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
            article.title + " - " + window.location.href
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 text-sm"
        >
          Share on Twitter
        </a>
      </div>
    </div>
  );
}
