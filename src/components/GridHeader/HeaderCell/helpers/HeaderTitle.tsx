import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { useGridExtras } from '@/context/GridExtrasContext';
import { KEY_ENTER, KEY_ESCAPE } from '@constants/keyboard.const';
import { HEADER_CELL_CONTENT_CLASS } from '../HeaderCell.const';

const RENAME_LABEL = 'Rename column';

/** Header label, with an inline rename editor when `editableHeaders` is on. */
export function HeaderTitle({ columnId, content }: { columnId: string; content: ReactNode }): ReactNode {
  const { onRenameColumn } = useGridExtras();
  const [draft, setDraft] = useState<string | null>(null);

  const commit = () => {
    if (draft?.trim()) onRenameColumn?.(columnId, draft.trim());
    setDraft(null);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === KEY_ENTER) commit();
    if (event.key === KEY_ESCAPE) setDraft(null);
  };

  if (draft !== null) {
    return (
      <input
        autoFocus
        className="gt-header-rename-input"
        aria-label={RENAME_LABEL}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.stopPropagation()}
        onMouseDown={(event) => event.stopPropagation()}
      />
    );
  }

  return (
    <>
      <span className={HEADER_CELL_CONTENT_CLASS}>{content}</span>
      {onRenameColumn && (
        <button
          type="button"
          className="gt-header-rename"
          aria-label={RENAME_LABEL}
          title={RENAME_LABEL}
          onClick={(event) => {
            event.stopPropagation();
            setDraft(typeof content === 'string' ? content : columnId);
          }}
        >
          ✎
        </button>
      )}
    </>
  );
}
