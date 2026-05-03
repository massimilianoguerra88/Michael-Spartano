import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navigation } from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LaVoceDellaNatura() {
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
      <main className="pt-36 pb-24 px-6 md:px-12 max-w-2xl mx-auto">
        <Link href="/news">
          <a className="text-sm text-black/50 hover:text-black transition-colors mb-8 inline-block">
            &larr; News
          </a>
        </Link>

        <h1 className="font-serif text-3xl mt-2 mb-1">
          {t("La voce della natura", "The Voice of Nature")}
        </h1>
        <p className="font-serif italic text-black/60 mb-10">
          {t("Bagno di Suoni e parole", "Sound and Word Bath")}
        </p>

        <div className="font-serif text-base leading-relaxed space-y-4 text-black/80">
          <p>
            {t(
              "Una sessione di immersione sonora guidata dalla voce, da elementi naturali e da strumenti armonici come lira pentatonica, piramide di cristallo, handpan tongue drum ed altri.",
              "A sound immersion session guided by voice, natural elements and harmonic instruments such as pentatonic lyre, crystal pyramid, handpan tongue drum and others."
            )}
          </p>
          <p>
            {t(
              "Il suono diventa uno spazio di rilassamento profondo e di riconnessione con il silenzio.",
              "Sound becomes a space of deep relaxation and reconnection with silence."
            )}
          </p>
          <p>{t("Aperto a tutti, grandi e piccoli.", "Open to everyone, adults and children.")}</p>
          <p>
            {t("Adulto: 20€", "Adult: 20€")}
            <br />
            {t("Bimbo: 5€", "Child: 5€")}
          </p>
          <p>
            {t("Info/conferma di partecipazione:", "Info/registration:")}
            <br />
            <a
              href="mailto:spartanomichael@gmail.com"
              className="underline hover:opacity-70 transition-opacity"
            >
              spartanomichael@gmail.com
            </a>
            <br />
            <a
              href="tel:+393206074072"
              className="underline hover:opacity-70 transition-opacity"
            >
              3206074072
            </a>
          </p>
        </div>
      </main>
    </motion.div>
  );
}
