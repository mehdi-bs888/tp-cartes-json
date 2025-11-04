
// Importation des modules nécessaires depuis React Native
import React from 'react';
import { View, Text, Image, StyleSheet, Button, Linking } from 'react-native';


// Composant CardItem : affiche une carte avec image, titre, description et un bouton de redirection
export default function CardItem({ title, description, image, link }) {
  // Fonction appelée lors du clic sur le bouton
  const handleRedirect = () => {
    if (link) {
      // Ouvre le lien dans le navigateur ou l'appareil
      Linking.openURL(link);
    }
  };
  return (
    <View style={styles.card}>
      {/* Affiche l'image de la carte */}
      <Image source={{ uri: image }} style={styles.cover} />
      <View style={styles.body}>
        {/* Affiche le titre */}
        <Text style={styles.title}>{title}</Text>
        {/* Affiche la description */}
        <Text style={styles.desc}>{description}</Text>
        {/* Affiche le bouton seulement si un lien est fourni */}
        {link && (
          <Button title="Voir plus" onPress={handleRedirect} />
        )}
      </View>
    </View>
  );
}

// Styles pour le composant CardItem
const styles = StyleSheet.create({ 
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3, // ombre Android
  },
  cover: { width: '100%', height: 150 }, // image de couverture
  body: { padding: 12 }, // corps de la carte
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 }, // style du titre
  desc: { color: '#555' } // style de la description
});


