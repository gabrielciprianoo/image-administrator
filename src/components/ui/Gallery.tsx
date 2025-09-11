"use client";
import InfiniteScroll from "react-infinite-scroll-component";
import { MasonryPhotoAlbum } from "react-photo-album";
import { useAppStore } from "@/stores/store";
import "react-photo-album/masonry.css";

export default function Gallery() {
  const images = useAppStore((s) => s.images);
  const loading = useAppStore((s) => s.loading);
  const loadMore = useAppStore((s) => s.loadMore);
  const openModal = useAppStore((s) => s.openModal);

  const photos = images.map((img) => ({
    src: img.urls.small,
    width: img.width,
    height: img.height,
    key: img.id,
    original: img,
  }));

  return (
    <section className="max-w-6xl mx-auto px-2 sm:px-0">
      <InfiniteScroll
        dataLength={images.length}
        next={loadMore}
        hasMore={!loading}
        loader={
          <div className="flex justify-center py-4 text-neutral-500 dark:text-neutral-400">
            Cargando más imágenes...
          </div>
        }
        style={{ overflow: "visible" }}
        className="w-full"
        scrollThreshold={0.9} 
        initialScrollY={0} 
      >
        <MasonryPhotoAlbum
          photos={photos}
          spacing={18}
          onClick={({ photo }) => openModal(photo.original)}
        />
      </InfiniteScroll>

      {loading && images.length === 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse h-56 bg-neutral-200 dark:bg-neutral-800 rounded-lg"
            />
          ))}
        </div>
      )}
    </section>
  );
}
