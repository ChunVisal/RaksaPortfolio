import type { ComponentType } from "react";
import type { SvgIconProps } from "@thesvg/react";

type ProjectBase = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
};

export type Project = ProjectBase &
  (
    | {
        contentType: "brand-videos";
        brands: ProjectBrand[];
        collections?: never;
      }
    | {
        contentType: "image-collections";
        collections: ProjectCollection[];
        brands?: never;
      }
  );

export type ProjectBrand = {
  slug: string;
  title: string;
  description: string;
  logo: string;
  videos: ProjectVideo[];
};

export type ProjectVideo = {
  facebookUrl: string;
};

export type ProjectCollection = {
  slug: string;
  title: string;
  images: ProjectImage[];
};

export type ProjectImage = {
  src: string;
  alt: string;
};

export type Experience = {
  role: string;
  organization: string;
  period: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type Education = {
  school: string;
  program: string;
  institution: string;
  period: string;
  image: string;
  imageAlt: string;
};

export type Skill = {
  name: string;
  icon: ComponentType<SvgIconProps>;
  color: string;
};

export type SkillGroup = {
  category: string;
  skills: Skill[];
};
