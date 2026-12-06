import { assert, expect } from 'chai'
import upperFirst from '../src/upperFirst.js'

// notes for self, upperFirst should return a string (in any way) as a 
// string that begins with an upper-case letter. The idea is that
// a user sees a description start with a capital letter.
describe('upperFirst functionality testing', () => {
    describe('Happy path test cases', () => {
       
    })

    describe('Negative path test cases', () => {
        describe('It should throw TypeError when non-string data types are sent as parameters', () => {
            it('Empty list as a parameter causes the function to throw a TypeError', () => {
                assert.throws(() => upperFirst([]), TypeError)
            })

            it('Empty object as a parameter causes the function to throw a TypeError', () => {
                assert.throws(() => upperFirst({}), TypeError)
            })

            it('A function as a parameter should throw a TypeError', () => {
                assert.throws(()=>upperFirst(()=>{}), TypeError)
            })

            it('A Date object as a parameter should throw a TypeError', () => {
                assert.throws(()=>upperFirst(new Date()), TypeError)
            })
        })

        describe('Empty strings, undefined, null and NaN parameters should cause the function to return an empty string', () => {
            it('Undefined as a parameter should return an empty string (default value)', () => {
                expect(upperFirst(undefined)).to.equal('')
            })

            it('Null as a parameter should return an empty string (default value)', () => {
                expect(upperFirst(null)).to.equal('')
            })

            it('NaN as a parameter should return an empty string (default value)', () => {
                expect(upperFirst(NaN)).to.equal('')
            })

            it('An empty string as a parameter should return an empty string (default value)', () => {
                expect(upperFirst('')).to.equal('')
            })

            it('A white-spaces string as a parameter should return an empty string with no whitespaces', () => {
                expect(upperFirst('     ')).to.equal('')
            })
        })
    })
})
