import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedCard } from '../../components/animated/AnimatedCard';
import { LightColors, DarkColors, getBMICategoryColor } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { useBMIStore } from '../../store/bmiStore';
import { usePremiumStore } from '../../store/premiumStore';
import {
  formatBMI,
  formatCategoryName,
  formatBMIChange,
  formatRelativeTime,
} from '../../utils/formatters';
import {
  calculateMovingAverage,
  getTrendDirection,
  predictBMI,
  calculateBMIChange,
} from '../../utils/calculations';

export const InsightsScreen = ({ navigation, isDarkMode = false }) => {
  const colors = isDarkMode ? DarkColors : LightColors;
  const entries = useBMIStore((state) => state.entries);
  const isPremium = usePremiumStore((state) => state.isPremium);

  const [insights, setInsights] = useState(null);

  useEffect(() => {
    if (entries.length > 0) {
      generateInsights();
    }
  }, [entries]);

  const generateInsights = () => {
    const latest = entries[0];
    const previous = entries.length > 1 ? entries[1] : null;

    const trend = getTrendDirection(entries);
    const movingAverage = calculateMovingAverage(entries, 7);
    const prediction = predictBMI(entries, 30);
    const bmiChange = previous
      ? calculateBMIChange(latest.bmi, previous.bmi)
      : 0;

    setInsights({
      latest,
      previous,
      trend,
      movingAverage,
      prediction,
      bmiChange,
    });
  };

  const renderCurrentStatus = () => {
    if (!insights) return null;

    const { latest } = insights;
    const categoryColor = getBMICategoryColor(latest.category, isDarkMode);

    return (
      <AnimatedCard style={styles.statusCard} isDarkMode={isDarkMode}>
        <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
          Current Status
        </Text>

        <View style={styles.statusMain}>
          <View style={styles.statusBMI}>
            <Text style={[styles.statusBMIValue, { color: categoryColor }]}>
              {formatBMI(latest.bmi)}
            </Text>
            <Text style={[styles.statusLabel, { color: colors.textSecondary }]}>
              Current BMI
            </Text>
          </View>

          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: categoryColor + '20' },
            ]}
          >
            <Text style={[styles.categoryText, { color: categoryColor }]}>
              {formatCategoryName(latest.category)}
            </Text>
          </View>
        </View>

        {insights.previous && (
          <View style={styles.changeContainer}>
            <Text style={[styles.changeLabel, { color: colors.textSecondary }]}>
              Change from last measurement:
            </Text>
            <Text
              style={[
                styles.changeValue,
                {
                  color:
                    insights.bmiChange > 0
                      ? colors.warning
                      : insights.bmiChange < 0
                      ? colors.success
                      : colors.textSecondary,
                },
              ]}
            >
              {formatBMIChange(insights.bmiChange)}
            </Text>
          </View>
        )}

        <Text style={[styles.timestamp, { color: colors.textSecondary }]}>
          Last updated {formatRelativeTime(latest.timestamp)}
        </Text>
      </AnimatedCard>
    );
  };

  const renderTrendAnalysis = () => {
    if (!insights || entries.length < 3) return null;

    return (
      <AnimatedCard style={styles.card} isDarkMode={isDarkMode}>
        <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
          Trend Analysis
        </Text>

        <View style={styles.trendRow}>
          <View style={styles.trendItem}>
            <Text style={[styles.trendLabel, { color: colors.textSecondary }]}>
              7-Day Average
            </Text>
            <Text style={[styles.trendValue, { color: colors.textPrimary }]}>
              {insights.movingAverage
                ? formatBMI(insights.movingAverage)
                : '--'}
            </Text>
          </View>

          <View style={styles.trendItem}>
            <Text style={[styles.trendLabel, { color: colors.textSecondary }]}>
              Direction
            </Text>
            <Text style={[styles.trendValue, { color: colors.textPrimary }]}>
              {insights.trend === 'increasing'
                ? '↑ Rising'
                : insights.trend === 'decreasing'
                ? '↓ Falling'
                : '→ Stable'}
            </Text>
          </View>
        </View>

        <View style={styles.trendRow}>
          <View style={styles.trendItem}>
            <Text style={[styles.trendLabel, { color: colors.textSecondary }]}>
              Total Entries
            </Text>
            <Text style={[styles.trendValue, { color: colors.textPrimary }]}>
              {entries.length}
            </Text>
          </View>
        </View>
      </AnimatedCard>
    );
  };

  const renderPrediction = () => {
    if (!insights || !insights.prediction || !isPremium) return null;

    return (
      <AnimatedCard style={styles.card} isDarkMode={isDarkMode}>
        <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
          30-Day Prediction
        </Text>

        <Text style={[styles.predictionValue, { color: colors.primary }]}>
          {formatBMI(insights.prediction.bmi)}
        </Text>

        <Text style={[styles.predictionLabel, { color: colors.textSecondary }]}>
          Projected BMI
        </Text>

        <View style={styles.confidenceBar}>
          <View
            style={[
              styles.confidenceFill,
              {
                width: `${insights.prediction.confidence}%`,
                backgroundColor: colors.primary,
              },
            ]}
          />
        </View>

        <Text style={[styles.confidenceText, { color: colors.textSecondary }]}>
          {insights.prediction.confidence.toFixed(0)}% confidence
        </Text>
      </AnimatedCard>
    );
  };

  const renderRecommendations = () => {
    if (!insights) return null;

    const recommendations = getRecommendations(insights.latest.category);

    return (
      <AnimatedCard style={styles.card} isDarkMode={isDarkMode}>
        <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
          Recommendations
        </Text>

        {recommendations.map((rec, index) => (
          <View key={index} style={styles.recommendationItem}>
            <Text style={styles.recommendationIcon}>{rec.icon}</Text>
            <View style={styles.recommendationText}>
              <Text style={[styles.recommendationTitle, { color: colors.textPrimary }]}>
                {rec.title}
              </Text>
              <Text style={[styles.recommendationDesc, { color: colors.textSecondary }]}>
                {rec.description}
              </Text>
            </View>
          </View>
        ))}
      </AnimatedCard>
    );
  };

  const getRecommendations = (category) => {
    const baseRecommendations = [
      {
        icon: '💧',
        title: 'Stay Hydrated',
        description: 'Drink at least 8 glasses of water daily',
      },
      {
        icon: '🏃',
        title: 'Regular Exercise',
        description: 'Aim for 30 minutes of activity most days',
      },
      {
        icon: '😴',
        title: 'Quality Sleep',
        description: 'Get 7-9 hours of sleep each night',
      },
    ];

    return baseRecommendations;
  };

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
          Insights
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Content */}
      {entries.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={{ fontSize: 64, marginBottom: Metrics.spacing.base }}>
            💡
          </Text>
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
            No Insights Yet
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Start tracking your BMI to see insights
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {renderCurrentStatus()}
          {renderTrendAnalysis()}
          {renderPrediction()}
          {renderRecommendations()}
        </ScrollView>
      )}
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
    paddingBottom: Metrics.spacing.xl,
  },
  card: {
    marginVertical: Metrics.spacing.sm,
    padding: Metrics.spacing.lg,
  },
  statusCard: {
    marginVertical: Metrics.spacing.sm,
    padding: Metrics.spacing.lg,
  },
  cardTitle: {
    ...Typography.h4,
    fontWeight: '700',
    marginBottom: Metrics.spacing.base,
  },
  statusMain: {
    alignItems: 'center',
    marginBottom: Metrics.spacing.base,
  },
  statusBMI: {
    alignItems: 'center',
    marginBottom: Metrics.spacing.base,
  },
  statusBMIValue: {
    fontSize: 56,
    fontWeight: '700',
  },
  statusLabel: {
    ...Typography.bodyMedium,
  },
  categoryBadge: {
    paddingHorizontal: Metrics.spacing.lg,
    paddingVertical: Metrics.spacing.sm,
    borderRadius: Metrics.borderRadius.round,
  },
  categoryText: {
    ...Typography.bodyLarge,
    fontWeight: '700',
  },
  changeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: Metrics.spacing.base,
  },
  changeLabel: {
    ...Typography.bodyMedium,
  },
  changeValue: {
    ...Typography.h4,
    fontWeight: '700',
  },
  timestamp: {
    ...Typography.bodySmall,
    textAlign: 'center',
  },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: Metrics.spacing.sm,
  },
  trendItem: {
    flex: 1,
    alignItems: 'center',
  },
  trendLabel: {
    ...Typography.bodySmall,
    marginBottom: Metrics.spacing.xs,
  },
  trendValue: {
    ...Typography.h4,
    fontWeight: '700',
  },
  predictionValue: {
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: Metrics.spacing.base,
  },
  predictionLabel: {
    ...Typography.bodyMedium,
    textAlign: 'center',
    marginBottom: Metrics.spacing.base,
  },
  confidenceBar: {
    height: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: Metrics.spacing.base,
  },
  confidenceFill: {
    height: '100%',
  },
  confidenceText: {
    ...Typography.bodySmall,
    textAlign: 'center',
  },
  recommendationItem: {
    flexDirection: 'row',
    marginBottom: Metrics.spacing.base,
  },
  recommendationIcon: {
    fontSize: 24,
    marginRight: Metrics.spacing.md,
  },
  recommendationText: {
    flex: 1,
  },
  recommendationTitle: {
    ...Typography.bodyLarge,
    fontWeight: '600',
    marginBottom: Metrics.spacing.xs,
  },
  recommendationDesc: {
    ...Typography.bodyMedium,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Metrics.screenPadding.horizontal,
  },
  emptyTitle: {
    ...Typography.h3,
    fontWeight: '700',
    marginBottom: Metrics.spacing.sm,
  },
  emptySubtitle: {
    ...Typography.bodyMedium,
    textAlign: 'center',
  },
});
