const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

const SIBI_API_BASE = 'https://api.buku.cloudapp.web.id/api';

// Helper: fetch from API
async function fetchFromSibi(endpoint, params = {}) {
  // Build URL with query params
  const url = new URL(`${SIBI_API_BASE}${endpoint}`);
  Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
  console.log('[fetchFromSibi] fetching URL ->', url.toString());
  
  try {
    const res = await fetch(url, { timeout: 7000 }); // Increased timeout
    if (!res.ok) {
      console.error(`API Error: ${res.status} ${res.statusText} for URL: ${url}`);
      return null; // Return null on API error
    }
    const data = await res.json();
    console.log('[fetchFromSibi] raw response type:', typeof data);
    // print a small preview if large
    try { console.log('[fetchFromSibi] preview:', JSON.stringify(data).slice(0,1000)); } catch(e) {}
    return data.data || data; // API can wrap response in a 'data' field
  } catch (err) {
    console.error(`Fetch failed for URL: ${url}`, err);
    return null; // Return null on network/fetch error
  }
}

app.get('/', async (req, res) => {
  // landing: call the API exactly as provided (do not add/remove params)
  const fullEndpoint = '/catalogue/getPenggerakTextBooks?limit=50&offset=0';
  // If endpoint contains query string, just pass it through as the endpoint parameter
  const data = await fetchFromSibi(fullEndpoint);
  console.log('[homepage] raw data from fetch:', data && (Array.isArray(data) ? `Array(${data.length})` : typeof data));
  // Pass the API response array exactly as-is to the template. Try common wrappers.
  let books = [];
  if (Array.isArray(data)) {
    books = data;
  } else if (data && Array.isArray(data.results)) {
    books = data.results;
  } else if (data && Array.isArray(data.data)) {
    books = data.data;
  } else if (data && Array.isArray(data.items)) {
    books = data.items;
  }
  console.log('[homepage] extracted books length:', books.length);
  res.render('index', { books });
});

app.get('/search', async (req, res) => {
  const q = req.query.q || '';
  if (!q) return res.render('search', { books: [], q });
  // Use penggerak API with search param
  const params = {
    limit: 50,
    offset: 0,
    title: q,
    level_smp: true,
    type_pdf: true
  };
  const data = await fetchFromSibi('/catalogue/getPenggerakTextBooks', params);
  const items = data && Array.isArray(data) ? data.map(book => ({
    id: book.slug, // Use slug for the detail link
    judul: book.title,
    penulis: book.author,
    sampul: book.image,
    slug: book.slug,
    deskripsi: book.description,
    pdf_url: book.file
  })) : [];
  res.render('search', { books: items, q });
});

app.get('/book/:id', async (req, res) => {
  const slug = req.params.id;
  // Use getDetails endpoint with slug
  const data = await fetchFromSibi(`/catalogue/getDetails?slug=${slug}`);
  let raw = data.results || {};
  // Map API response to our template structure using fields observed in API (writer, attachment, image)
  const book = {
    judul: raw.title || 'Judul tidak ditemukan',
    penulis: raw.writer || raw.author || raw.penulis || 'Penulis tidak diketahui',
    sampul: raw.image || raw.cover || '/images/covers/cover1.png',
    deskripsi: raw.description || raw.desc || 'Deskripsi tidak tersedia.',
    pdf_url: raw.attachment || raw.file || raw.pdf_url || '#',
    pages: raw.pages || raw.pages_count || '-'
  };
  res.render('detail', { book });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
