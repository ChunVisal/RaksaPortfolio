"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectBrand } from "@/types";

type BrandVideoGalleryProps = {
  brands: ProjectBrand[];
};

export default function BrandVideoGallery({ brands }: BrandVideoGalleryProps) {
  const dragStartX = useRef<number | null>(null);
  const dragged = useRef(false);
  const [activeBrandSlug, setActiveBrandSlug] = useState(
    brands[0]?.slug ?? "",
  );
  const activeBrand =
    brands.find((brand) => brand.slug === activeBrandSlug) ?? brands[0];
  const activeBrandIndex = brands.findIndex(
    (brand) => brand.slug === activeBrand?.slug,
  );

  if (!activeBrand) {
    return null;
  }

  function selectAdjacentBrand(direction: -1 | 1) {
    const nextIndex =
      (activeBrandIndex + direction + brands.length) % brands.length;
    setActiveBrandSlug(brands[nextIndex].slug);
  }

  function renderBrandButton(brand: ProjectBrand, mobile = false) {
    const isActive = brand.slug === activeBrand.slug;

    return (
      <button
        aria-controls={`brand-panel-${brand.slug}`}
        aria-selected={isActive}
        className={`flex w-full min-w-0 items-stretch gap-3 rounded-sm text-left transition-colors ${
          mobile
            ? "border-0 bg-transparent p-0 hover:bg-transparent"
            : `border p-3 ${
                isActive
                  ? "border-orange/50 bg-surface"
                  : "border-transparent bg-surface hover:border-orange/50"
              }`
        }`}
        key={brand.slug}
        onClick={() => {
          if (mobile && dragged.current) {
            dragged.current = false;
            return;
          }

          setActiveBrandSlug(brand.slug);
        }}
        role="tab"
        type="button"
      >
        <span className="relative aspect-square w-1/4 shrink-0 overflow-hidden rounded-sm">
          <span className="relative block size-full">
            <Image
              alt=""
              className="object-contain"
              fill
              sizes="(min-width: 1120px) 280px, 25vw"
              src={brand.logo}
            />
          </span>
        </span>
        <span className="min-w-0">
          <span className="block text-md leading-tight font-medium text-ink">
            {brand.title}
          </span>
          <span className="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-muted">
            {brand.description}
          </span>
          <span className="mt-1 block text-[10px] text-muted">
            {brand.videos.length} videos
          </span>
        </span>
      </button>
    );
  }

  return (
    <div className="mt-14 max-sm:mt-10">
      <div
        className="rounded-sm border border-orange/40 bg-surface p-4 touch-pan-y select-none md:hidden"
        onClickCapture={(event) => {
          if (dragged.current) {
            dragged.current = false;
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onPointerCancel={() => {
          dragStartX.current = null;
          dragged.current = false;
        }}
        onPointerDown={(event) => {
          dragStartX.current = event.clientX;
          dragged.current = false;
        }}
        onPointerUp={(event) => {
          if (dragStartX.current === null) {
            return;
          }

          const distance = event.clientX - dragStartX.current;
          dragStartX.current = null;

          if (Math.abs(distance) > 40) {
            dragged.current = true;
            selectAdjacentBrand(distance > 0 ? -1 : 1);
          }
        }}
      >
        <nav aria-label="Brands" role="tablist">
          {renderBrandButton(activeBrand, true)}
        </nav>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <span className="text-[10px] text-muted">
            {String(activeBrandIndex + 1).padStart(2, "0")} /{" "}
            {String(brands.length).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            <button
              aria-label="Previous brand"
              className="grid size-9 place-items-center rounded-full border border-line text-ink transition-colors hover:border-orange/50"
              onClick={() => selectAdjacentBrand(-1)}
              type="button"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              aria-label="Next brand"
              className="grid size-9 place-items-center rounded-full border border-line text-ink transition-colors hover:border-orange/50"
              onClick={() => selectAdjacentBrand(1)}
              type="button"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
      <nav
        className="hidden grid-cols-3 gap-3 md:grid"
        aria-label="Brands"
        role="tablist"
      >
        {brands.map((brand) => renderBrandButton(brand))}
      </nav>

      <section
        aria-labelledby={`brand-title-${activeBrand.slug}`}
        className="mt-8"
        id={`brand-panel-${activeBrand.slug}`}
        role="tabpanel"
      >

        {activeBrand.videos.length > 0 ? (
          <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
            {activeBrand.videos.map((video, videoIndex) => {
              const embedUrl = getFacebookEmbedUrl(video.facebookUrl);

              return (
                <article
                  className="overflow-hidden bg-surface-raised"
                  key={video.facebookUrl}
                >
                  {embedUrl ? (
                    <iframe
                      className="aspect-[9/16] w-full border-0"
                      src={embedUrl}
                      title={`${activeBrand.title} video ${videoIndex + 1}`}
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : isFacebookUrl(video.facebookUrl) ? (
                    <a
                      className="grid aspect-[9/16] place-items-center p-6 text-center text-sm text-ink transition-colors hover:text-orange"
                      href={video.facebookUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Watch on Facebook
                    </a>
                  ) : (
                    <div className="grid aspect-[9/16] place-items-center p-6 text-center text-sm text-muted">
                      Add a valid Facebook link for this video.
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <p className="m-0 text-sm text-muted">
            No videos added for this brand yet.
          </p>
        )}
      </section>
    </div>
  );
}

const FACEBOOK_HOSTS = new Set([
  "facebook.com",
  "m.facebook.com",
  "mbasic.facebook.com",
  "fb.watch",
  "fb.com",
]);

function isFacebookUrl(url: string) {
  try {
    return FACEBOOK_HOSTS.has(facebookHostname(url));
  } catch {
    return false;
  }
}

function getFacebookEmbedUrl(url: string) {
  try {
    const parsedUrl = new URL(url);
    const hostname = facebookHostname(url);

    if (!FACEBOOK_HOSTS.has(hostname) || !isEmbeddableFacebookVideo(parsedUrl, hostname)) {
      return null;
    }

    const params = new URLSearchParams({
      href: parsedUrl.toString(),
      show_text: "false",
      width: "500",
    });

    return `https://www.facebook.com/plugins/video.php?${params.toString()}`;
  } catch {
    return null;
  }
}

function facebookHostname(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

function isEmbeddableFacebookVideo(parsedUrl: URL, hostname: string) {
  if (hostname === "fb.watch") {
    return parsedUrl.pathname.length > 1;
  }

  const path = parsedUrl.pathname;

  return (
    path.startsWith("/reel/") ||
    path.startsWith("/reels/") ||
    path.includes("/videos/") ||
    path === "/watch" ||
    path.startsWith("/watch/")
  );
}
