export interface Pokemon {
    id: number;
    name: string;
    types: string[];
    imageUrl: string;
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
    evolvesFrom?: number;
    evolvesTo?: number[];
}

export const MOCK_POKEMON: Pokemon[] = [
    {
        id: 1,
        name: "Bulbasaur",
        types: ["Grass", "Poison"],
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
        hp: 45,
        attack: 49,
        defense: 49,
        specialAttack: 65,
        specialDefense: 65,
        speed: 45,
        evolvesTo: [2]
    },
    {
        id: 4,
        name: "Charmander",
        types: ["Fire"],
        imageUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
        hp: 39,
        attack: 52,
        defense: 43,
        specialAttack: 60,
        specialDefense: 50,
        speed: 65,
        evolvesTo: [5]
    }
];