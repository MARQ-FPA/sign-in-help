import { useEffect, useRef, useState } from 'react';
import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Box, Button, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { ORGANIZATION_ID } from '../../config';

/** Select the text so a long-press "Copy" works when the clipboard API is not allowed. */
function selectText(node: HTMLElement) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

export function OrgIdField({ dense = false }: { dense?: boolean }) {
  const [copied, setCopied] = useState(false);
  const valueRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ORGANIZATION_ID);
      setCopied(true);
    } catch {
      if (valueRef.current) selectText(valueRef.current);
    }
  };

  return (
    <Stack
      direction="row"
      sx={(t) => ({
        alignItems: 'center',
        gap: 1.5,
        p: dense ? 1 : 1.5,
        pl: 2,
        borderRadius: 2,
        bgcolor: alpha(t.palette.secondary.main, 0.06),
        ...t.applyStyles('dark', { bgcolor: 'rgba(255,255,255,0.06)' }),
      })}
    >
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography variant="overline" component="p" sx={{ color: 'text.secondary' }}>
          Organization ID
        </Typography>
        <Typography
          ref={valueRef}
          component="p"
          sx={{
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
            fontSize: dense ? '1.05rem' : '1.25rem',
            fontWeight: 600,
            letterSpacing: '0.02em',
            color: 'text.primary',
            userSelect: 'all',
          }}
        >
          {ORGANIZATION_ID}
        </Typography>
      </Box>
      <Button
        onClick={copy}
        variant="outlined"
        color={copied ? 'success' : 'secondary'}
        startIcon={copied ? <CheckIcon /> : <ContentCopyIcon />}
        aria-label={copied ? 'Organization ID copied' : `Copy Organization ID ${ORGANIZATION_ID}`}
        aria-live="polite"
        sx={{ flexShrink: 0 }}
      >
        {copied ? 'Copied' : 'Copy'}
      </Button>
    </Stack>
  );
}
