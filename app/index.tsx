import { useState, useCallback, useMemo } from 'react';
import { Text, StyleSheet, FlatList, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PokemonCard } from '../components/PokemonCard';
import { SearchInput } from '../components/SearchInput';
import { FilterButton } from '../components/FilterButton';
import { PokemonListItem } from '../types/api';
import { SortType } from '../types/pokemon';
import { Loader } from '../components/Loader';
import { useFilterPokemon } from '../hooks/useSearchPokemon';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState<SortType | null>(null);
  
  const { 
    filteredPokemon,
    isLoading,
    error,
  } = useFilterPokemon(searchQuery, sortType);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleSortChange = useCallback((sort: SortType | null) => {
    setSortType(sort);
  }, []);

  const renderPokemonCard = useCallback(({ item }: { item: PokemonListItem }) => (
    <PokemonCard pokemon={item} />
  ), []);

  const Header = useMemo(() => (
    <View style={styles.headerContainer}>
      <Text style={styles.title}>Pokédex</Text>
      <Text style={styles.subtitle}>
        Search for a Pokémon by name or using its National Pokédex number.
      </Text>
    </View>
  ), []);

  const renderEmptyComponent = useMemo(() => {
    if (searchQuery.trim() && filteredPokemon.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No results found :(</Text>
          <Text style={styles.emptySubtitle}>
            Try searching for a different Pokémon name or id
          </Text>
        </View>
      );
    }
    return null;
  }, [searchQuery, filteredPokemon.length]);

  if (isLoading) {
    return <Loader variant="center" />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerAndSearchContainer}> 
      {Header}
      <View style={styles.searchFilterContainer}>
        <SearchInput
          placeholder="Name or ID"
          onSearchChange={handleSearchChange}
        />
        <FilterButton
          onSortChange={handleSortChange}
          currentSort={sortType}
        />
      </View>
      </View>

      <View style={styles.divider} />

      <FlatList
        data={filteredPokemon}
        renderItem={renderPokemonCard}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        ListEmptyComponent={renderEmptyComponent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={filteredPokemon.length > 0 ? styles.columnWrapper : undefined}
        numColumns={2}
        removeClippedSubviews={true}
        initialNumToRender={4}           
        maxToRenderPerBatch={2} 
        windowSize={3}                     
      />
      {error && <Text style={styles.errorText}>Error loading Pokemon list</Text>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 24,
  },
  headerAndSearchContainer: {
    paddingTop: 16,
    gap: 12,
  },
  headerContainer: {
    gap: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.navyTextPrimary,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.navyTextPrimary,
  },
  searchFilterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.navyTextPrimary,
    opacity: 0.1,
    marginHorizontal: -24, 
    marginBottom: 12,
  },
  listContainer: {
    paddingVertical: 8, 
    paddingHorizontal: 5,
    gap: 16,
  },
  columnWrapper: {
    gap: 16,
    marginBottom: 16,
    justifyContent: 'flex-start',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.navyTextPrimary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.navyTextSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
