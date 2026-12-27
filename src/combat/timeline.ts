type EnemyType = 'ogre' | 'goblin'
type HeroClass = 'warrior' | 'rogue'

interface Character {
    id: string
    name: string
    nextTick: number
    maxHP: number
    currentHP: number
}

interface Hero extends Character {
    side: 'hero'
    heroClass: HeroClass
}

interface Enemy extends Character {
    side: 'enemy'
    enemyType: EnemyType
}

