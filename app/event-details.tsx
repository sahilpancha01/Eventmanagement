
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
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


export default function EventDetailsScreen() {
    const { id } = useLocalSearchParams();
    const event = events.find((e) => e.id === id);
    const router = useRouter();

    if (!event) {
        return (
            <SafeAreaView style={styles.centered}>
                <Text style={styles.notFound}>Event not found</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                <Image source={{ uri: event.image }} style={styles.image} resizeMode="cover" />

                <Text style={styles.title}>{event.title}</Text>
                <Text style={styles.meta}>{event.date}</Text>
                <Text style={styles.meta}> {event.location}</Text>
                <Text style={styles.description}>{event.description}</Text>
                <Link href={{ pathname: '/guests', params: { eventId: String(id) } }} asChild>
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>View Guest List</Text>
                    </TouchableOpacity>
                </Link>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#F5F6FA' },
    container: { padding: 16 },
    image: {
        width: '100%',
        height: 240,
        borderRadius: 14,
        marginBottom: 20,
    },
    title: { fontSize: 22, fontWeight: '700', color: '#222', marginBottom: 8 },
    meta: { fontSize: 15, color: '#555', marginBottom: 4 },
    description: { fontSize: 16, color: '#444', marginTop: 12, lineHeight: 22 },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    notFound: { fontSize: 18, color: '#999' },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 16,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
