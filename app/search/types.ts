export type SearchItem = {
  title: string;
  category: string;
  description: string;
  href: string;
  keywords?: string;
  fullText?: string;
  locked?: boolean;
};

export type SearchResult = SearchItem & { snippet: string };
