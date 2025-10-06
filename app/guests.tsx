import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default function GuestsScreen() {
  const { eventId } = useLocalSearchParams();

  const [guests, setGuests] = useState<any[]>([]);
  const [filteredGuests, setFilteredGuests] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Paid' | 'Unpaid'>('All');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // 👇 Sidebar animation state
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const sidebarAnim = useState(new Animated.Value(screenWidth))[0];

  const openSidebar = () => {
    setSidebarVisible(true);
    Animated.timing(sidebarAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(sidebarAnim, {
      toValue: screenWidth,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setSidebarVisible(false));
  };

  // 👇 Fetch guests (mock API)
  const fetchGuests = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users`);
      const data = await res.json();

      // simulate 1000 guests
      const expandedData = Array.from({ length: 1000 }, (_, i) => ({
        id: i + 1,
        name: data[i % data.length].name || `Guest ${i + 1}`,
        email: data[i % data.length].email,
        ticketType: i % 2 === 0 ? 'Paid' : 'Unpaid',
      }));

      const start = (page - 1) * 30;
      const end = page * 30;
      const nextGuests = expandedData.slice(start, end);

      if (nextGuests.length === 0) setHasMore(false);

      setGuests((prev) => [...prev, ...nextGuests]);
    } catch (err) {
      console.error('Error fetching guests:', err);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);

  useEffect(() => {
    fetchGuests();
  }, [page]);

  // 🔍 Combined filter (search + type)
  useEffect(() => {
    let result = guests;

    if (filterType !== 'All') {
      result = result.filter((g) => g.ticketType === filterType);
    }

    if (search.trim()) {
      result = result.filter((g) =>
        g.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredGuests(result);
  }, [search, guests, filterType]);

  const loadMore = () => {
    if (!loading && hasMore) {
      setPage((prev) => prev + 1);
    }
  };

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.id}. {item.name}</Text>
      <Text style={styles.type}>{item.ticketType}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.heading}>👥 Guest List (Event ID: {eventId})</Text>

        {/* 🔍 Search Box */}
        <TextInput
          style={styles.search}
          placeholder="🔎 Search guest..."
          value={search}
          onChangeText={setSearch}
        />

        {/* 🎛️ Filters Button */}
        <View style={styles.filterButtonContainer}>
          <TouchableOpacity style={styles.filterButton} onPress={openSidebar}>
            <Ionicons name="filter-outline" size={18} color="#000" />
            <Text style={styles.filterButtonText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {/* 🧾 Guest List */}
        <FlatList
          data={filteredGuests}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          onEndReached={loadMore}
          onEndReachedThreshold={0.3}
          ListFooterComponent={
            loading ? (
              <ActivityIndicator size="large" color="#007AFF" style={{ marginVertical: 20 }} />
            ) : null
          }
          showsVerticalScrollIndicator={false}
        />

        {/* 🧭 Sidebar Drawer */}
        {sidebarVisible && (
          <TouchableOpacity style={styles.overlay} onPress={closeSidebar} activeOpacity={1}>
            <Animated.View
              style={[
                styles.sidebar,
                { transform: [{ translateX: sidebarAnim }] },
              ]}
            >
              <Text style={styles.sidebarTitle}>Filter by Ticket Type</Text>

              {['Paid', 'Unpaid', 'All'].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.sidebarOption,
                    filterType === type && styles.sidebarOptionActive,
                  ]}
                  onPress={() => {
                    setFilterType(type as 'All' | 'Paid' | 'Unpaid');
                    closeSidebar();
                  }}
                >
                  <Text
                    style={[
                      styles.sidebarOptionText,
                      filterType === type && styles.sidebarOptionTextActive,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </Animated.View>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F6FA' },
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 10 },
  search: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },

  // 🌟 Filter Button
  filterButtonContainer: {
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  filterButtonText: {
    marginLeft: 6,
    fontWeight: '600',
    fontSize: 15,
  },

  // 🧭 Sidebar
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  sidebar: {
    width: '70%',
    height: '100%',
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  sidebarTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 15,
  },
  sidebarOption: {
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: '#f2f2f2',
  },
  sidebarOptionActive: {
    backgroundColor: '#007AFF20',
  },
  sidebarOptionText: {
    fontSize: 15,
    color: '#333',
    padding:10
  },
  sidebarOptionTextActive: {
    color: '#007AFF',
    fontWeight: 'bold',
  },

  // 🧾 Guest Cards
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  name: { fontSize: 16, fontWeight: '600', color: '#222' },
  type: { color: '#666', fontSize: 14, marginTop: 2 },
  email: { color: '#888', fontSize: 13, marginTop: 4 },
});
