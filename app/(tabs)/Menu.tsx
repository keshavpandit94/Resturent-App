import React, { useState } from 'react';
import { Dimensions, FlatList, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuCard from '../../components/MenuCard';
import { useTheme } from '../../context/ColorContext';

const screenWidth = Dimensions.get('window').width;
const SCREEN_PADDING = 20;
const GRID_GUTTER = 15;
const GRID_CARD_WIDTH = (screenWidth - (SCREEN_PADDING * 2) - GRID_GUTTER) / 2;

const CATEGORIES = ['All', 'Burgers', 'Sides', 'Drinks', 'Desserts'];

const DUMMY_MENU = [
  { id: '1', name: 'Cheeseburger', category: 'Burgers', price: 12.99, description: 'Classic beef patty with cheddar cheese.', imageUri: 'https://d2rluq6rcpndy0.cloudfront.net/img/hot-honey-chicken-burger.jpeg' },
  { id: '2', name: 'Crispy Fries', category: 'Sides', price: 3.99, description: 'Crispy golden potato fries.', imageUri: 'https://via.placeholder.com/150/4B371C/fff?text=Fries' },
  { id: '3', name: 'Vanilla Shake', category: 'Drinks', price: 6.50, description: 'Thick creamy vanilla milkshake.', imageUri: 'https://via.placeholder.com/150/4B371C/fff?text=Shake' },
  { id: '4', name: 'Veggie Wrap', category: 'Sides', price: 9.50, description: 'Fresh vegetables in a whole-wheat wrap.', imageUri: 'https://via.placeholder.com/150/4B371C/fff?text=Wrap' },
  { id: '5', name: 'Spicy Chicken', category: 'Burgers', price: 14.50, description: 'Spicy fried chicken sandwich with pickles.', imageUri: 'https://via.placeholder.com/150/4B371C/fff?text=Chicken' },
  { id: '6', name: 'Iced Coffee', category: 'Drinks', price: 4.50, description: 'Cold brewed iced coffee.', imageUri: 'https://via.placeholder.com/150/4B371C/fff?text=Coffee' },
];

const Menu = () => {
  const { theme } = useTheme(); 
  const styles = createStyles(theme);
  
  const [activeCategory, setActiveCategory] = useState('All');

  const displayedMenu = activeCategory === 'All' 
    ? DUMMY_MENU 
    : DUMMY_MENU.filter(item => item.category === activeCategory);

  // ⬅️ FIXED: Extracted header to a ListHeaderComponent so FlatList handles all scrolling
  const renderHeader = () => (
    <View style={styles.headerSection}>
      <View style={styles.headerContainer}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Our Menu</Text>
        <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>Find exactly what you're craving</Text>
      </View>

      <View style={styles.categoriesWrapper}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryPill,
                  { 
                    backgroundColor: isActive ? theme.primary : theme.card,
                    borderColor: isActive ? theme.primary : theme.border,
                  }
                ]}
                onPress={() => setActiveCategory(category)}
              >
                <Text style={[
                  styles.categoryText, 
                  { color: isActive ? '#fff' : theme.text }
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );

  return (
    // ⬅️ FIXED: Cleaned up the SafeAreaView hierarchy
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <FlatList
          data={displayedMenu}
          keyExtractor={(item) => item.id}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={renderHeader} // ⬅️ FIXED: Header scrolls seamlessly with the list now
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <MenuCard 
              item={item} 
              style={{ width: GRID_CARD_WIDTH }} 
            />
          )} 
        />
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
  headerSection: {
    marginBottom: 10,
  },
  headerContainer: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 10,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 15,
  },
  categoriesWrapper: {
    marginBottom: 20,
  },
  categoriesContent: {
    paddingHorizontal: SCREEN_PADDING,
    gap: 10, 
  },
  categoryPill: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3 },
      android: { elevation: 2 },
      web: { boxShadow: '0px 2px 4px rgba(0,0,0,0.04)' }
    }),
  },
  categoryText: {
    fontSize: 15,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: Platform.OS === 'ios' ? 120 : 100, 
  },
  columnWrapper: {
    justifyContent: 'space-between', 
    paddingHorizontal: SCREEN_PADDING, // Moved padding here to align correctly with ListHeaderComponent
    marginBottom: GRID_GUTTER,
  }
});

export default Menu;