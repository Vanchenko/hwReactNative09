import { StyleSheet } from 'react-native';
import type { AppTheme } from '../../theme/theme';

export const createStyles = (theme: AppTheme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 8,
    height: 188,
  },

  imageWrapper: {
    width: 128,
    height: 172,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
    position: 'relative',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  topBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: theme.colors.imageOverlay,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  topBadgeText: {
    color: theme.colors.textInverse,
    fontSize: 13,
    fontWeight: '600',
  },

  bottomMeta: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  bottomMetaText: {
    color: theme.colors.textInverse,
    fontSize: 14,
    fontWeight: '500',
  },

  bottomMetaDivider: {
    color: theme.colors.textInverse,
    fontSize: 14,
  },

  content: {
    flex: 1,
    paddingTop: 6,
    paddingRight: 44,
    paddingLeft: 6,
    justifyContent: 'flex-start',
    paddingBottom: 14,
  },

  title: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: 10,
  },

  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 19,
    marginRight: 10,
  },

  authorContent: {
    justifyContent: 'center',
    gap: 5,
    flexShrink: 1,
  },

  authorName: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSoft,
  },

  ratingBadge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.warning,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  ratingBadgeText: {
    color: theme.colors.warningText,
    fontSize: 14,
    fontWeight: '600',
  },

  description: {
    fontSize: 13,
    lineHeight: 19,
    color: theme.colors.textMuted,
    paddingRight: 4,
    flexShrink: 1,
    maxHeight: 76,
  },

  actionButton: {
    position: 'absolute',
    right: -9,
    bottom: 10,
    backgroundColor: theme.colors.surface,
    borderRadius: 7,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    padding: 4,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: theme.colors.border,
  },

  actionButtonInner: {
    width: 36,
    height: 36,
    borderRadius: 7,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
