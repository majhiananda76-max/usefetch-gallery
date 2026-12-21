import useFetch from './useFetch.js';

const API_URL = 'https://picsum.photos/v2/list?limit=40';
const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Crect width='600' height='600' fill='%23333'/%3E%3Ctext x='300' y='310' fill='%23ccc' font-size='40' text-anchor='middle'%3ENo image%3C/text%3E%3C/svg%3E";

// Some records in this public API have badly formatted image URLs
function getImage(product) {
  const raw = product.images?.[0] ?? product.download_url;
  return typeof raw === 'string' ? raw.replace(/[[\]"]/g, '') : FALLBACK;
}

export default function App() {
  const { data, loading, error, refetch } = useFetch(API_URL);

  if (loading) {
    return (
      <main className="status" role="status">
        <div className="spinner" />
        <p>Loading...</p>
      </main>
    );
  }

  if (error || !Array.isArray(data)) {
    return (
      <main className="status" role="alert">
        <p>Couldn't load photos. {error ?? 'The data was not in the expected format.'}</p>
        <button onClick={refetch}>Try again</button>
      </main>
    );
  }

  return (
    <main>
      <h1>Photos</h1>
      {data.length === 0 && <p className="empty">No photos found.</p>}
      <ul className="grid">
        {data.map((product) => (
          <li key={product.id} className="card">
            <img
              src={getImage(product)}
              alt={product.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK;
              }}
            />
            <p title={product.title}>{product.title}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
