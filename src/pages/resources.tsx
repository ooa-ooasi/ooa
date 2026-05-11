import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { Seo } from "@/components/seo";
import { Input } from "@/components/ui/input";
import { articles, CATEGORIES, type ArticleCategory } from "@/data/articles";

const CATEGORY_COLORS: Record<ArticleCategory, string> = {
  "Tax Tips": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  "Audit Preparation": "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  "Accounting Advice": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function Resources() {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <main className="min-h-screen pt-32 pb-24">
      <Seo
        title="Resources — Tax Tips, Audit Guides & Accounting Advice"
        description="Expert insights from OO & Associates CPAs. Practical articles on Philippine tax compliance, audit preparation, PFRS standards, and strategic financial management for businesses."
        path="/resources"
      />

      {/* Header */}
      <section className="container mx-auto px-4 md:px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            <BookOpen className="w-4 h-4" />
            Knowledge Centre
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Tax Tips & Accounting Insights
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Expert guidance from our partners on Philippine tax compliance, audit preparation, and sound financial management practices for your business.
          </p>
        </motion.div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 md:px-6 mb-12">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between max-w-5xl mx-auto">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === "All"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              All Articles
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-full bg-muted/50 border-transparent focus:border-primary"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 md:px-6 max-w-5xl">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 text-muted-foreground"
          >
            <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">No articles found</p>
            <p className="text-sm mt-2">Try a different search term or category.</p>
          </motion.div>
        ) : (
          <>
            {/* Featured Article */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-12"
              >
                <Link href={`/resources/${featured.slug}`}>
                  <div className="group bg-card border border-border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer">
                    <div className="p-8 md:p-12">
                      <div className="flex flex-wrap items-center gap-3 mb-5">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${CATEGORY_COLORS[featured.category]}`}>
                          {featured.category}
                        </span>
                        <span className="text-xs text-muted-foreground">{featured.readTime}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{formatDate(featured.publishedDate)}</span>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors leading-snug">
                        {featured.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed text-lg mb-6 max-w-3xl">
                        {featured.excerpt}
                      </p>

                      <div className="flex items-center justify-between gap-4 pt-6 border-t border-border">
                        <div>
                          <p className="font-semibold text-sm">{featured.author}</p>
                          <p className="text-xs text-muted-foreground">{featured.authorTitle}</p>
                        </div>
                        <span className="flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all">
                          Read article <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Article Grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {rest.map((article, i) => (
                  <motion.div
                    key={article.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                  >
                    <Link href={`/resources/${article.slug}`}>
                      <div className="group bg-card border border-border rounded-2xl p-7 hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col">
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${CATEGORY_COLORS[article.category]}`}>
                            {article.category}
                          </span>
                          <span className="text-xs text-muted-foreground">{article.readTime}</span>
                        </div>

                        <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors leading-snug flex-1">
                          {article.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-3">
                          {article.excerpt}
                        </p>

                        <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                          <div>
                            <p className="text-xs font-semibold">{article.author}</p>
                            <p className="text-xs text-muted-foreground">{formatDate(article.publishedDate)}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 md:px-6 mt-24 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary text-primary-foreground rounded-3xl p-10 md:p-14 text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Have a specific tax or accounting question?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Our partners are available for consultations. Every business situation is unique — let us provide guidance tailored to yours.
          </p>
          <Link href="/contact">
            <button className="bg-white text-primary font-bold px-8 py-3 rounded-full hover:bg-white/90 transition-colors text-base">
              Schedule a Consultation
            </button>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
