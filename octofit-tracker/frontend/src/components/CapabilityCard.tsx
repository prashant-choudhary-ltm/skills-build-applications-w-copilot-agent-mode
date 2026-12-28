import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type ApiItem = Record<string, unknown>;
type Props = {
  title: string;
  description: string;
  path: string;
  responseKey: string;
  emptyMessage: string;
  renderItem: (item: ApiItem) => string;
};

function isRecord(value: unknown): value is ApiItem {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function CapabilityCard({ title, description, path, responseKey, emptyMessage, renderItem }: Props) {
  const [items, setItems] = useState<ApiItem[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    let active = true;
    getJson<unknown>(path).then((result) => {
      if (!isRecord(result) || !Array.isArray(result[responseKey]) || !result[responseKey].every(isRecord)) {
        throw new Error('Unexpected API response');
      }
      if (active) setItems(result[responseKey]);
    }).catch((requestError: unknown) => {
      if (active) setError(requestError instanceof Error ? requestError.message : 'Unable to load data');
    });
    return () => { active = false; };
  }, [path, responseKey]);

  return <section className="card h-100"><div className="card-body">
    <h2 className="h4">{title}</h2>
    <p>{description}</p>
    {error ? <p role="alert">Unable to load {title.toLowerCase()}: {error}</p>
      : items === undefined ? <p role="status">Loading {title.toLowerCase()}...</p>
        : items.length === 0 ? <p>{emptyMessage}</p>
          : <ul>{items.map((item, index) => <li key={String(item._id ?? index)}>{renderItem(item)}</li>)}</ul>}
  </div></section>;
}
