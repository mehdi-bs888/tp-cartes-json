// Importation des modules nécessaires
import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CardItem from './CardItem';

// Importation des données des cartes depuis un fichier JSON local
import cards from '../data/cards.json';

// Composant CardList : affiche une liste de cartes à partir des données JSON
export function CardList() {
  // Fonction pour rendre chaque élément de la liste
  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
      link={item.link}
    />
  );

  return (
    <View style={styles.container}>
      {/* FlatList permet d'afficher efficacement une grande liste de composants */}
      <FlatList
        data={cards} // données à afficher
        keyExtractor={(item) => item.id} // clé unique pour chaque item
        renderItem={renderItem} // fonction de rendu pour chaque item
        contentContainerStyle={{ padding: 16 }} // style du contenu
        showsVerticalScrollIndicator={true} // affiche la barre de scroll
      />
    </View>
  );
}

// Styles pour le composant CardList
const styles = StyleSheet.create({
  container: { flex: 1 }
});
