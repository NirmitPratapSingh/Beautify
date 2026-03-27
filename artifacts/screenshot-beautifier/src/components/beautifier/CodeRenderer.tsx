import { useStore } from '@/store/use-store';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-yaml';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type CodeTheme = 'dark' | 'dracula' | 'nord' | 'github';

const THEME_CONFIG: Record<CodeTheme, {
  bg: string;
  text: string;
  titleBg: string;
  titleBorder: string;
  lineNum: string;
  keyword: string;
  string: string;
  comment: string;
  function: string;
  number: string;
  operator: string;
  punctuation: string;
  tag: string;
  attr: string;
}> = {
  dark: {
    bg: '#1e1e1e', text: '#d4d4d4', titleBg: '#2d2d2d', titleBorder: '#3c3c3c',
    lineNum: '#495057', keyword: '#569cd6', string: '#ce9178', comment: '#6a9955',
    function: '#dcdcaa', number: '#b5cea8', operator: '#d4d4d4', punctuation: '#d4d4d4',
    tag: '#4ec9b0', attr: '#92cdcb',
  },
  dracula: {
    bg: '#282a36', text: '#f8f8f2', titleBg: '#21222c', titleBorder: '#44475a',
    lineNum: '#6272a4', keyword: '#ff79c6', string: '#f1fa8c', comment: '#6272a4',
    function: '#50fa7b', number: '#bd93f9', operator: '#ff79c6', punctuation: '#f8f8f2',
    tag: '#ff79c6', attr: '#50fa7b',
  },
  nord: {
    bg: '#2e3440', text: '#d8dee9', titleBg: '#252a33', titleBorder: '#3b4252',
    lineNum: '#4c566a', keyword: '#81a1c1', string: '#a3be8c', comment: '#4c566a',
    function: '#88c0d0', number: '#b48ead', operator: '#81a1c1', punctuation: '#eceff4',
    tag: '#81a1c1', attr: '#88c0d0',
  },
  github: {
    bg: '#f6f8fa', text: '#24292f', titleBg: '#eaeef2', titleBorder: '#d0d7de',
    lineNum: '#8c959f', keyword: '#cf222e', string: '#0a3069', comment: '#6e7781',
    function: '#8250df', number: '#0550ae', operator: '#24292f', punctuation: '#24292f',
    tag: '#116329', attr: '#953800',
  },
};

function buildTokenStyle(tokenType: string, theme: CodeTheme): React.CSSProperties {
  const t = THEME_CONFIG[theme];
  const map: Record<string, string> = {
    keyword: t.keyword,
    'keyword control-flow': t.keyword,
    builtin: t.function,
    'class-name': t.function,
    function: t.function,
    string: t.string,
    'template-string': t.string,
    'template-punctuation': t.string,
    'string-interpolation': t.text,
    comment: t.comment,
    prolog: t.comment,
    doctype: t.comment,
    number: t.number,
    boolean: t.number,
    operator: t.operator,
    punctuation: t.punctuation,
    tag: t.tag,
    'attr-name': t.attr,
    'attr-value': t.string,
    'atrule': t.keyword,
    'rule': t.function,
    'selector': t.tag,
    'property': t.keyword,
    'unit': t.number,
    'important': t.keyword,
  };
  for (const key of Object.keys(map)) {
    if (tokenType.includes(key)) return { color: map[key] };
  }
  return { color: t.text };
}

function renderTokens(tokens: (string | Prism.Token)[], theme: CodeTheme): React.ReactNode[] {
  return tokens.map((token, i) => {
    if (typeof token === 'string') return <span key={i}>{token}</span>;
    const content = Array.isArray(token.content)
      ? renderTokens(token.content as (string | Prism.Token)[], theme)
      : typeof token.content === 'string'
        ? token.content
        : renderTokens([token.content] as (string | Prism.Token)[], theme);
    const style = buildTokenStyle(token.type, theme);
    return <span key={i} style={style}>{content}</span>;
  });
}

export function CodeRenderer() {
  const store = useStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [tokens, setTokens] = useState<React.ReactNode[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  const safeLang = Prism.languages[store.language] ? store.language : 'javascript';
  const theme = THEME_CONFIG[store.codeTheme];
  const lines = (store.code || '').split('\n');

  useEffect(() => {
    try {
      const tokenized = Prism.tokenize(store.code || '', Prism.languages[safeLang]);
      setTokens(renderTokens(tokenized, store.codeTheme));
    } catch {
      setTokens([<span key="0">{store.code}</span>]);
    }
  }, [store.code, safeLang, store.codeTheme]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newVal = store.code.substring(0, start) + '  ' + store.code.substring(end);
      store.setCode(newVal);
      setTimeout(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* Title bar */}
      {(store.windowControls || store.titleBar) && (
        <div
          className="flex items-center px-4 shrink-0"
          style={{
            backgroundColor: theme.titleBg,
            borderBottom: `1px solid ${theme.titleBorder}`,
            height: '40px',
          }}
        >
          {store.windowControls && (
            <div className="flex gap-1.5 mr-4">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ff5f57' }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#febc2e' }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#28c840' }} />
            </div>
          )}
          {store.titleBar && (
            <div
              className="flex-1 text-center text-xs font-medium"
              style={{
                color: theme.lineNum,
                marginLeft: store.windowControls ? '-80px' : '0',
                letterSpacing: '0.02em',
              }}
            >
              {store.titleBar}
            </div>
          )}
        </div>
      )}

      {/* Code area — portrait orientation renders fully, no scroll */}
      <div
        className="flex-1 relative"
        style={{
          fontFamily: "'JetBrains Mono', 'Fira Code', Menlo, Consolas, monospace",
          fontSize: '13px',
          lineHeight: '1.7',
          overflowY: store.orientation === 'portrait' ? 'visible' : 'auto',
          overflowX: store.orientation === 'portrait' ? 'visible' : 'auto',
        }}
      >
        <div className={store.orientation === 'portrait' ? 'flex w-full' : 'flex min-h-full'}>
          {/* Line numbers */}
          {store.lineNumbers && (
            <div
              className="select-none shrink-0 text-right py-4 px-3"
              style={{ color: theme.lineNum, borderRight: `1px solid ${theme.titleBorder}`, minWidth: '3rem' }}
            >
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          )}

          {/* Highlighted code + textarea overlay */}
          <div className="relative flex-1 py-4 pl-4 pr-4 min-h-full">
            {/* Syntax highlighted rendering */}
            <pre
              className={cn("m-0 p-0 whitespace-pre-wrap break-words pointer-events-none select-none", isEditing && "invisible")}
              aria-hidden
              style={{ color: theme.text, fontFamily: 'inherit', fontSize: 'inherit', lineHeight: 'inherit' }}
            >
              {tokens}
            </pre>

            {/* Editable textarea overlay */}
            <textarea
              ref={textareaRef}
              className={cn(
                "absolute inset-0 resize-none outline-none border-0 bg-transparent py-4 pl-4 pr-4 caret-white hide-on-export",
                !isEditing && "text-transparent"
              )}
              value={store.code}
              onChange={(e) => store.setCode(e.target.value)}
              onFocus={() => setIsEditing(true)}
              onBlur={() => setIsEditing(false)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              style={{
                fontFamily: 'inherit',
                fontSize: 'inherit',
                lineHeight: 'inherit',
                color: isEditing ? theme.text : 'transparent',
                caretColor: theme.keyword,
                WebkitTextFillColor: isEditing ? theme.text : 'transparent',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
