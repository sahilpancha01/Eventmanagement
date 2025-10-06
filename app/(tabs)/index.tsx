import { useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const events = [
  {
    id: '1',
    title: 'React Native Meetup',
    date: '2025-10-10',
    location: 'Bangalore',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d', // example
    description: 'Join the React Native community for an evening of tech talks and networking.',
  },
  {
    id: '2',
    title: 'Tech Conference 2025',
    date: '2025-11-02',
    location: 'Pune',
    image: 'https://images.unsplash.com/photo-1522199710521-72d69614c702',
    description: 'Explore the latest trends in software engineering, AI, and cloud technologies.',
  },
  {
    id: '3',
    title: 'Startup Pitch Night',
    date: '2025-11-15',
    location: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216',
    description: 'An evening for innovative founders to pitch their startup ideas to investors.',
  },
  {
    id: '4',
    title: 'Developer Summit',
    date: '2025-12-01',
    location: 'Delhi',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    description: 'A gathering for developers to share insights on coding, tools, and architecture.',
  },
  {
    id: '5',
    title: 'AI & ML Expo',
    date: '2025-12-10',
    location: 'Hyderabad',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
    description: 'Discover how AI and ML are transforming industries and shaping the future.',
  },
];


export default function EventListScreen() {
  const router = useRouter();
  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        router.push({
          pathname: '/event-details',
          params: {
            id: item.id,
            title: item.title,
            date: item.date,
            location: item.location,
            image: item.image,
            description: item.description,
          },
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.thumbnail} resizeMode="cover" />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.meta}>📅 {item.date}</Text>
        <Text style={styles.meta}>📍 {item.location}</Text>
      </View>
    </TouchableOpacity>
  );


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.heading}>📅 Upcoming Events</Text>
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F6FA' },
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 10 },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#222' },
  listContent: { paddingBottom: 80 },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 10,
  },
  cardContent: {
    paddingHorizontal: 4,
  },
  title: { fontSize: 18, fontWeight: '600', color: '#1E1E1E', marginBottom: 6 },
  meta: { color: '#555', fontSize: 14, marginTop: 2 },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

});
