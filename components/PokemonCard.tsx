import React, { memo, useEffect, useRef } from 'react';
import { useGetPokemonDetailsQuery } from '../services/ApiService';
import { PokemonListItem } from '../types/api';
import { extractIdFromUrl } from '../utils/urlUtils';
import { Text, StyleSheet, TouchableOpacity, View, Animated } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '../constants/Colors';
import { Loader } from './Loader';
import { formatName, formatPokemonId } from '@/utils/formatUtils';
import { router } from 'expo-router';
import { getTypeColor } from '../utils/colorUtils';

interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export const PokemonCard: React.FC<PokemonCardProps> = memo(({ pokemon }) => {
  const borderColorAnim = useRef(new Animated.Value(0)).current;
  
  const {
    data: pokemonDetails,
  } = useGetPokemonDetailsQuery(pokemon.name);

  const handlePress = () => {
    router.navigate({ pathname: '/detail', params: { pokemonName: pokemon.name } });
  };

  const primaryTypeColor = pokemonDetails?.types?.[0] 
    ? getTypeColor(pokemonDetails.types[0].name)
    : Colors.typeColors.normal

  useEffect(() => {
    if (pokemonDetails?.types?.[0]) {
      Animated.timing(borderColorAnim, {
        toValue: 1,
        duration: 200, 
        useNativeDriver: false,
      }).start();
    }
  }, [pokemonDetails?.types, borderColorAnim]);

  const animatedBorderColor = borderColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.lightGray, primaryTypeColor],
  });

  return (
    <Animated.View style={[styles.container, { borderColor: animatedBorderColor }]}>
      <TouchableOpacity style={styles.touchable} activeOpacity={0.8} onPress={handlePress}>
        <View style={styles.imageContainer}>
          {pokemonDetails?.imageUrl ? (
            <Image
              source={{ uri: pokemonDetails.imageUrl }}
              contentFit="contain"
              style={styles.image}
            />
          ) : (
            <Loader />
          )}
        </View>
        <Text style={styles.pokemonName}>
          {pokemonDetails?.name || formatName(pokemon.name)}
        </Text>
        <Text style={styles.pokemonId}>
          {pokemonDetails?.id || formatPokemonId(extractIdFromUrl(pokemon.url))}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
});

PokemonCard.displayName = 'PokemonCard';

const styles = StyleSheet.create({
  container: {
    width: '48%',
    maxWidth: 180,
    borderRadius: 22,
    backgroundColor: Colors.background,
    shadowColor: Colors.navyTextPrimary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
    borderWidth: 2,
    paddingHorizontal: 12,
  },
  touchable: {
    paddingVertical: 20,
    alignItems: 'center',
    flex: 1,
  },
  image: {
    width: 130,
    height: 130,
  },
  pokemonName: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.navyTextPrimary,
    marginTop: 8,
    textAlign: 'center',
  },
  pokemonId: {
    fontSize: 16,
    color: Colors.navyTextSecondary,
    marginTop: 4,
  },
  imageContainer: {
    height: 130,
    width: 130,
    justifyContent: 'center',
    alignItems: 'center',
  },
});