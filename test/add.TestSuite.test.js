import { assert, expect } from 'chai'
import add from '../src/add.js'

describe('Add.js test from the documentation with additional test cases', () => {
    describe('Adding integers of various signs and magnitude', () => {
        it('The add function should return 7 for a=3 and b=4', () => {
            expect(add(3, 4))
            .to.equal(7)
        })

        it('The add function should return 5.85 for a=3.14 and b=2.71', () => {
            expect(add(3.14, 2.71))
            .to.equal(5.85)
        })

        it('The add function should work for huge integers', () => {
            expect(add(6767677676, 6767676767))
            .to.equal(13535354443)
        })

        it('The add function should sum negative and positive numbers, 0+(-1) = -1', () => {
            expect(add(0, -1))
            .to.equal(-1)
        })

        it('The add function handle zero sum correctly, 0+0 = 0', () => {
            expect(add(0,0))
            .to.equal(0)
        })

        it('The add function handle zero and a positive number sum correctly, 0+1 = 1', () => {
            expect(add(0,1))
            .to.equal(1)
        })

        it('The add function should correctly sum negative numbers, (-3)+(-1) = -4', () => {
            expect(add(-3, -1))
            .to.equal(-4)
        })

        it('The add function should correctly sum negative numbers with a zero, -34 + 0 = -34', () => {
            expect(add(-34, 0))
            .to.equal(-34)
        })

    })

    describe('Passing truthy and falsy values as parameters should raise a TypeError', () => {
        it('true + true should raise a TypeError', () => {
            assert.throws(() => add(true, true), TypeError)
        })

        it('true + false should raise a TypeError', () => {
            assert.throws(() => add(true, false), TypeError)
        })

        it('true + Number data type should raise a TypeError', () => {
            assert.throws(() => add(true, 5), TypeError)
        })

        it('Number + false data type should raise a TypeError', () => {
            assert.throws(() => add(5, false), TypeError)
        })

        it('Summing empty objects should raise a TypeError', () => {
            assert.throws(() => add({}, {}), TypeError)
        })

        it('Summing empty lists should raise a TypeError', () => {
            assert.throws(() => add([], []), TypeError)
        })

        it('Summing big int should raise a TypeError', () => {
            assert.throws(() => add(67676767676767n, 73737373737373n), TypeError)
        })
        
        it('Passing functions should raise a TypeError', () => {
            assert.throws(() => add(()=>{}, ()=>{}), TypeError)
        })
    })

    describe('Summing non-number types together should raise a TypeError', () => {
        it('Summing strings should raise a TypeError', () => {
            assert.throws(() => add('400', '200'), TypeError)
        })

        it('Summing string and a number raise a TypeError', () => {
            assert.throws(() => add(3.14, 'x'), TypeError)
        })

        it('Not passing parameters to add.js should cause it to reject the call', () => {
            assert.throws(() => add(), TypeError)
        })
    })


})