import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ColorContext';
import { OrderItem, useOrders } from '../../context/OrderContext'; // ⬅️ IMPORTED CONTEXT

const Order = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  
  // ⬅️ HOOKED UP TO GLOBAL STATE
  const { orders } = useOrders(); 
  
  // State to toggle between 'active' and 'past' tabs
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');

  // Filter REAL orders based on the selected tab
  const displayedOrders = orders.filter((order: OrderItem) => order.type === activeTab);

  // Helper function to render the correct color for the status badge
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Preparing': return theme.secondary; // Orange
      case 'Delivering': return theme.primary; // Chili Red
      case 'Delivered': return theme.success; // Green
      case 'Cancelled': return theme.danger; // Deep Red
      default: return theme.textSecondary;
    }
  };

  const renderOrderCard = ({ item, index }: { item: OrderItem, index: number }) => {
    const statusColor = getStatusColor(item.status);

    return (
      // 🚀 Added staggered entrance animation based on list index
      <Animated.View 
        entering={FadeInDown.delay(index * 100).duration(400).springify()}
        style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
      >
        {/* Card Header: ID and Status */}
        <View style={styles.cardHeader}>
          <Text style={[styles.orderId, { color: theme.text }]}>{item.id}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '15', borderColor: statusColor + '30' }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{item.status}</Text>
          </View>
        </View>

        {/* Card Body: Date and Items */}
        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={16} color={theme.textSecondary} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>{item.date}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="fast-food-outline" size={16} color={theme.textSecondary} />
            <Text style={[styles.infoText, { color: theme.textSecondary }]} numberOfLines={2}>
              {item.items}
            </Text>
          </View>
        </View>

        {/* Card Footer: Total and Action Button */}
        <View style={[styles.cardFooter, { borderTopColor: theme.border }]}>
          <View>
            <Text style={[styles.totalLabel, { color: theme.textSecondary }]}>Total</Text>
            <Text style={[styles.totalAmount, { color: theme.text }]}>${item.total.toFixed(2)}</Text>
          </View>
          
          <TouchableOpacity 
            style={[
              styles.actionButton, 
              { backgroundColor: activeTab === 'active' ? theme.primary : theme.background, borderColor: theme.border }
            ]}
          >
            <Text style={[
              styles.actionButtonText, 
              { color: activeTab === 'active' ? '#ffffff' : theme.text }
            ]}>
              {activeTab === 'active' ? 'Track Order' : 'Reorder'}
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>My Orders</Text>

        {/* Custom Segmented Control (Tabs) */}
        <View style={[styles.tabContainer, { backgroundColor: theme.card }]}>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'active' && { backgroundColor: theme.primary }]}
            onPress={() => setActiveTab('active')}
          >
            <Text style={[styles.tabText, { color: activeTab === 'active' ? '#fff' : theme.textSecondary }]}>
              Active Orders
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'past' && { backgroundColor: theme.primary }]}
            onPress={() => setActiveTab('past')}
          >
            <Text style={[styles.tabText, { color: activeTab === 'past' ? '#fff' : theme.textSecondary }]}>
              Past Orders
            </Text>
          </TouchableOpacity>
        </View>

        {/* Orders List */}
        {displayedOrders.length === 0 ? (
          <Animated.View entering={FadeInDown.duration(400)} style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={80} color={theme.border} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No {activeTab} orders found.
            </Text>
          </Animated.View>
        ) : (
          <FlatList
            data={displayedOrders}
            keyExtractor={(item) => item.id}
            renderItem={renderOrderCard}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

// --- DYNAMIC STYLES ---
const createStyles = (theme: any) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.background,
  },
  container: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900', // FeastFlow typography
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 14,
    padding: 4,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
      },
      android: { elevation: 2 },
      web: { boxShadow: '0px 2px 4px rgba(0,0,0,0.03)' }
    }),
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    // CRITICAL: Clear the floating tab bar
    paddingBottom: Platform.OS === 'ios' ? 110 : 95, 
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 15,
    fontWeight: '600',
  },
  card: {
    borderRadius: 20, // Modern large radius
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
      },
      android: { elevation: 2 },
      web: { boxShadow: '0px 4px 12px rgba(0,0,0,0.04)' }
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  orderId: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  cardBody: {
    marginBottom: 16,
    gap: 8, // Modern flex gap
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start', // Align to top in case items list is long
  },
  infoText: {
    fontSize: 14,
    marginLeft: 10,
    fontWeight: '500',
    flex: 1,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 16,
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  actionButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '800',
  },
});

export default Order;