import { CollectionSection } from '../../components/CollectionSection';
import {
  ALL_PIECES_FILTER,
  buildFilterOptions,
  FILTER_SEARCH_PARAM,
  parsePieceFilter,
} from '../../lib/piece-filter';
import { getCatalogPieces, getAllTags } from '../../lib/pieces';

export default async function PiezasRoutePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const tags = await getAllTags();
  const filterOptions = buildFilterOptions(tags);
  const activeFilter = parsePieceFilter(params[FILTER_SEARCH_PARAM], tags);
  const pieces = await getCatalogPieces(
    activeFilter === ALL_PIECES_FILTER ? {} : { tagSlug: activeFilter }
  );

  return (
    <CollectionSection
      pieces={pieces}
      activeFilter={activeFilter}
      filterOptions={filterOptions}
      showFilters
      isStandalonePage
    />
  );
}
