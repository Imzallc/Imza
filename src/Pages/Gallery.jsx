import React, { useEffect } from "react";
import LazyImage from "../components/LazyImage";
import HeroImage from "../assets/images/fullteamimage.webp";
import { useGallery } from "../admin/context/DataContext";
import { getImageUrl } from "../utils/imageUtils";

const Gallery = () => {
  const { gallery, refreshGallery, loading } = useGallery();

  useEffect(() => {
    refreshGallery();
  }, [refreshGallery]);

  return (
    <div className="gallery_page">
      <section
        className="herosection h-[300px] lg:h-[660px] bg-cover bg-center relative flex items-end pb-10 md:pb-0 md:items-center justify-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-[#0B1A22]/50"></div>
        <h1
          className="text-4xl lg:text-[60px] text-white font-medium z-10"
          data-aos="fade-up"
        >
          Our Team
        </h1>
      </section>

      <section className="lifeatimza">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="subheading mb-2 text-center" data-aos="fade-up">
            Life @ Imza
          </h2>

          <p
            className="mb-24 mt-2 leading-8!"
            data-aos="fade-up"
            data-aos-duration="300"
            data-aos-delay="100"
            data-aos-easing="ease-out-cubic"
          >
            A place where you can realise your full potential, nurture your
            dreams, and follow your passion! All of that with a daily dose of
            fun and laughter.
          </p>
        </div>
        <div className="px-2 md:px-16">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : gallery.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500">No images in gallery yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {gallery.map((item, index) => (
                <div
                  key={item.id || index}
                  className="h-[250px] w-full overflow-hidden hover:[&>img]:scale-105 transition-all duration-500 rounded-lg"
                >
                  <LazyImage
                    key={item.id || index}
                    src={getImageUrl(item.image)}
                    alt={item.title || "Gallery Image"}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
