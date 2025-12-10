export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PlaceSource {
  uri: string;
  title: string;
}

export interface GroundingChunk {
  maps?: {
    uri: string;
    title: string;
    placeAnswerSources?: {
      reviewSnippets?: {
        content: string;
      }[];
    };
  };
}

export interface FoodResult {
  id: string;
  name: string;
  description: string;
  rating?: string;
  priceLevel?: string; // e.g., $$, $$$
  address?: string;
  mapsUri?: string;
  distance?: string;
  tags: string[];
}

export interface SearchState {
  query: string;
  isSearching: boolean;
  error: string | null;
}
