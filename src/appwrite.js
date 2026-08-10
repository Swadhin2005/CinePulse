import { Client, Databases, ID, Query } from 'appwrite'

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

const client = new Client()
  .setEndpoint('https://fra.cloud.appwrite.io/v1')
  .setProject(PROJECT_ID)

const database = new Databases(client);

export const updateSearchCount = async (searchTerm, movie) => {
  // Do not track empty searches, adult movies, or queries shorter than 2 characters
  if (!searchTerm || !movie || movie.adult) return;

  const normalizedTerm = searchTerm.trim().toLowerCase();
  if (normalizedTerm.length < 2) return;

  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal('searchTerm', normalizedTerm),
    ]);

    if (result.documents.length > 0) {
      const doc = result.documents[0];

      await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
        count: doc.count + 1,
        title: movie.title || movie.name || doc.title || normalizedTerm,
        poster_url: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : doc.poster_url,
      });
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: normalizedTerm,
        title: movie.title || movie.name || normalizedTerm,
        count: 1,
        movie_id: movie.id,
        poster_url: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '',
      });
    }
  } catch (error) {
    console.error('Error updating search count in Appwrite:', error);
  }
};

export const getTrendingMovies = async () => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(20),
      Query.orderDesc("count")
    ]);

    // Filter out junk queries, single-letter terms, duplicates, and missing posters
    const uniqueMovies = [];
    const seenIds = new Set();
    const seenTerms = new Set();

    for (const doc of result.documents) {
      if (!doc || !doc.movie_id || !doc.poster_url) continue;

      const termLower = (doc.searchTerm || '').trim().toLowerCase();
      if (termLower.length < 2) continue; // Ignore 1-letter junk searches like 'o' or 's'

      const movieId = doc.movie_id;

      if (seenIds.has(movieId) || seenTerms.has(termLower)) {
        continue;
      }

      seenIds.add(movieId);
      seenTerms.add(termLower);
      uniqueMovies.push(doc);

      if (uniqueMovies.length >= 5) break;
    }

    return uniqueMovies;
  } catch (error) {
    console.error('Error fetching trending movies from Appwrite:', error);
    return [];
  }
};