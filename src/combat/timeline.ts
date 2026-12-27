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
    return[]
}

