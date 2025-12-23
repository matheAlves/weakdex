import {usePokemonInfinite} from "@/src/hooks/usePokemonInfinite";
import React, {useCallback} from "react";
import {ActivityIndicator, FlatList, Image, RefreshControl, StyleSheet, Text, View} from "react-native";

export const PokemonList = () => {
    const {
        pokemons,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
        error,
        refetch,
        isRefetching,
    } = usePokemonInfinite();

    const handleEndReached = useCallback(() => {
        if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (isError) {
        return (
            <View style={styles.centered}>
                <Text style={styles.error}>{error?.message ?? 'Failed to load Pokémon.'}</Text>
            </View>
        );
    }

    return  <FlatList
        data={pokemons}
        keyExtractor={(item) => item.id.toString()}
        numColumns={4}
        renderItem={({ item }) => (
            <View style={styles.card}>
                <Image source={{ uri: item.sprite }} style={styles.sprite} />
                <Text style={styles.name}>{item.name}</Text>
            </View>
        )}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
            isFetchingNextPage ? <ActivityIndicator style={styles.footerLoader} /> : null
        }
        refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#111827" />
        }
    />

}

const styles = StyleSheet.create({
    listContent: {
        paddingHorizontal: 12,
        paddingVertical: 16,
    },
    row: {
        gap: 12,
    },
    card: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        marginBottom: 16,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        backgroundColor: '#ffffff',
    },
    sprite: {
        width: 72,
        height: 72,
    },
    name: {
        marginTop: 8,
        fontWeight: '700',
        fontSize: 14,
        color: '#111827',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    error: {
        color: '#b91c1c',
        fontSize: 16,
        textAlign: 'center',
        paddingHorizontal: 16,
    },
    footerLoader: {
        marginVertical: 16,
    },
});