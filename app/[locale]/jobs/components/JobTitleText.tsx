export interface JobTitleTextProps {
  /** e.g. "مهندس Backend أول (Senior Backend Engineer)". */
  title: string;
}

const TRAILING_PARENTHETICAL = /^(.*\S)\s+(\([^()]+\))$/;

/**
 * Isolates a trailing "(…)" in <bdi>, so in Arabic the English name keeps its own direction and its brackets stay
 * on the right sides even when the title wraps.
 */
export function JobTitleText({ title }: JobTitleTextProps) {
  const match = title.match(TRAILING_PARENTHETICAL);
  if (!match) return title;

  return (
    <>
      {match[1]} <bdi>{match[2]}</bdi>
    </>
  );
}
