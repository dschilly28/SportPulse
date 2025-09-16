import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';

// Define the shape of the score data
interface Score {
  title: string;
  // Add other properties if needed (e.g., id, body), but title is sufficient for now
}

export default function LiveScoresScreen() {
  const [scores, setScores] = useState<Score[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        setScores(response.data.slice(0, 5));
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching scores:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <Text>Live Scores</Text>
      {scores.length > 0 ? (
        scores.map((score, index) => <Text key={index}>{score.title}</Text>)
      ) : (
        <Text>No scores available.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});