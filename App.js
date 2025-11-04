
// Importation des modules principaux de React Native
import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
// Importation du composant CardList
import { CardList } from './components/CardList';


// Composant principal de l'application
export default function App() {
  return (
    // Vue principale de l'application
    <View style={styles.screen}>
      {/* Barre de statut du téléphone */}
      <StatusBar />
      {/* Affichage de la liste des cartes */}
      <CardList />
    </View>
  );
}


// Styles pour le composant principal
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f7fb' }
});
