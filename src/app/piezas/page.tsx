import { CollectionSection } from '../../components/CollectionSection';
import { FILTER_SEARCH_PARAM, parsePieceFilter } from '../../lib/piece-filter';
import { getPublishedPieces } from '../../lib/pieces';

export default async function PiezasRoutePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawFilter = params[FILTER_SEARCH_PARAM];
  const activeFilter = parsePieceFilter(rawFilter);
  const pieces = await getPublishedPieces(activeFilter === 'all' ? {} : { tag: activeFilter });

  return (
    <CollectionSection
      pieces={pieces}
      activeFilter={activeFilter}
      showFilters
      isStandalonePage
    />
  );
}
