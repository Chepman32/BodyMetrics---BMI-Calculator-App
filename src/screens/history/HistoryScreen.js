import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedCard } from '../../components/animated/AnimatedCard';
import { LightColors, DarkColors, getBMICategoryColor } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { useBMIStore } from '../../store/bmiStore';
import { formatDateTime, formatBMI, formatCategoryName } from '../../utils/formatters';

export const HistoryScreen = ({ navigation, isDarkMode = false }) => {
  const colors = isDarkMode ? DarkColors : LightColors;
  const entries = useBMIStore((state) => state.entries);
  const deleteEntry = useBMIStore((state) => state.deleteEntry);
  const loadEntries = useBMIStore((state) => state.loadEntries);

  const [viewMode, setViewMode] = useState('timeline'); // 'timeline', 'chart', 'list'

  useEffect(() => {
    loadEntries();
  }, []);

  const renderEntry = ({ item, index }) => {
    const categoryColor = getBMICategoryColor(item.category, isDarkMode);

    return (
      <AnimatedCard
        key={item.id}
        style={styles.entryCard}
        isDarkMode={isDarkMode}
        onPress={() => {
          // Navigate to entry details or show modal
        }}
      >
        <View style={styles.entryContent}>
          {/* Date */}
          <View style={styles.entryHeader}>
            <Text style={[styles.entryDate, { color: colors.textSecondary }]}>
              {formatDateTime(item.timestamp)}
            </Text>
            {index === 0 && (
              <View style={[styles.latestBadge, { backgroundColor: colors.primary + '20' }]}>
                <Text style={[styles.latestText, { color: colors.primary }]}>
                  Latest
                </Text>
              </View>
            )}
          </View>

          {/* BMI Value and Category */}
          <View style={styles.entryMain}>
            <View style={styles.bmiSection}>
              <Text style={[styles.entryBMI, { color: categoryColor }]}>
                {formatBMI(item.bmi)}
              </Text>
              <Text style={[styles.bmiLabel, { color: colors.textSecondary }]}>
                BMI
              </Text>
            </View>

            <View style={styles.detailsSection}>
              <View
                style={[
                  styles.categoryBadge,
                  { backgroundColor: categoryColor + '20' },
                ]}
              >
                <Text style={[styles.categoryText, { color: categoryColor }]}>
                  {formatCategoryName(item.category)}
                </Text>
              </View>

              <View style={styles.measurements}>
                <Text style={[styles.measurementText, { color: colors.textSecondary }]}>
                  {item.weight.toFixed(1)} {item.weightUnit} • {item.height.toFixed(0)}{' '}
                  {item.heightUnit}
                </Text>
              </View>
            </View>
          </View>

          {/* Trend indicator */}
          {index > 0 && entries[index - 1] && (
            <View style={styles.trendContainer}>
              {renderTrendIndicator(item.bmi, entries[index - 1].bmi, colors)}
            </View>
          )}
        </View>
      </AnimatedCard>
    );
  };

  const renderTrendIndicator = (currentBMI, previousBMI, colors) => {
    const diff = currentBMI - previousBMI;
    const isIncrease = diff > 0;
    const arrow = isIncrease ? '↑' : diff < 0 ? '↓' : '→';
    const color = isIncrease ? colors.warning : diff < 0 ? colors.success : colors.textSecondary;

    return (
      <View style={styles.trend}>
        <Text style={[styles.trendArrow, { color }]}>{arrow}</Text>
        <Text style={[styles.trendText, { color }]}>
          {diff > 0 ? '+' : ''}
          {diff.toFixed(1)} from previous
        </Text>
      </View>
    );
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
          History
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* View Mode Switcher */}
      <View style={styles.viewSwitcher}>
        {['timeline', 'chart', 'list'].map((mode) => (
          <TouchableOpacity
            key={mode}
            style={[
              styles.viewButton,
              viewMode === mode && {
                backgroundColor: colors.primary,
              },
            ]}
            onPress={() => setViewMode(mode)}
          >
            <Text
              style={[
                styles.viewButtonText,
                {
                  color:
                    viewMode === mode
                      ? '#FFFFFF'
                      : colors.textSecondary,
                },
              ]}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      {entries.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={{ fontSize: 64, marginBottom: Metrics.spacing.base }}>
            📊
          </Text>
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
            No History Yet
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Calculate your first BMI to start tracking
          </Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          renderItem={renderEntry}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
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
  viewSwitcher: {
    flexDirection: 'row',
    paddingHorizontal: Metrics.screenPadding.horizontal,
    marginBottom: Metrics.spacing.base,
  },
  viewButton: {
    flex: 1,
    paddingVertical: Metrics.spacing.sm,
    paddingHorizontal: Metrics.spacing.md,
    borderRadius: Metrics.borderRadius.md,
    marginHorizontal: Metrics.spacing.xs,
    alignItems: 'center',
  },
  viewButtonText: {
    ...Typography.bodyMedium,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: Metrics.screenPadding.horizontal,
    paddingBottom: Metrics.spacing.xl,
  },
  entryCard: {
    marginVertical: Metrics.spacing.sm,
  },
  entryContent: {
    padding: Metrics.spacing.base,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Metrics.spacing.md,
  },
  entryDate: {
    ...Typography.bodySmall,
  },
  latestBadge: {
    paddingHorizontal: Metrics.spacing.md,
    paddingVertical: Metrics.spacing.xs,
    borderRadius: Metrics.borderRadius.sm,
  },
  latestText: {
    ...Typography.bodySmall,
    fontWeight: '600',
  },
  entryMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Metrics.spacing.sm,
  },
  bmiSection: {
    alignItems: 'center',
    marginRight: Metrics.spacing.lg,
  },
  entryBMI: {
    fontSize: 36,
    fontWeight: '700',
  },
  bmiLabel: {
    ...Typography.bodySmall,
  },
  detailsSection: {
    flex: 1,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Metrics.spacing.md,
    paddingVertical: Metrics.spacing.xs,
    borderRadius: Metrics.borderRadius.sm,
    marginBottom: Metrics.spacing.sm,
  },
  categoryText: {
    ...Typography.bodyMedium,
    fontWeight: '600',
  },
  measurements: {
    marginTop: Metrics.spacing.xs,
  },
  measurementText: {
    ...Typography.bodySmall,
  },
  trendContainer: {
    marginTop: Metrics.spacing.sm,
    paddingTop: Metrics.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  trend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendArrow: {
    fontSize: 18,
    marginRight: Metrics.spacing.xs,
  },
  trendText: {
    ...Typography.bodySmall,
    fontWeight: '600',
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
