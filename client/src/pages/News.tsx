import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navigation } from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import newsImage from "@assets/images/locandina_voce_della_natura.png";

const newsItems = [
  {
    slug: "la-voce-della-natura",
    titleIt: "La voce della natura",
    titleEn: "The Voice of Nature",
    subtitleIt: "Bagno di Suoni e parole",
    subtitleEn: "Sound and Word Bath",
    image: newsImage,
  },
];

export default function News() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-white"
    >
      <Navigation />
      <main className="pt-36 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
        <h1 className="font-serif text-3xl mb-12">News</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <Link key={item.slug} href={`/news/${item.slug}`}>
              <a className="group block" data-testid={`link-news-${item.slug}`}>
                <div className="overflow-hidden mb-3">
                  <img
                    src={item.image}
                    alt={t(item.titleIt, item.titleEn)}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="font-serif text-base text-black">
                  {t(item.titleIt, item.titleEn)}
                </p>
                <p className="font-serif text-sm italic text-black/60 mt-0.5">
                  {t(item.subtitleIt, item.subtitleEn)}
                </p>
              </a>
            </Link>
          ))}
        </div>
      </main>
    </motion.div>
  );
}
