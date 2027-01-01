import { useState, type FormEvent, type ReactNode } from 'react';
import { Button, Input } from '@forgedevstack/bear';
import type { AskTableAnswer, AskTableColumn, AskTableConfig } from '@/types';
import { buildAskPrompt, sanitizeAskAnswer } from '@/utils/askTable.utils';
import {
  ASK_TABLE_BUSY,
  ASK_TABLE_BUTTON,
  ASK_TABLE_EMPTY,
  ASK_TABLE_FAILED,
  ASK_TABLE_PLACEHOLDER,
} from '@constants/askTable.const';

export interface AskTableProps {
  config: AskTableConfig;
  columns: AskTableColumn[];
  onAnswer: (answer: Required<AskTableAnswer>) => void;
}

export function AskTable({ config, columns, onAnswer }: AskTableProps): ReactNode {
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!question.trim() || busy) return;
    setBusy(true);
    setMessage('');
    try {
      const raw = await config.ask({ question, columns, prompt: buildAskPrompt(question, columns) });
      const answer = sanitizeAskAnswer(raw, columns);
      if (!answer.filters.length && !answer.sorting.length && !answer.globalFilter) {
        setMessage(ASK_TABLE_EMPTY);
      } else {
        onAnswer(answer);
      }
    } catch {
      setMessage(ASK_TABLE_FAILED);
    } finally {
      setBusy(false);
    }
  };

  const placeholder = config.placeholder ?? ASK_TABLE_PLACEHOLDER;

  return (
    <form className="gt-ask" onSubmit={submit}>
      <Input size="sm" value={question} placeholder={placeholder} aria-label={placeholder} onChange={(e) => setQuestion(e.target.value)} />
      <Button type="submit" size="sm" variant="outline" disabled={busy}>
        {busy ? ASK_TABLE_BUSY : ASK_TABLE_BUTTON}
      </Button>
      {message && <span className="gt-ask-error" role="alert">{message}</span>}
    </form>
  );
}
