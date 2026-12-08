
import { SpotCard } from "@/components/spot-card";
import { CATEGORY_EMOJI, SPOTS, type Category } from "@/data/spots";
import { useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from "react-native";


export default function Index() {
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [onlyFavourites, setOnlyFavourites] = useState(false);
  const [sortAscending, setSortAscending] = useState(true);
  const listRef = useRef<FlatList>(null);
  

const visibleSpots = SPOTS.filter((spot) => {
  const matchesSearch = spot.name
    .toLowerCase()
    .includes(search.toLowerCase());
  
  const matchesCategory =
    selectedCategory === null || spot.category === selectedCategory;

  const matchesFavourites =
    !onlyFavourites || favourites.includes(spot.id);


  return matchesSearch && matchesCategory && matchesFavourites;
});

const sortedSpots = [...visibleSpots].sort((a, b) =>
  sortAscending
    ? a.name.localeCompare(b.name, "pl")
    : b.name.localeCompare(a.name, "pl")
);



  function toggleFavourite(id: string) {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((f) => f !== id)
        : [...current, id]
    );
  }

function surpriseMe() {
  if (sortedSpots.length === 0) return;

  const randomIndex = Math.floor(Math.random() * sortedSpots.length);

  listRef.current?.scrollToIndex({
    index: randomIndex,
    animated: true,
    viewPosition: 0.5,
  });
}


const emptyMessage =
  onlyFavourites && favourites.length === 0
    ? "No favourites yet."
    : onlyFavourites
      ? "No favourite spots match your current filters."
      : search.trim()
        ? `No spots match “${search}”.`
        : selectedCategory
          ? `No spots in ${selectedCategory}.`
          : "No spots available.";


  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.search}
        placeholder="Search spots…"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <Text style={styles.subtitle}>
        {visibleSpots.length} spots · {favourites.length} favourites
      </Text>

<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  style={styles.chipsRow}
  contentContainerStyle={styles.chipsContent}
>
  {(Object.keys(CATEGORY_EMOJI) as Category[]).map((category) => (
    <Pressable
      key={category}
      onPress={() =>
        setSelectedCategory((current) =>
          current === category ? null : category
        )
      }
      style={[
        styles.chip,
        selectedCategory === category && styles.activeChip,
      ]}
    >
      <Text style={styles.chipText}>
        {CATEGORY_EMOJI[category]} {category}
      </Text>
    </Pressable>
  ))}
</ScrollView>

<View style={styles.switchRow}>
  <Text style={styles.switchLabel}>Only favourites</Text>
  <Switch
    value={onlyFavourites}
    onValueChange={setOnlyFavourites}
  />
</View>

<Pressable
  style={styles.sortButton}
  onPress={() => setSortAscending((current) => !current)}
>
  <Text style={styles.sortButtonText}>
    Sort: {sortAscending ? "A to Z" : "Z to A"}
  </Text>
</Pressable>

<Pressable
  style={styles.surpriseButton}
  onPress={surpriseMe}
  disabled={sortedSpots.length === 0}
>
  <Text style={styles.surpriseButtonText}>Surprise me</Text>
</Pressable>

      <FlatList
        ref={listRef}
        data={sortedSpots}
        keyExtractor={(spot) => spot.id}
        renderItem={({ item }) => (
          <SpotCard
            spot={item}
            isFavourite={favourites.includes(item.id)}
            onToggleFavourite={() => toggleFavourite(item.id)}
          />
        )}
        ListEmptyComponent={
  <Text style={styles.empty}>{emptyMessage}</Text>
}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  search: {
    margin: 16,
    marginBottom: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "white",
    fontSize: 16,
  },
  subtitle: {
    marginHorizontal: 16,
    marginBottom: 8,
    color: "#666",
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  empty: {
    marginTop: 32,
    textAlign: "center",
    color: "#666",
  },

chipsRow: {
  flexGrow: 0,
  flexShrink: 0,
  height: 52,
  marginHorizontal: 16,
  marginBottom: 12,
},
chipsContent: {
  gap: 8,
  alignItems: "center",
},
chip: {
  backgroundColor: "white",
  borderRadius: 20,
  paddingHorizontal: 12,
  paddingVertical: 8,
  borderWidth: 1,
  borderColor: "transparent",
},
activeChip: {
  backgroundColor: "#dbeafe",
  borderColor: "#2563eb",
},
chipText: {
  fontSize: 14,
  color: "#222",
},
switchRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginHorizontal: 16,
  marginBottom: 12,
},
switchLabel: {
  fontSize: 16,
  color: "#222",
},

sortButton: {
  backgroundColor: "#e5e7eb",
  padding: 10,
  borderRadius: 10,
  marginHorizontal: 16,
  marginBottom: 12,
  alignItems: "center",
},
sortButtonText: {
  fontSize: 14,
  fontWeight: "600",
  color: "#222",
},

surpriseButton: {
  backgroundColor: "#dbeafe",
  padding: 12,
  borderRadius: 10,
  marginHorizontal: 16,
  marginBottom: 12,
  alignItems: "center",
},
surpriseButtonText: {
  fontSize: 14,
  fontWeight: "600",
  color: "#1d4ed8",
},
});
