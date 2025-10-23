import { useState } from "react";
import { Bookmark, Heart, TrendingUp, Utensils, Moon, Droplet, Award, BookmarkCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HealthTipsPage() {
  const [bookmarkedArticles, setBookmarkedArticles] = useState<number[]>([]);

  const toggleBookmark = (id: number) => {
    if (bookmarkedArticles.includes(id)) {
      setBookmarkedArticles(bookmarkedArticles.filter((articleId) => articleId !== id));
    } else {
      setBookmarkedArticles([...bookmarkedArticles, id]);
    }
  };

  const articles = [
    {
      id: 1,
      title: "Understanding PCOS: Symptoms and Management",
      category: "PCOS",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1631507623121-eaaba8d4e7dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMGFydGljbGV8ZW58MXx8fHwxNzYwNDQ3NTI2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Learn about Polycystic Ovary Syndrome, its symptoms, and evidence-based management strategies for better health.",
      icon: TrendingUp,
      recommended: true,
    },
    {
      id: 2,
      title: "Nutrition for Optimal Menstrual Health",
      category: "Nutrition",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1670164745494-30747c120652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbnV0cml0aW9uJTIwZm9vZHxlbnwxfHx8fDE3NjA0NDc1MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Discover foods that support hormonal balance, reduce cramps, and improve your overall menstrual cycle health.",
      icon: Utensils,
      recommended: true,
    },
    {
      id: 3,
      title: "Pregnancy Journey: Trimester by Trimester Guide",
      category: "Pregnancy",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1580130544326-80fc93876841?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGhlYWx0aCUyMHdlbGxuZXNzJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc2MDQ0NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "A comprehensive guide to pregnancy, covering physical changes, nutrition, and what to expect in each trimester.",
      icon: Heart,
      recommended: false,
    },
    {
      id: 4,
      title: "Sleep Better: Hormone-Friendly Sleep Hygiene",
      category: "Wellness",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1645652367526-a0ecb717650a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHlvZ2ElMjBtZWRpdGF0aW9ufGVufDF8fHx8MTc2MDQzMTAwOHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Learn how quality sleep affects your hormones and practical tips for better rest during different cycle phases.",
      icon: Moon,
      recommended: true,
    },
    {
      id: 5,
      title: "Hygiene Essentials: Period Care Guide",
      category: "Hygiene",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1631507623121-eaaba8d4e7dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMGFydGljbGV8ZW58MXx8fHwxNzYwNDQ3NTI2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Everything you need to know about menstrual hygiene products, safety, and best practices for period care.",
      icon: Droplet,
      recommended: false,
    },
    {
      id: 6,
      title: "Emotional Wellness and Hormonal Balance",
      category: "Emotional Health",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1645652367526-a0ecb717650a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHlvZ2ElMjBtZWRpdGF0aW9ufGVufDF8fHx8MTc2MDQzMTAwOHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Understand the connection between your emotions and hormones, plus strategies for mental health during your cycle.",
      icon: Heart,
      recommended: true,
    },
    {
      id: 7,
      title: "Exercise Through Your Cycle",
      category: "Fitness",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1645652367526-a0ecb717650a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWxsbmVzcyUyMHlvZ2ElMjBtZWRpdGF0aW9ufGVufDF8fHx8MTc2MDQzMTAwOHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Optimize your workouts by syncing exercise intensity with your menstrual cycle phases for better results.",
      icon: Award,
      recommended: false,
    },
    {
      id: 8,
      title: "Fertility Awareness: Natural Family Planning",
      category: "Fertility",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1631507623121-eaaba8d4e7dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMGFydGljbGV8ZW58MXx8fHwxNzYwNDQ3NTI2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Learn about fertility awareness methods, tracking ovulation, and natural approaches to family planning.",
      icon: Heart,
      recommended: false,
    },
  ];

  const categories = [
    { id: "all", label: "All Topics" },
    { id: "recommended", label: "Recommended for You" },
    { id: "PCOS", label: "PCOS" },
    { id: "Nutrition", label: "Nutrition" },
    { id: "Pregnancy", label: "Pregnancy" },
    { id: "Hygiene", label: "Hygiene" },
    { id: "Emotional Health", label: "Emotional Health" },
    { id: "Wellness", label: "Wellness" },
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const filteredArticles = articles.filter((article) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "recommended") return article.recommended;
    return article.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50/30 to-white py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-3 text-primary">Health Tips & Articles</h1>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Expert-curated content on women's health, wellness, and lifestyle
          </p>
        </div>

        {/* AI Recommendation Banner */}
        <Card className="p-6 mb-8 rounded-2xl shadow-lg border-primary/10 bg-gradient-to-r from-primary/5 via-secondary/5 to-purple-100/50">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="mb-2 text-primary">Personalized Recommendations</h3>
              <p className="text-foreground/70 mb-4">
                Based on your profile and health goals, we've curated articles specifically for you. Look for the ⭐ badge!
              </p>
              <Badge className="bg-gradient-to-r from-primary to-pink-500 text-white border-0">
                AI-Powered Recommendations
              </Badge>
            </div>
          </div>
        </Card>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
          <TabsList className="bg-white rounded-xl p-1 border border-primary/10 flex-wrap h-auto gap-2">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-pink-500 data-[state=active]:text-white"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Bookmarked Summary */}
        {bookmarkedArticles.length > 0 && (
          <div className="mb-6 flex items-center gap-3 p-4 bg-gradient-to-r from-secondary/10 to-purple-100/50 rounded-xl border border-primary/10">
            <BookmarkCheck className="w-5 h-5 text-primary" />
            <p className="text-foreground/70">
              You have {bookmarkedArticles.length} bookmarked article{bookmarkedArticles.length !== 1 ? "s" : ""}
            </p>
          </div>
        )}

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <Card
              key={article.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 border-primary/10 rounded-2xl bg-white group"
            >
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5">
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {article.recommended && (
                  <Badge className="absolute top-3 right-3 bg-gradient-to-r from-primary to-pink-500 text-white border-0 shadow-lg">
                    ⭐ Recommended
                  </Badge>
                )}
                <button
                  onClick={() => toggleBookmark(article.id)}
                  className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
                    bookmarkedArticles.includes(article.id)
                      ? "bg-primary text-white shadow-lg scale-110"
                      : "bg-white/80 text-primary hover:bg-white hover:scale-105"
                  }`}
                >
                  <Bookmark
                    className={`w-5 h-5 ${
                      bookmarkedArticles.includes(article.id) ? "fill-current" : ""
                    }`}
                  />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge className="bg-secondary/20 text-secondary-foreground hover:bg-secondary/30 border-0">
                    <article.icon className="w-3 h-3 mr-1" />
                    {article.category}
                  </Badge>
                  <span className="text-foreground/50">{article.readTime}</span>
                </div>

                <h3 className="mb-3 text-primary group-hover:text-primary/80 transition-colors">
                  {article.title}
                </h3>

                <p className="text-foreground/70 mb-4 line-clamp-2">{article.description}</p>

                <Button
                  className="w-full bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white shadow-md hover:shadow-lg transition-all rounded-xl"
                >
                  Read Article
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bookmark className="w-10 h-10 text-primary" />
            </div>
            <h3 className="mb-2 text-primary">No articles found</h3>
            <p className="text-foreground/60">Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  );
}
