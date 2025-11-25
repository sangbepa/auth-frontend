import 'server-only';

const apiBaseUrl = process.env.SUBDOMAIN_API_BASE_URL?.replace(/\/$/, '');
const useMockStore = !apiBaseUrl;

export function isValidIcon(str: string) {
  if (str.length > 10) {
    return false;
  }

  try {
    const emojiPattern = /[\p{Emoji}]/u;
    if (emojiPattern.test(str)) {
      return true;
    }
  } catch (error) {
    console.warn(
      'Emoji regex validation failed, using fallback validation',
      error
    );
  }

  return str.length >= 1 && str.length <= 10;
}

export type SubdomainData = {
  emoji: string;
  createdAt: number;
};

export type SubdomainRecord = {
  subdomain: string;
} & SubdomainData;

type SubdomainListResponse =
  | SubdomainRecord[]
  | {
      subdomains: SubdomainRecord[];
    };

type CreatePayload = {
  subdomain: string;
  emoji: string;
};

declare global {
  // eslint-disable-next-line no-var
  var __mockSubdomainStore: Map<string, SubdomainData> | undefined;
}

function ensureMockStore() {
  if (!global.__mockSubdomainStore) {
    const seed = new Map<string, SubdomainData>([
      [
        'acme',
        {
          emoji: '🚀',
          createdAt: Date.now() - 1000 * 60 * 60 * 24
        }
      ],
      [
        'zen',
        {
          emoji: '🧘',
          createdAt: Date.now() - 1000 * 60 * 60 * 6
        }
      ]
    ]);
    global.__mockSubdomainStore = seed;
  }

  return global.__mockSubdomainStore;
}

function normalizeUrl(path: string) {
  if (!apiBaseUrl) {
    throw new Error('SUBDOMAIN_API_BASE_URL is not configured.');
  }

  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${apiBaseUrl}${suffix}`;
}

async function fetchFromSpring<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(normalizeUrl(path), {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers as HeadersInit)
    },
    cache: 'no-store'
  });

  if (response.status === 404) {
    return null as T;
  }

  if (!response.ok) {
    throw new Error(
      `Subdomain API error (${response.status} ${response.statusText})`
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export async function getSubdomainData(subdomain: string) {
  const sanitizedSubdomain = subdomain.toLowerCase().replace(/[^a-z0-9-]/g, '');

  if (useMockStore) {
    const store = ensureMockStore();
    return store.get(sanitizedSubdomain) ?? null;
  }

  return fetchFromSpring<SubdomainData | null>(
    `/subdomains/${sanitizedSubdomain}`
  );
}

export async function getAllSubdomains() {
  if (useMockStore) {
    const store = ensureMockStore();
    return Array.from(store.entries()).map(([subdomain, data]) => ({
      subdomain,
      ...data
    }));
  }

  const payload = await fetchFromSpring<SubdomainListResponse>('/subdomains');
  if (Array.isArray(payload)) {
    return payload;
  }

  return payload?.subdomains ?? [];
}

export async function createSubdomainRecord(subdomain: string, emoji: string) {
  const sanitizedSubdomain = subdomain.toLowerCase().replace(/[^a-z0-9-]/g, '');

  if (useMockStore) {
    const store = ensureMockStore();
    if (store.has(sanitizedSubdomain)) {
      throw new Error('This subdomain is already taken');
    }

    const record = {
      emoji,
      createdAt: Date.now()
    };

    store.set(sanitizedSubdomain, record);
    return { subdomain: sanitizedSubdomain, ...record };
  }

  return fetchFromSpring<SubdomainRecord>('/subdomains', {
    method: 'POST',
    body: JSON.stringify({ subdomain: sanitizedSubdomain, emoji } satisfies CreatePayload)
  });
}

export async function deleteSubdomainRecord(subdomain: string) {
  const sanitizedSubdomain = subdomain.toLowerCase().replace(/[^a-z0-9-]/g, '');

  if (useMockStore) {
    const store = ensureMockStore();
    store.delete(sanitizedSubdomain);
    return;
  }

  await fetchFromSpring<void>(`/subdomains/${sanitizedSubdomain}`, {
    method: 'DELETE'
  });
}
