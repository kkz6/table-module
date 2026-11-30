import type { TableResource, TableState } from './types';

/** Only hide collection controls when they cannot recover any existing records. */
export function isEmptyCollection<T extends object>(
    resource: Pick<TableResource<T>, 'results' | 'hasRecords' | 'pagination' | 'emptyState'>,
    state: TableState,
): boolean {
    if (resource.results.data.length || state.search?.trim() || Object.values(state.filters).some((filter) => filter.enabled)) return false;
    if ((state.page ?? 1) > 1 || state.cursor) return false;
    if (resource.hasRecords !== undefined) return !resource.hasRecords;
    return !resource.pagination || !!resource.emptyState;
}
