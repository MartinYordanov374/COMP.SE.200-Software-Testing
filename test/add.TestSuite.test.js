import { assert, expect } from 'chai'
import add from '../src/add.js'

describe('1. Add.js test from the documentation with additional test cases', () => {
    describe('1.1 Adding integers of various signs and magnitude', () => {
        it('1.1.1 The add function should return 7 for a=3 and b=4', () => {
            expect(add(3, 4))
            .to.equal(7)
        })

        it('1.1.2 The add function should return 5.85 for a=3.14 and b=2.71', () => {
            expect(add(3.14, 2.71))
            .to.equal(5.85)
        })

        it('1.1.3 The add function should work for huge integers', () => {
            expect(add(6767677676, 6767676767))
            .to.equal(13535354443)
        })

        it('1.1.4 The add function should sum negative and positive numbers, 0+(-1) = -1', () => {
            expect(add(0, -1))
            .to.equal(-1)
        })

        it('1.1.5 The add function handle zero sum correctly, 0+0 = 0', () => {
            expect(add(0,0))
            .to.equal(0)
        })

        it('1.1.6 The add function handle zero and a positive number sum correctly, 0+1 = 1', () => {
            expect(add(0,1))
            .to.equal(1)
        })

        it('1.1.7 The add function should correctly sum negative numbers, (-3)+(-1) = -4', () => {
            expect(add(-3, -1))
            .to.equal(-4)
        })

        it('1.1.8 The add function should correctly sum negative numbers with a zero, -34 + 0 = -34', () => {
            expect(add(-34, 0))
            .to.equal(-34)
        })

    })

    describe('1.2 Passing truthy and falsy values as parameters should raise a TypeError', () => {
        it('1.2.1 true + true should raise a TypeError', () => {
            assert.throws(() => add(true, true), TypeError)
        })

        it('1.2.2 true + false should raise a TypeError', () => {
            assert.throws(() => add(true, false), TypeError)
        })

        it('1.2.3 true + Number data type should raise a TypeError', () => {
            assert.throws(() => add(true, 5), TypeError)
        })

        it('1.2.4 Number + false data type should raise a TypeError', () => {
            assert.throws(() => add(5, false), TypeError)
        })

        it('1.2.5 Summing empty objects should raise a TypeError', () => {
            assert.throws(() => add({}, {}), TypeError)
        })

        it('1.2.6 Summing empty lists should raise a TypeError', () => {
            assert.throws(() => add([], []), TypeError)
        })

        it('1.2.7 Summing big int should raise a TypeError', () => {
            assert.throws(() => add(67676767676767n, 73737373737373n), TypeError)
        })
        
        it('1.2.8 Passing functions should raise a TypeError', () => {
            assert.throws(() => add(()=>{}, ()=>{}), TypeError)
        })
    })

    describe('1.3 Summing non-number types together should raise a TypeError', () => {
        it('1.3.1 Summing strings should raise a TypeError', () => {
            assert.throws(() => add('400', '200'), TypeError)
        })

        it('1.3.2 Summing string and a number raise a TypeError', () => {
            assert.throws(() => add(3.14, 'x'), TypeError)
        })

        it('1.3.3 Not passing parameters to add.js should cause it to reject the call', () => {
            assert.throws(() => add(), TypeError)
        })
    })


})