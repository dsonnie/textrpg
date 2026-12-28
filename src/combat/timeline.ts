type EnemyType = 'ogre' | 'goblin'
type HeroClass = 'warrior' | 'rogue'
export type Character = Hero | Enemy

interface Combatant {
    id: string
    name: string
    nextTick: number
    maxHP: number
    currentHP: number
}

export interface Hero extends Combatant {
    side: 'hero'
    heroClass: HeroClass
}

export interface Enemy extends Combatant {
    side: 'enemy'
    enemyType: EnemyType
}


export function getReady(characters: Character[]): Character[] {
    if (characters.length === 0) return [];
    // lowest nextTick value
    const lowestTick = Math.min(...characters.map((c) => c.nextTick));
    // Filter by lowest nextTick
    const nextUp = characters.filter((c) => c.nextTick === lowestTick);
    // Check for heroes first
    const readyHeroes = nextUp.filter((c) => c.side === 'hero');
    if (readyHeroes.length > 0) {
        return readyHeroes;
    }
    // Otherwise, return next-to-act Enemy
    return [nextUp[0]];
}   


export function takeTurn(characters: Character[], targetId: string, actionCost: number): Character[] {
    
    // Handle empty character list
    if (characters.length === 0) throw new Error (`Function takeTurn received empty character list`);
    
    // Handle non-positive costs
    if (actionCost < 1) throw new Error (`Cost cannot be less than 1. Received ${actionCost}`);
    
    // Handle unmatched ID
    if (!characters.some((c) => c.id === targetId)) throw new Error (`No character with ID ${targetId}`);

    return  characters.map((c) => {
        if (c.id === targetId) {
            return {...c, nextTick: (c.nextTick + actionCost)};
        }
        return c;
    });
}