import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "content",
    title: "Content Creation",
    category: "Stories & ideas",
    description:
      "Video content created for beauty and lifestyle brands.",
    image: "/images/project/contant.png",
    contentType: "brand-videos",
    brands: [
      {
        slug: "ek-beauty",
        title: "Ek Beauty",
        description:
          "Promotional videos, brand events, and audience-focused beauty content.",
        logo: "/images/experience/ekbeauty.png",
        videos: [],
      },
      {
        slug: "coschange",
        title: "Coschange",
        description:
          "Social media videos planned, filmed, and edited for beauty campaigns.",
        logo: "/images/experience/coschange.png",
        videos: [],
      },
      {
        slug: "beauty-world-cambodia",
        title: "Beauty World Cambodia",
        description:
          "Beauty campaigns and creator content for skincare brands in Cambodia.",
        logo: "/images/experience/beautyworld.png",
        videos: [
          {
            youtubeUrl: "https://www.youtube.com/shorts/JSg6NvpfPPU",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/VZRA86ma_kw",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/svvoOUXrwfE",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/8m30zHYKh9g",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/mXFTs0Qvoik",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/cH1iU6woiH4",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/FR3nFAbdLaw",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/txNYnclxhII",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/zT9MQh2Kl7w",
          },
          {
            youtubeUrl: "https://www.youtube.com/shorts/2_oKQCceC9c",
          },
        ],
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    category: "Visual direction",
    description:
      "A collection for skincare poster designs, fashion styles, and visual experiments.",
    image: "/images/project/graphicdesign.png",
    contentType: "image-collections",
    collections: [
      {
        slug: "skincare-posters",
        title: "Skincare Poster Design",
        images: [
          {
            src: "/images/about.png",
            alt: "Bold orange personal-brand poster concept",
          },
        ],
      },
      {
        slug: "fashion-styles",
        title: "Fashion Styles",
        images: [
          {
            src: "/images/hero.png",
            alt: "Fashion editorial studio portrait",
          },
          {
            src: "/images/project/graphicdesign.png",
            alt: "Illustrated visual-creator poster design",
          },
        ],
      },
    ],
  },
  {
    slug: "photoshoot",
    title: "Photoshoot",
    category: "Behind the lens",
    description:
      "A visual journal of shoot ideas, portraits, and the moments in between.",
    image: "/images/project/photoshoot.png",
    contentType: "image-collections",
    collections: [
      {
        slug: "shooting-ideas",
        title: "Shooting Ideas",
        images: [
          {
            src: "/images/project/photoshoot.png",
            alt: "Creator working on a beauty shoot in the studio",
          },
        ],
      },
      {
        slug: "visual-shooting",
        title: "Visual Shooting",
        images: [
          {
            src: "/images/hero.png",
            alt: "Fashion portrait from a studio photoshoot",
          },
          {
            src: "/images/about.png",
            alt: "Creative portrait artwork from a photoshoot concept",
          },
        ],
      },
    ],
  },
];
