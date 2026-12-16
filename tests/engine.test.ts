import { describe, expect, it } from 'vitest'
import { decipher, encipher, keyedAlphabet, normalize } from '../src/engine/cipher'
import { newProgress, shortName, syncTally } from '../src/engine/logic'

describe('keyed-alphabet cipher', () => {
  it('builds the alphabet from the key, dropping repeats', () => {
    expect(keyedAlphabet('TAMAM SHUD')).toBe('TAMSHUDBCEFGIJKLNOPQRVWXYZ')
    expect(new Set(keyedAlphabet('anything at all')).size).toBe(26)
  })

  it('round-trips, leaving spaces alone', () => {
    const plain = 'HE LIVES ASK THE CLOAKROOM TK'
    const secret = encipher(plain, 'TAMAMSHUD')
    expect(secret).not.toBe(plain)
    expect(secret).toHaveLength(plain.length)
    expect(decipher(secret, 'TAMAMSHUD')).toBe(plain)
  })

  it('compares answers on letters and digits only', () => {
    expect(normalize(' ext. 4-1-7 ')).toBe('EXT417')
    expect(normalize('Cloak Room')).toBe('CLOAKROOM')
  })
})

describe('sync tally', () => {
  it('awards a point per correct read and one for agreeing', () => {
    const p = newProgress()
    p.polls = [
      { id: 'a', picks: ['x', 'x'], guesses: ['x', 'x'] }, // both read each other, and agree: 3
      { id: 'b', picks: ['x', 'y'], guesses: ['y', 'z'] }, // first partner reads the second: 1
    ]
    expect(syncTally(p)).toEqual({ earned: 4, possible: 6 })
  })
})

describe('how a speaker is named in the interview', () => {
  it('prefers a nickname, then title and surname, then a first name', () => {
    expect(shortName('Desmond "Dez" Okafor')).toBe('Dez')
    expect(shortName('Mrs. Dulcie Tregenza')).toBe('Mrs. Tregenza')
    expect(shortName('Captain Hector Jarvie')).toBe('Captain Jarvie')
    expect(shortName('Constance Marlowe')).toBe('Constance')
  })
})
