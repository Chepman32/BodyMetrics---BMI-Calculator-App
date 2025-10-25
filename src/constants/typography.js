import { Platform } from 'react-native';

export const FontFamily = {
  regular: Platform.select({
    ios: 'System',
    android: 'Roboto',
  }),
  medium: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
  }),
  semiBold: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
  }),
  bold: Platform.select({
    ios: 'System',
    android: 'Roboto-Bold',
  }),
  rounded: Platform.select({
    ios: 'System',
    android: 'Roboto',
  }),
};

export const FontSize = {
  h1: 34,
  h2: 28,
  h3: 22,
  h4: 18,
  bodyLarge: 17,
  bodyMedium: 15,
  bodySmall: 13,
  caption: 11,
};

export const FontWeight = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
};

export const Typography = {
  h1: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.h1,
    fontWeight: FontWeight.bold,
    lineHeight: 41,
  },
  h2: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.h2,
    fontWeight: FontWeight.semiBold,
    lineHeight: 34,
  },
  h3: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.h3,
    fontWeight: FontWeight.semiBold,
    lineHeight: 28,
  },
  h4: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.h4,
    fontWeight: FontWeight.medium,
    lineHeight: 23,
  },
  bodyLarge: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.bodyLarge,
    fontWeight: FontWeight.regular,
    lineHeight: 22,
  },
  bodyMedium: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.bodyMedium,
    fontWeight: FontWeight.regular,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.bodySmall,
    fontWeight: FontWeight.regular,
    lineHeight: 18,
  },
  caption: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.caption,
    fontWeight: FontWeight.regular,
    lineHeight: 13,
  },
  number: {
    fontFamily: FontFamily.rounded,
    fontWeight: FontWeight.bold,
  },
};
