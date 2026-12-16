
const WIKIPEDIA_API = "https://fr.wikipedia.org/w/api.php";

export interface WikipediaArticle {
  pageId: number;
  title: string;
  description: string;
  extract: string;
  imageUrl: string | null;
  wikipediaUrl: string;
}

interface WikipediaPage {
  pageid: number;
  title: string;
  extract?: string;
  thumbnail?: {
    source: string;
  };
}

interface WikipediaResponse {
  query?: {
    pages?: WikipediaPage[];
  };
  error?: {
    info?: string;
  };
}

async function wikipediaRequest(
  params: Record<string, string>
): Promise<WikipediaResponse> {
  const url = new URL(WIKIPEDIA_API);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url, {
    headers: {
      "User-Agent": "BeginChild/1.0 (educational application)",
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error("Wikipédia est momentanément indisponible.");
  }

  const data = (await response.json()) as WikipediaResponse;

  if (data.error) {
    throw new Error(data.error.info || "Erreur de l'API Wikipédia.");
  }

  return data;
}

function formatArticle(page: WikipediaPage): WikipediaArticle {
  return {
    pageId: page.pageid,
    title: page.title,
    description: page.extract?.split("\n")[0] || "",
    extract: page.extract || "",
    imageUrl: page.thumbnail?.source || null,
    wikipediaUrl:
      `https://fr.wikipedia.org/wiki/${encodeURIComponent(
        page.title.replace(/ /g, "_")
      )}`,
  };
}

/**
 * Recherche plusieurs sujets sur Wikipédia.
 */
export const searchWikipedia = async (
  searchTerm: string,
  limit = 10
): Promise<WikipediaArticle[]> => {
  const data = await wikipediaRequest({
    action: "query",
    generator: "search",
    gsrsearch: searchTerm,
    gsrnamespace: "0",
    gsrlimit: String(limit),
    prop: "extracts|pageimages",
    exintro: "1",
    explaintext: "1",
    exsentences: "3",
    piprop: "thumbnail",
    pithumbsize: "500",
    pilimit: "max",
    redirects: "1",
    format: "json",
    formatversion: "2",
  });

  return (data.query?.pages || []).map(formatArticle);
};

/**
 * Récupère le contenu d'un article précis.
 */
export const getWikipediaArticle = async (
  title: string
): Promise<WikipediaArticle | null> => {
  const data = await wikipediaRequest({
    action: "query",
    titles: title,
    prop: "extracts|pageimages",
    explaintext: "1",
    exchars: "5000",
    piprop: "thumbnail",
    pithumbsize: "800",
    redirects: "1",
    format: "json",
    formatversion: "2",
  });

  const page = data.query?.pages?.[0];

  if (!page || !page.pageid) {
    return null;
  }

  return formatArticle(page);
};
