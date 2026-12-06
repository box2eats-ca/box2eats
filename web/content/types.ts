export type ContentBlock = { tag: string; t: string };

export type PageContent = {
  slug: string;
  url: string;
  title: string;
  metaDescription: string;
  blocks: ContentBlock[];
  images: string[];
  iframes: string[];
};
