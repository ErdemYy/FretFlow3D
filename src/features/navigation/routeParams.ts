export type RouteParam = string | string[] | undefined;

export type ParsedRouteId =
  | { status: 'missing'; id: null }
  | { status: 'invalid'; id: null }
  | { status: 'valid'; id: string };

const ROUTE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function parseRouteId(value: RouteParam, maximumLength = 80): ParsedRouteId {
  if (value === undefined) return { status: 'missing', id: null };
  if (Array.isArray(value) || value.length === 0 || value.length > maximumLength || !ROUTE_ID.test(value)) {
    return { status: 'invalid', id: null };
  }
  return { status: 'valid', id: value };
}

export function resolveKnownRouteId(value: RouteParam, knownIds: ReadonlySet<string>) {
  const parsed = parseRouteId(value);
  if (parsed.status !== 'valid') return parsed;
  return knownIds.has(parsed.id) ? parsed : { status: 'invalid' as const, id: null };
}
