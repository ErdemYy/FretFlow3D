import type { CatalogItem, CatalogRights, RightsGrant } from './types';

const worldwide = ['Worldwide'];
const notIncluded: RightsGrant = {
  status: 'pending', owner: 'No recording bundled', licenseReference: 'not-included', territories: [], expiresAt: null,
};

export const FRETFLOW_ORIGINAL_RIGHTS: CatalogRights = {
  composition: { status: 'original', owner: 'FretFlow 3D', licenseReference: 'FretFlow original curriculum', territories: worldwide, expiresAt: null },
  arrangement: { status: 'original', owner: 'FretFlow 3D', licenseReference: 'FretFlow original educational arrangement', territories: worldwide, expiresAt: null },
  recording: notIncluded,
  reviewedAt: '2026-10-22',
  notes: 'No third-party composition, arrangement, recording, lyrics, or artwork is bundled.',
};

const cleared = (status: RightsGrant['status']) => status === 'original' || status === 'public-domain' || status === 'licensed';

export function getPublicationIssues(item: CatalogItem): string[] {
  const issues: string[] = [];
  if (item.publicationState !== 'published') return issues;
  if (!cleared(item.rights.composition.status)) issues.push('composition rights are not cleared');
  if (!cleared(item.rights.arrangement.status)) issues.push('arrangement rights are not cleared');
  if (!item.rights.composition.territories.length || !item.rights.arrangement.territories.length) issues.push('licensed territories are missing');
  if (!item.availableContent.includes('tab') || !item.availableContent.includes('timeline')) issues.push('published playable content requires TAB and timeline data');
  if (item.availableContent.includes('recording') && !cleared(item.rights.recording.status)) issues.push('recording rights are not cleared');
  return issues;
}

export function isPlayableCatalogItem(item: CatalogItem) {
  return item.publicationState === 'published' && item.availableContent.includes('timeline') && getPublicationIssues(item).length === 0;
}

export interface LicensingBacklogItem {
  id: string;
  title: string;
  artist: string;
  composers: string[];
  rightsOwner: string | null;
  licenseReference: string | null;
  licensedTerritories: string[];
  licenseExpiry: string | null;
  requestedContent: ('tab' | 'recording')[];
  publicationState: 'pending-rights';
}

// Internal only. These records are intentionally not exported through catalogItems.
export const licensingBacklog: LicensingBacklogItem[] = [];
