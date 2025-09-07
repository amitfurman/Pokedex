import React, { useMemo } from 'react';
import { Text, View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useGetPokemonDetailsQuery, useGetPokemonSpeciesQuery, useGetAllPokemonQuery } from '../services/ApiService';
import { Image } from 'expo-image';
import { Colors } from '../constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Loader } from '@/components/Loader';
import { ProgressBar } from '@/components/ProgressBar';
import { AbilityItem } from '@/components/AbilityItem';
import { Card } from '@/components/Card';
import { MaterialIcons } from '@expo/vector-icons';
import { formatHeight, formatWeight, formatFlavorText, formatPokemonId, formatName } from '@/utils/formatUtils';
import { getTypeColor } from '@/utils/colorUtils';
import { getRTKErrorMessage, isRTKNetworkError } from '@/utils/networkUtils';
import { extractIdFromUrl } from '@/utils/urlUtils';
import { TypeBadge } from '../components/TypeBadge';

export default function DetailScreen() {
  const { pokemonName } = useLocalSearchParams();
  const { data: pokemonDetails, isLoading, error } = useGetPokemonDetailsQuery(pokemonName as string);
  
  // Only use cached pokemon list when offline (when details query fails)
  const { data: allPokemon } = useGetAllPokemonQuery(undefined, {
    skip: !error || !isRTKNetworkError(error),
    selectFromResult: ({ data }) => ({
      data: data?.find(p => p.name === pokemonName)
    })
  });
  const { 
    data: pokemonSpecies, 
    isLoading: isSpeciesLoading,
    error: speciesError,
    isFetching: isSpeciesFetching
  } = useGetPokemonSpeciesQuery(pokemonDetails?.species.url || '', {
    skip: !pokemonDetails?.species.url,
  });

  const description = useMemo(() => {
    if (pokemonSpecies) {
      return formatFlavorText(pokemonSpecies.flavor_text_entries);
    }
    // Fallback when offline or species data unavailable
    if (speciesError) {
      return getRTKErrorMessage(speciesError, 'Description');
    }
    return null;
  }, [pokemonSpecies, speciesError]);
  
  const primaryTypeColor = useMemo(() => {
    return getTypeColor(pokemonDetails?.types?.[0]?.name ?? '');
  }, [pokemonDetails?.types]);

  const sortedAbilities = useMemo(() => {
    return pokemonDetails?.abilities?.sort((a, b) => a.slot - b.slot) || [];
  }, [pokemonDetails?.abilities]);

  const displayName = pokemonDetails?.name || formatName(pokemonName as string);
  const displayId = pokemonDetails?.id || 
    (allPokemon ? formatPokemonId(extractIdFromUrl(allPokemon.url)) : '#???');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={28} color={Colors.navyTextPrimary} />
          </TouchableOpacity>
          <Text style={styles.name}>{displayName}</Text>
          <Text style={styles.id}>{displayId}</Text>
        </View>

        {isLoading || !pokemonDetails ? (
          <View style={styles.loadingContainer}>
            <Loader />
            <Text style={styles.loadingText}>Loading Pokemon details...</Text>
          </View>
        ) : (
          <>
            <View style={[styles.imageContainer, { backgroundColor: primaryTypeColor }]}>
              <Image source={{ uri: pokemonDetails.imageUrl }} style={styles.image} contentFit="contain" />
            </View>

            <View style={styles.content}>
              <View>
                <View style={styles.typesContainer}>
                  {pokemonDetails.types?.map((type: { name: string }, index: number) => (
                    <TypeBadge key={`${type.name}-${index}`} typeName={type.name} />
                  ))}
                </View>
              </View>

              <Card>
                {(isSpeciesLoading || isSpeciesFetching) && !pokemonSpecies ? (
                  <View style={styles.descriptionLoader}>
                    <Loader size="small" />
                  </View>
                ) : (
                  <Text style={[
                    styles.description, 
                    speciesError && styles.descriptionError
                  ]}>
                    {description || 'Loading description...'}
                  </Text>
                )}
              </Card>

              <Card style={styles.physicalStatsCard}>
                <View style={styles.physicalStatsRow}>
                  <View style={styles.physicalStatItem}>
                    <Text style={styles.physicalStatLabel}>Height</Text>
                    <Text style={styles.physicalStatValue}>{formatHeight(pokemonDetails.height)}</Text>
                  </View>
                  <View style={styles.physicalStatDivider} />
                  <View style={styles.physicalStatItem}>
                    <Text style={styles.physicalStatLabel}>Weight</Text>
                    <Text style={styles.physicalStatValue}>{formatWeight(pokemonDetails.weight)}</Text>
                  </View>
                </View>
              </Card>

              {pokemonDetails.abilities && (
                <Card title="Abilities">
                  <View style={styles.abilitiesContainer}>
                    {sortedAbilities.map((ability, index: number) => (
                      <AbilityItem key={`${ability.name}-${index}`} ability={ability} />
                    ))}
                  </View>
                </Card>
              )}

              {pokemonDetails.stats && (
                <Card title="Base Stats">
                  {pokemonDetails.stats.map((stat: { name: string; base_stat: number }, index: number) => (
                    <ProgressBar
                      key={`${stat.name}-${index}`}
                      label={stat.name}
                      value={stat.base_stat}
                    />
                  ))}
                </Card>
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 22,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 4,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.navyTextPrimary,
  },
  id: {
    fontSize: 16,
    color: Colors.navyTextSecondary,
    fontWeight: '500',
    marginTop: 4,
  },
  imageContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    marginHorizontal: 20,
    borderRadius: 20,
    marginTop: 10,
  },
  image: {
    width: 250,
    height: 250,
  },
  content: {
    gap: 20,
    paddingHorizontal: 8,
    marginTop: 14,
  },
  typesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.navyTextSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  descriptionError: {
    color: '#999',
    fontSize: 14,
  },
  physicalStatsCard: {
    paddingVertical: 18,
  },
  physicalStatsRow: {
    flexDirection: 'row',
  },
  physicalStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  physicalStatLabel: {
    fontSize: 14,
    color: Colors.navyTextSecondary,
    marginBottom: 8,
    fontWeight: '500',
  },
  physicalStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.navyTextPrimary,
  },
  physicalStatDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 20,
  },
  abilitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  descriptionLoader: {
    height: 48,
    justifyContent: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.navyTextSecondary,
  },
});
