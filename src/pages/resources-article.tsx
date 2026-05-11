import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, Clock, Calendar, User } from "lucide-react";
import { Seo } from "@/components/seo";
import { getArticleBySlug, articles, type ArticleCategory } from "@/data/articles";
import NotFound from "@/pages/not-found";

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

export function ResourcesArticle() {
  const params = useParams<{ slug: string }>();
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return <NotFound />;
  }

  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, 2);

  const otherArticles =
    relatedArticles.length < 2
      ? [
          ...relatedArticles,
          ...articles
            .filter(
              (a) =>
                a.slug !== article.slug &&
                a.category !== article.category &&
                !relatedArticles.some((r) => r.slug === a.slug)
            )
            .slice(0, 2 - relatedArticles.length),
        ]
      : relatedArticles;

  return (
    <main className="min-h-screen pt-32 pb-24">
      <Seo
        title={article.title}
        description={article.excerpt}
        path={`/resources/${article.slug}`}
        type="article"
        publishedTime={article.publishedDate}
        author={article.author}
      />

      <div className="container mx-auto px-4 md:px-6">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-10"
        >
          <Link href="/resources">
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-medium">
              <ArrowLeft className="w-4 h-4" />
              Back to Resources
            </span>
          </Link>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${CATEGORY_COLORS[article.category]}`}>
                {article.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {article.title}
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {article.excerpt}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 py-6 border-y border-border text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <div>
                  <span className="font-semibold text-foreground">{article.author}</span>
                  <span className="text-xs block text-muted-foreground">{article.authorTitle}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={article.publishedDate}>{formatDate(article.publishedDate)}</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </div>
            </div>
          </motion.div>

          {/* Article Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-8 mb-16"
          >
            {article.content.map((section, i) => (
              <div key={i}>
                {section.heading && (
                  <h2 className="text-xl md:text-2xl font-bold mb-4 text-foreground">
                    {section.heading}
                  </h2>
                )}
                {section.body && (
                  <p className="text-foreground/80 leading-relaxed whitespace-pre-line text-[1.05rem]">
                    {section.body}
                  </p>
                )}
                {section.list && section.list.length > 0 && (
                  <ul className="mt-4 space-y-3">
                    {section.list.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span className="text-foreground/80 leading-relaxed text-[1.05rem]">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </motion.div>

          {/* Author Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-muted/50 border border-border rounded-2xl p-7 mb-16 flex items-start gap-5"
          >
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl shrink-0">
              {article.author.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
            <div>
              <p className="font-bold text-lg mb-0.5">{article.author}</p>
              <p className="text-sm text-primary font-medium mb-3">{article.authorTitle}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A partner at OO & Associates, one of the Philippines' trusted CPA firms specializing in external audits, tax advisory, and accounting consultation for businesses across Metro Manila and beyond.
              </p>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary text-primary-foreground rounded-2xl p-8 text-center mb-16"
          >
            <h3 className="text-xl font-bold mb-3">Need personalised advice?</h3>
            <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto text-sm leading-relaxed">
              Every business situation is unique. Schedule a confidential consultation with one of our partners to discuss your specific circumstances.
            </p>
            <Link href="/contact">
              <button className="bg-white text-primary font-bold px-7 py-2.5 rounded-full hover:bg-white/90 transition-colors text-sm">
                Talk to a Partner
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Related Articles */}
        {otherArticles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">More Articles</h2>
              <Link href="/resources">
                <span className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all cursor-pointer">
                  View all <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherArticles.map((related, i) => (
                <motion.div
                  key={related.slug}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/resources/${related.slug}`}>
                    <div className="group bg-card border border-border rounded-2xl p-7 hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col">
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${CATEGORY_COLORS[related.category]}`}>
                          {related.category}
                        </span>
                        <span className="text-xs text-muted-foreground">{related.readTime}</span>
                      </div>
                      <h3 className="text-base font-bold mb-3 group-hover:text-primary transition-colors leading-snug flex-1">
                        {related.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                        {related.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                        <span className="text-xs text-muted-foreground">{formatDate(related.publishedDate)}</span>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
