import { expect } from 'chai'
import add from '../src/add.js'

describe('Add integers', () => {
    it('Should return 5 for a=2 and b=3', () => {
        expect(add(2, 3)).to.equal(5)
    })

    it('Fail test case', () => {
        expect(add(2, 3)).to.equal(8)
    })
})