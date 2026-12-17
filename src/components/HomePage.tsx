import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Story from "@/components/Story";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getDictionary } from "@/dictionaries";
import { getGalleryData, getStoryPost } from "@/lib/gallery";
import type { Locale } from "@/i18n/config";

export default function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const gallery = getGalleryData(locale);
  const story = getStoryPost(locale);

  return (
    <>
      <Header dict={dict} locale={locale} />
      <main className="flex-1">
        <Hero dict={dict.hero} photos={gallery.photos} />
        <About dict={dict.about} photos={gallery.photos} />
        {story && <Story dict={dict.story} post={story} locale={locale} />}
        <Gallery dict={dict.gallery} data={gallery} />
        <Contact dict={dict.contact} />
      </main>
      <Footer dict={dict.footer} />
    </>
  );
}
