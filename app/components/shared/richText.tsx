/** Break from sm up only; messages put a space before each <br> so words don't run together on phones. */
export const lineBreak = () => <br className="max-sm:hidden" />;

/** A break at every width. */
export const hardBreak = () => <br />;
