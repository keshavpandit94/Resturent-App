import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeInRight,
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import FeaturedCard from '../../components/FeaturedCard';
import MenuCard from '../../components/MenuCard';
import { useTheme } from '../../context/ColorContext';

const { width: screenWidth } = Dimensions.get('window');
const SCREEN_PADDING = 20;
const GRID_GUTTER = 15;
const GRID_CARD_WIDTH = (screenWidth - (SCREEN_PADDING * 2) - GRID_GUTTER) / 2;

const BANNERS = [
  { id: 'b1', title: '🔥 50% OFF', subtitle: 'On your first 3 orders', color: '#FF6B35' },
  { id: 'b2', title: '🚚 Free Delivery', subtitle: 'Lucknow special today', color: '#4CC9F0' },
  { id: 'b3', title: '🥤 BOGO Drinks', subtitle: 'Happy hour 4PM-7PM', color: '#7209B7' },
];

const FEATURED_MENU = [
  { id: 'm1', name: 'Cheeseburger', price: 12.99, description: 'Delicious cheeseburger', imageUri: 'https://via.placeholder.com/150' },
  { id: 'm2', name: 'Fries', price: 3.99, description: 'Crispy golden fries', imageUri: 'https://via.placeholder.com/150' },
  { id: 'm3', name: 'Shake', price: 6.5, description: 'Creamy milkshake', imageUri: 'https://via.placeholder.com/150' },
  { id: 'm4', name: 'Wrap', price: 9.5, description: 'Fresh wrap sandwich', imageUri: 'https://via.placeholder.com/150' },
];

// --- 3D Interactive Component Wrapper ---
const ThreeDCard = ({ children, style }: any) => {
  const scale = useSharedValue(1);
  const rotateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { scale: scale.value },
      { rotateX: `${rotateX.value}deg` }
    ],
  }));

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() => {
        scale.value = withSpring(0.95);
        rotateX.value = withSpring(10);
      }}
      onPressOut={() => {
        scale.value = withSpring(1);
        rotateX.value = withSpring(0);
      }}
    >
      <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
    </TouchableOpacity>
  );
};

const Home = () => {
  const { theme } = useTheme();
  const router = useRouter();
  const styles = createStyles(theme);
  const [filterVisible, setFilterVisible] = useState(false);
  const bannerRef = useRef<FlatList>(null);
  const bannerIndex = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      bannerIndex.current = (bannerIndex.current + 1) % BANNERS.length;
      bannerRef.current?.scrollToIndex({ index: bannerIndex.current, animated: true });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Modern Header */}
        <Animated.View entering={FadeInDown.duration(600).springify()} style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hey Kunal 👋</Text>
            <View style={styles.locationPill}>
              <Ionicons name="location" size={12} color={theme.primary} />
              <Text style={styles.locationText}>Lucknow, IN</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.avatarBtn}>
            <View style={[styles.avatarCircle, { backgroundColor: theme.primary }]}>
              <Text style={styles.avatarLetter}>K</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* 3D Search Section */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.searchRow}>
          <View style={[styles.searchBar, styles.glassEffect]}>
            <Ionicons name="search-outline" size={20} color={theme.textSecondary} />
            <Text style={styles.searchText}>Craving something?</Text>
          </View>
          <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
            <Ionicons name="options-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </Animated.View>

        {/* Depth-Enhanced Banners */}
        <Animated.View entering={FadeInRight.delay(300)}>
          <FlatList
            ref={bannerRef}
            data={BANNERS}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={screenWidth - (SCREEN_PADDING * 2) + 15}
            decelerationRate="fast"
            contentContainerStyle={styles.bannerListContent}
            renderItem={({ item }) => (
              <View style={[styles.bannerCard, { backgroundColor: item.color }]}>
                <View style={styles.bannerContent}>
                  <Text style={styles.bannerTitle}>{item.title}</Text>
                  <Text style={styles.bannerSub}>{item.subtitle}</Text>
                  <TouchableOpacity style={styles.bannerBtn}>
                    <Text style={[styles.bannerBtnText, { color: item.color }]}>Claim Now</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.bannerBgEmoji}>🍔</Text>
              </View>
            )}
          />
        </Animated.View>

        {/* Deals Section */}
        <Text style={styles.sectionHeader}>🔥 Exclusive Deals</Text>
        <View style={styles.dealsGrid}>
          <ThreeDCard style={styles.dealWrapper}>
            <FeaturedCard title="Burger Mania" cardWidth={GRID_CARD_WIDTH} />
          </ThreeDCard>
          <ThreeDCard style={styles.dealWrapper}>
            <FeaturedCard title="Free Delivery" cardWidth={GRID_CARD_WIDTH} />
          </ThreeDCard>
        </View>

        {/* Popular Grid with Staggered 3D entrance */}
        <Text style={styles.sectionHeader}>🍽️ Popular Near You</Text>
        <View style={styles.popularGrid}>
          {FEATURED_MENU.map((item, index) => (
            <Animated.View 
              key={item.id} 
              entering={FadeInDown.delay(500 + index * 100).springify()}
              style={{ width: GRID_CARD_WIDTH, marginBottom: GRID_GUTTER }}
            >
              <ThreeDCard>
                <MenuCard item={item} />
              </ThreeDCard>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      {/* Modern Filter Sheet */}
      <Modal visible={filterVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <Animated.View entering={FadeInDown} style={styles.bottomSheet}>
            <View style={styles.dragHandle} />
            <Text style={styles.sheetTitle}>Filters</Text>
            {['Rating 4.5+', 'Fastest Delivery', 'Under $20'].map((label, i) => (
              <TouchableOpacity key={i} style={styles.filterOption}>
                <Text style={{ color: theme.text, fontSize: 16 }}>{label}</Text>
                <Ionicons name="add-circle-outline" size={24} color={theme.primary} />
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.applyBtn} onPress={() => setFilterVisible(false)}>
              <Text style={styles.applyBtnText}>Apply Filter</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.background },
  scrollContent: { paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SCREEN_PADDING,
    alignItems: 'center',
  },
  greeting: { fontSize: 24, fontWeight: '900', color: theme.text, letterSpacing: -1 },
  locationPill: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  locationText: { fontSize: 12, color: theme.textSecondary, marginLeft: 4, fontWeight: '600' },
  avatarBtn: {
    padding: 3,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.primary,
  },
  avatarCircle: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  avatarLetter: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  searchRow: { flexDirection: 'row', paddingHorizontal: SCREEN_PADDING, gap: 12, marginBottom: 20 },
  glassEffect: {
    backgroundColor: theme.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
    borderWidth: 1,
    borderColor: theme.border,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 55,
    borderRadius: 18,
    gap: 10,
  },
  searchText: { color: theme.textSecondary, fontWeight: '500' },
  filterBtn: {
    width: 55,
    height: 55,
    backgroundColor: theme.primary,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  bannerListContent: { paddingHorizontal: SCREEN_PADDING, paddingBottom: 25 },
  bannerCard: {
    width: screenWidth - (SCREEN_PADDING * 2),
    marginRight: 15,
    height: 160,
    borderRadius: 28,
    padding: 24,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
  },
  bannerContent: { flex: 1, justifyContent: 'center', zIndex: 2 },
  bannerTitle: { color: '#fff', fontSize: 26, fontWeight: '900', letterSpacing: -1 },
  bannerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4, fontWeight: '600' },
  bannerBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginTop: 15,
  },
  bannerBtnText: { fontWeight: '800', fontSize: 12 },
  bannerBgEmoji: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    fontSize: 120,
    opacity: 0.2,
    transform: [{ rotate: '-15deg' }],
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '900',
    marginHorizontal: SCREEN_PADDING,
    marginVertical: 15,
    color: theme.text,
  },
  dealsGrid: { flexDirection: 'row', paddingHorizontal: SCREEN_PADDING, gap: GRID_GUTTER },
  dealWrapper: { width: GRID_CARD_WIDTH },
  popularGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SCREEN_PADDING,
  },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  bottomSheet: {
    backgroundColor: theme.background,
    padding: 24,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
  },
  dragHandle: { width: 50, height: 5, borderRadius: 3, backgroundColor: theme.border, alignSelf: 'center', marginBottom: 20 },
  sheetTitle: { fontSize: 22, fontWeight: '900', color: theme.text, marginBottom: 20 },
  filterOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderColor: theme.border,
  },
  applyBtn: {
    marginTop: 30,
    backgroundColor: theme.primary,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyBtnText: { color: '#fff', fontSize: 18, fontWeight: '800' },
});

export default Home;