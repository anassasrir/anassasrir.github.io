/**
 * Data texts mark their bold parts with **…** and their code with `…`.
 * Pages render the parts themselves, so their scoped styles still reach <strong> and <code>.
 */
export interface RichPart {
  kind: 'text' | 'strong' | 'code';
  text: string;
}

export const richParts = (text: string): RichPart[] =>
  text
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('**')
        ? { kind: 'strong', text: part.slice(2, -2) }
        : part.startsWith('`')
          ? { kind: 'code', text: part.slice(1, -1) }
          : { kind: 'text', text: part },
    );
