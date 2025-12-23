import React, {useEffect, useState} from 'react';
import {
    View,
} from 'react-native';
import { PokemonList } from '@/src/components/PokemonList';
import { useSearch} from "@/src/hooks/useSearch";
import { SearchBar } from '@/src/components/ui/SearchBar';

export default function PokemonGridScreen() {
    const { searchQuery, setSearchQueryDebounced, clearSearch, cancelDebouncedSearch } = useSearch();
    const [inputValue, setInputValue] = useState(searchQuery);

    useEffect(() => {
        setInputValue(searchQuery);
    }, [searchQuery]);

    useEffect(() => () => cancelDebouncedSearch(), [cancelDebouncedSearch]);

    const handleChange = (value: string) => {
        setInputValue(value);
        setSearchQueryDebounced(value);
    };

    const handleClear = () => {
        cancelDebouncedSearch();
        clearSearch();
        setInputValue('');
    };

    return (
        <View style={{ flex: 1 }}>
            <SearchBar
                value={inputValue}
                onChangeText={handleChange}
                onClear={handleClear}
                autoFocus
            />
            <PokemonList />
        </View>
    );
}
