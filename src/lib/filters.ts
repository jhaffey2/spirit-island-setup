import type {
  ExpansionId,
} from '../types/game';

export function hasRequiredExpansions(
  required: ExpansionId[],
  ownedExpansions: ExpansionId[],
): boolean {
  return required.every((expansion) => ownedExpansions.includes(expansion));
}

export function normalizeOwnedExpansions(ownedExpansions: ExpansionId[]): ExpansionId[] {
  const normalized = new Set<ExpansionId>(ownedExpansions);
  normalized.add('base');
  return [...normalized];
}
