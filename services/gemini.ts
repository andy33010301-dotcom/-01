import { GoogleGenAI } from "@google/genai";
import { Coordinates, FoodResult, GroundingChunk } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const searchFoodNearby = async (
  query: string,
  location?: Coordinates
): Promise<FoodResult[]> => {
  const modelId = "gemini-2.5-flash";
  
  const locationContext = location
    ? `The user is located at latitude: ${location.latitude}, longitude: ${location.longitude}.`
    : "The user has not provided specific coordinates, so search generally or ask for a city if vague.";

  const prompt = `
    ${locationContext}
    User Query: "${query}"

    Task: Recommend 4-6 distinct, high-quality food places or restaurants based on the query and location.
    
    Requirements:
    1. Use the googleMaps tool to find real places.
    2. Provide a short, appetizing summary for each place (max 2 sentences).
    3. Estimate price level ($, $$, $$$).
    4. Mention a signature dish or what they are known for.
    5. Return the response in a structured way that lists the places clearly.
    
    Format your response purely as text descriptions, but ensure you mention the exact name of the place so the grounding tool can link it.
  `;

  try {
    const config: any = {
      tools: [{ googleMaps: {} }],
    };

    // If we have location, pass it to the retrieval config
    if (location) {
      config.toolConfig = {
        retrievalConfig: {
          latLng: {
            latitude: location.latitude,
            longitude: location.longitude,
          },
        },
      };
    }

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: config,
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] | undefined;
    const text = response.text || "";

    return parseResults(text, groundingChunks);

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to scan for food. Please try again.");
  }
};

// Helper to heuristically map grounding chunks to text mentions or just return structured data
// Since the API returns text + separate chunks, we will try to create a clean list.
// In a real robust app, we might ask for JSON and match names, but Grounding works best with natural language.
// Strategy: We will split the text by newlines or list items to find "items" and try to attach the corresponding map link if the name matches or by index.
// For this demo, we will primarily rely on the GroundingChunks to drive the "Cards" because they contain the verified data (URI, Title).
// We will use the text to fill in the "Description".

const parseResults = (text: string, chunks?: GroundingChunk[]): FoodResult[] => {
  const results: FoodResult[] = [];
  
  if (!chunks || chunks.length === 0) {
    // If no grounding, maybe just text results? Ideally we want maps.
    // Let's just return nothing or a fallback if needed.
    return [];
  }

  // We will map each unique Maps Chunk to a result card.
  // The text often contains descriptions. We can try to extract descriptions near the mentioned title.
  // However, simpler for this scope: Create a result for each Grounding Chunk found, 
  // and use the full text as a "Summary" for the user to read, OR 
  // try to split the text by the titles found in chunks.

  const usedTitles = new Set<string>();

  chunks.forEach((chunk, index) => {
    if (chunk.maps) {
      const title = chunk.maps.title;
      const uri = chunk.maps.uri;
      
      if (usedTitles.has(title)) return; // Avoid duplicates
      usedTitles.add(title);

      // Attempt to find a relevant sentence in the text for this place
      const description = extractDescriptionForTitle(text, title);

      results.push({
        id: `place-${index}`,
        name: title,
        mapsUri: uri,
        description: description || "A recommended spot nearby.",
        tags: ["Restaurant"], // Placeholder
        rating: "4.5", // We don't get structured rating from grounding always, defaulting for UI or omit
        address: "See on map"
      });
    }
  });

  return results;
};

// Simple heuristic to grab text around the mentioned title
function extractDescriptionForTitle(fullText: string, title: string): string {
  // Split text into lines
  const lines = fullText.split('\n');
  // Find the line with the title
  const lineIndex = lines.findIndex(line => line.toLowerCase().includes(title.toLowerCase()));
  
  if (lineIndex !== -1) {
    // Return that line and maybe the next one if it's short
    let desc = lines[lineIndex].replace(/\*|\#/g, '').trim(); // Remove markdown
    if (lines[lineIndex + 1] && lines[lineIndex+1].trim().length > 0) {
      desc += " " + lines[lineIndex + 1].replace(/\*|\#/g, '').trim();
    }
    return desc;
  }
  return "";
}
