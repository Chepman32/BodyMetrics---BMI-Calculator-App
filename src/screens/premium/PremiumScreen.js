import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedButton } from '../../components/animated/AnimatedButton';
import { AnimatedCard } from '../../components/animated/AnimatedCard';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { usePremiumStore } from '../../store/premiumStore';

const PREMIUM_FEATURES = [
  {
    icon: '📊',
    title: 'Unlimited History',
    description: 'Store all your BMI calculations forever',
  },
  {
    icon: '📈',
    title: 'Advanced Analytics',
    description: 'Detailed trend analysis and predictions',
  },
  {
    icon: '☁️',
    title: 'Cloud Backup',
    description: 'Sync your data across all devices',
  },
  {
    icon: '🎨',
    title: 'Custom Themes',
    description: 'Personalize with multiple themes and colors',
  },
  {
    icon: '📄',
    title: 'Export Reports',
    description: 'Generate PDF reports with charts',
  },
  {
    icon: '🚫',
    title: 'Ad-Free',
    description: 'Enjoy the app without any ads',
  },
];

const PRICING_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$4.99',
    period: 'month',
    savings: null,
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '$39.99',
    period: 'year',
    savings: 'Save 33%',
    recommended: true,
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: '$79.99',
    period: 'one-time',
    savings: 'Best Value',
  },
];

export const PremiumScreen = ({ navigation, isDarkMode = false }) => {
  const colors = isDarkMode ? DarkColors : LightColors;
  const [selectedPlan, setSelectedPlan] = useState('annual');

  const isPremium = usePremiumStore((state) => state.isPremium);
  const startPurchase = usePremiumStore((state) => state.startPurchase);
  const completePurchase = usePremiumStore((state) => state.completePurchase);
  const enablePremiumForTesting = usePremiumStore((state) => state.enablePremiumForTesting);

  const handlePurchase = async () => {
    startPurchase();

    // Simulate purchase flow
    // In a real app, this would integrate with React Native IAP
    setTimeout(async () => {
      // For demo/testing, automatically activate premium
      await enablePremiumForTesting();
      Alert.alert(
        'Success! 🎉',
        'Premium features unlocked!',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    }, 1500);
  };

  const handleRestore = () => {
    Alert.alert(
      'Restore Purchases',
      'No previous purchases found.',
      [{ text: 'OK' }]
    );
  };

  if (isPremium) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={['top']}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={{ fontSize: 24 }}>←</Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            Premium
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.premiumActiveContainer}>
          <Text style={{ fontSize: 64, marginBottom: Metrics.spacing.base }}>
            👑
          </Text>
          <Text style={[styles.premiumActiveTitle, { color: colors.textPrimary }]}>
            Premium Active
          </Text>
          <Text style={[styles.premiumActiveSubtitle, { color: colors.textSecondary }]}>
            You have access to all premium features
          </Text>

          <AnimatedButton
            title="Manage Subscription"
            onPress={() => {
              Alert.alert(
                'Manage Subscription',
                'Open App Store to manage your subscription'
              );
            }}
            variant="primary"
            size="large"
            style={styles.manageButton}
            isDarkMode={isDarkMode}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={{ fontSize: 24 }}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Premium
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.hero}>
          <Text style={{ fontSize: 64, marginBottom: Metrics.spacing.base }}>
            👑
          </Text>
          <Text style={[styles.heroTitle, { color: colors.textPrimary }]}>
            Upgrade to Premium
          </Text>
          <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
            Unlock all features and take full control of your health journey
          </Text>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          {PREMIUM_FEATURES.map((feature, index) => (
            <AnimatedCard
              key={index}
              style={styles.featureCard}
              isDarkMode={isDarkMode}
            >
              <View style={styles.featureContent}>
                <Text style={styles.featureIcon}>{feature.icon}</Text>
                <View style={styles.featureText}>
                  <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>
                    {feature.title}
                  </Text>
                  <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
                    {feature.description}
                  </Text>
                </View>
                <Text style={[styles.checkmark, { color: colors.success }]}>
                  ✓
                </Text>
              </View>
            </AnimatedCard>
          ))}
        </View>

        {/* Pricing Plans */}
        <View style={styles.pricingContainer}>
          <Text style={[styles.pricingTitle, { color: colors.textPrimary }]}>
            Choose Your Plan
          </Text>

          {PRICING_PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[
                styles.pricingCard,
                {
                  borderColor:
                    selectedPlan === plan.id ? colors.primary : colors.border,
                  borderWidth: selectedPlan === plan.id ? 2 : 1,
                  backgroundColor:
                    selectedPlan === plan.id
                      ? colors.primary + '10'
                      : colors.surface,
                },
              ]}
              onPress={() => setSelectedPlan(plan.id)}
            >
              {plan.recommended && (
                <View
                  style={[
                    styles.recommendedBadge,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Text style={styles.recommendedText}>RECOMMENDED</Text>
                </View>
              )}

              <View style={styles.pricingContent}>
                <View style={styles.pricingLeft}>
                  <Text style={[styles.pricingName, { color: colors.textPrimary }]}>
                    {plan.name}
                  </Text>
                  {plan.savings && (
                    <Text style={[styles.pricingSavings, { color: colors.success }]}>
                      {plan.savings}
                    </Text>
                  )}
                </View>

                <View style={styles.pricingRight}>
                  <Text style={[styles.pricingPrice, { color: colors.textPrimary }]}>
                    {plan.price}
                  </Text>
                  <Text style={[styles.pricingPeriod, { color: colors.textSecondary }]}>
                    /{plan.period}
                  </Text>
                </View>
              </View>

              {selectedPlan === plan.id && (
                <View
                  style={[
                    styles.selectedIndicator,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Text style={styles.selectedCheckmark}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Purchase Button */}
        <View style={styles.purchaseButtonContainer}>
          <AnimatedButton
            title="Subscribe Now"
            onPress={handlePurchase}
            variant="primary"
            size="large"
            fullWidth
            isDarkMode={isDarkMode}
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity onPress={handleRestore}>
            <Text style={[styles.footerLink, { color: colors.primary }]}>
              Restore Purchases
            </Text>
          </TouchableOpacity>

          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Subscriptions auto-renew unless canceled 24 hours before the end of
            the current period
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Metrics.screenPadding.horizontal,
    paddingVertical: Metrics.spacing.base,
  },
  backButton: {
    padding: Metrics.spacing.sm,
  },
  title: {
    ...Typography.h2,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Metrics.screenPadding.horizontal,
    paddingBottom: Metrics.spacing.xxxl,
  },
  hero: {
    alignItems: 'center',
    marginVertical: Metrics.spacing.xl,
  },
  heroTitle: {
    ...Typography.h1,
    fontWeight: '700',
    marginBottom: Metrics.spacing.sm,
    textAlign: 'center',
  },
  heroSubtitle: {
    ...Typography.bodyLarge,
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresContainer: {
    marginVertical: Metrics.spacing.base,
  },
  featureCard: {
    marginVertical: Metrics.spacing.xs,
  },
  featureContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 28,
    marginRight: Metrics.spacing.md,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    ...Typography.bodyLarge,
    fontWeight: '600',
    marginBottom: Metrics.spacing.xs,
  },
  featureDesc: {
    ...Typography.bodyMedium,
  },
  checkmark: {
    fontSize: 24,
    fontWeight: '700',
  },
  pricingContainer: {
    marginTop: Metrics.spacing.xl,
  },
  pricingTitle: {
    ...Typography.h3,
    fontWeight: '700',
    marginBottom: Metrics.spacing.base,
    textAlign: 'center',
  },
  pricingCard: {
    position: 'relative',
    borderRadius: Metrics.borderRadius.lg,
    padding: Metrics.spacing.base,
    marginVertical: Metrics.spacing.sm,
    overflow: 'hidden',
  },
  recommendedBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    paddingHorizontal: Metrics.spacing.md,
    paddingVertical: Metrics.spacing.xs,
    borderBottomLeftRadius: Metrics.borderRadius.md,
  },
  recommendedText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  pricingContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pricingLeft: {
    flex: 1,
  },
  pricingName: {
    ...Typography.h4,
    fontWeight: '700',
    marginBottom: Metrics.spacing.xs,
  },
  pricingSavings: {
    ...Typography.bodySmall,
    fontWeight: '600',
  },
  pricingRight: {
    alignItems: 'flex-end',
  },
  pricingPrice: {
    ...Typography.h3,
    fontWeight: '700',
  },
  pricingPeriod: {
    ...Typography.bodySmall,
  },
  selectedIndicator: {
    position: 'absolute',
    bottom: Metrics.spacing.base,
    right: Metrics.spacing.base,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCheckmark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  purchaseButtonContainer: {
    marginTop: Metrics.spacing.xl,
  },
  footer: {
    marginTop: Metrics.spacing.xl,
    alignItems: 'center',
  },
  footerLink: {
    ...Typography.bodyMedium,
    fontWeight: '600',
    marginBottom: Metrics.spacing.base,
  },
  footerText: {
    ...Typography.bodySmall,
    textAlign: 'center',
    lineHeight: 18,
  },
  premiumActiveContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Metrics.screenPadding.horizontal,
  },
  premiumActiveTitle: {
    ...Typography.h2,
    fontWeight: '700',
    marginBottom: Metrics.spacing.sm,
  },
  premiumActiveSubtitle: {
    ...Typography.bodyLarge,
    textAlign: 'center',
    marginBottom: Metrics.spacing.xl,
  },
  manageButton: {
    marginTop: Metrics.spacing.lg,
  },
});
