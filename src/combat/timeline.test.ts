import { describe, expect, it } from 'vitest'
import { getReady, takeTurn } from './timeline'
import type { Enemy, Hero } from './timeline'

function makeHero(id: string, nextTick: number): Hero {
    return {
        id,
        name: id,
        side: 'hero',
        heroClass: 'warrior',
        nextTick,
        maxHP: 10,
        currentHP: 10,
    }
}

function makeEnemy(id: string, nextTick: number): Enemy {
    return {
        id, 
        name: id,
        side: 'enemy',
        enemyType: 'ogre',
        nextTick,
        maxHP: 10,
        currentHP: 10,
    }
}

describe('getReady', () => {
    it('picks the hero when a hero and an enemy tie', () => {
        const characters = [
            makeEnemy('ogre', 3),
            makeHero('warrior', 4),
            makeHero('rogue', 3),
        ]

        const ready = getReady(characters)

        expect(ready.map((c) => c.id )).toEqual(['rogue'])  
    })

    it('picks the first enemy when no heroes come next', () => {
        const characters = [
            makeEnemy('ogre', 3),
            makeEnemy('ogre2', 3),
            makeHero('warrior', 4),
            makeHero('rogue', 4),
        ]

        const ready = getReady(characters)

        expect(ready.map((c) => c.id )).toEqual(['ogre']) 
    })

    it('picks all heroes if tied', () => {
        const characters = [
            makeEnemy('ogre', 3),
            makeHero('warrior', 3),
            makeHero('rogue', 3),
        ]

        const ready = getReady(characters)

        expect(ready.map((c) => c.id )).toEqual(['warrior','rogue'])  
    })

})

describe('takeTurn', () => {
    it('Updates targeted character\'s next tick value', () => {
        const characters = [
            makeEnemy('ogre', 3),
            makeHero('warrior', 4),
            makeHero('rogue', 3),
        ]

        const next = takeTurn(characters, 'rogue', 5)

        expect(next.map((c) => c.nextTick)).toEqual([3,4,8])
        expect(characters.map((c) => c.nextTick)).toEqual([3,4,3])
    })
    
})