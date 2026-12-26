import { useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { run, suggest, type Suggestion } from '../lib/shell';

interface ShellProps {
  /** Called after the shell sends the visitor to another page. */
  onNavigate?: () => void;
  /** Show results over the page instead of in the flow. */
  floating?: boolean;
}

const QUICK = ['events', 'join', 'help'];

export const Shell: React.FC<ShellProps> = ({ onNavigate, floating }) => {
  const navigate = useNavigate();
  const id = useId();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<string[]>([]);
  const [active, setActive] = useState(-1);

  const matches = suggest(input);
  const showMatches = matches.length > 0;

  const go = (to: string) => {
    setInput('');
    setLines([]);
    setActive(-1);
    navigate(to);
    onNavigate?.();
  };

  const submit = async (value: string) => {
    const result = await run(value);
    if (result.to) return go(result.to);
    setInput('');
    setActive(-1);
    setLines(result.clear || !result.lines ? [] : [`> ${value.trim()}`, ...result.lines]);
  };

  const pick = (match: Suggestion) => go(match.to);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (showMatches && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      // -1 is the input itself, so the cycle has one extra stop.
      setActive((active + 1 + step + matches.length + 1) % (matches.length + 1) - 1);
    } else if (floating && e.key === 'Escape') {
      e.preventDefault();
      setInput('');
      setLines([]);
      setActive(-1);
    }
  };

  return (
    <div className={floating ? 'shell shell-floating' : 'shell'}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (active >= 0 && matches[active]) pick(matches[active]);
          else void submit(input);
        }}
      >
        <label className="shell-prompt">
          <span aria-hidden="true">&gt;</span>
          <input
            type="text"
            role="combobox"
            aria-label="Search the site or type a command"
            aria-expanded={showMatches}
            aria-controls={`${id}-list`}
            aria-activedescendant={active >= 0 ? `${id}-${active}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            placeholder="type a name, event, or help"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setActive(-1);
            }}
            onKeyDown={onKeyDown}
          />
        </label>
      </form>

      <div className="shell-quick">
        {QUICK.map((command) => (
          <button key={command} type="button" onClick={() => void submit(command)}>
            {command}
          </button>
        ))}
      </div>

      <div className="shell-panel" hidden={!showMatches && !lines.length}>
        <ul id={`${id}-list`} role="listbox" aria-label="Matches" hidden={!showMatches}>
          {matches.map((match, i) => (
            <li
              key={match.to + match.label}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(match)}
            >
              <span>{match.label}</span>
              <span className="shell-hint">{match.hint}</span>
            </li>
          ))}
        </ul>
        <div role="status" hidden={showMatches}>
          {lines.map((line, i) => (
            <div key={i} className={i === 0 ? 'shell-echo' : undefined}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
