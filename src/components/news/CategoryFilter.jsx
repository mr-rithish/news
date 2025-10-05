import React from "react";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  "All",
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

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => (
        <Button
          key={category}
          variant={activeCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={`${
            activeCategory === category
              ? "bg-blue-600 text-white"
              : "bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          {category}
        </Button>
      ))}
    </div>
  );
}
