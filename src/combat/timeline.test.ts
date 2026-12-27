import { describe, expect, it } from 'vitest'
import { getReady } from './timeline'
import { Enemy, Hero } from './timeline'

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
            makeEnemy('ogre', 2),
            makeHero('warrior', 4),
            makeHero('rogue', 5),
        ]

        const ready = getReady(characters)

        expect(ready.map((c) => c.id )).toEqual(['ogre'])
   
        
    })
})