import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Box, Button, Icon, Stack } from 'tgui-core/components';
import { classes } from 'tgui-core/react';

import { buttonRole } from './buttonSemantics';

export const GalleryLedger = (props: {
  expanded: boolean;
  children: ReactNode;
}) => (
  <div
    className={classes([
      'CharacterGallery__ledger',
      props.expanded && 'CharacterGallery__ledger--expanded',
    ])}
  >
    {props.children}
  </div>
);

export const GalleryLedgerPane = (props: ComponentPropsWithRef<'div'>) => (
  <div
    {...props}
    className="CharacterGallery__scroll CharacterGallery__workspace CharacterGallery__editor"
  />
);

export const GalleryLedgerDivider = (props: {
  label: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    className="CharacterGallery__ledgerDivider"
    aria-label={props.label}
    title={props.label}
    onClick={props.onClick}
  >
    <span className="CharacterGallery__ledgerDividerTab" aria-hidden="true">
      <Icon name="chevron-left" />
    </span>
  </button>
);

export const GalleryLedgerHeader = (props: {
  title: string;
  onClose?: () => void;
}) => (
  <Stack mb={1} align="center" justify="space-between">
    <Box bold>{props.title}</Box>
    {props.onClose && (
      <Stack.Item className="CharacterGallery__ledgerHeaderClose">
        <Button {...buttonRole} icon="arrow-left" onClick={props.onClose}>
          Back to Gallery
        </Button>
      </Stack.Item>
    )}
  </Stack>
);
