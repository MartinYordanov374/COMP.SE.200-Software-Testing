import { expect } from "chai";
import castArray from "../src/castArray.js";

describe('castArray', function() {
    describe('1. Cast input as array', function(){
        it('1.1 Number', function(){
            expect(castArray(1)).to.deep.equal([1])
        })

        it('1.2 String', function(){
            expect(castArray('abc')).to.deep.equal(['abc'])
        })

        it('1.3 Dictionary', function(){
            expect(castArray({a: 1})).to.deep.equal([{a: 1}])
        })

        it('1.4 Null', function(){
            expect(castArray(null)).to.deep.equal([null])
        })

        it('1.5 Undefined', function(){
            expect(castArray(undefined)).to.deep.equal([undefined])
        })

        it('1.6 Empty', function(){
            expect(castArray()).to.deep.equal([])
        })

        it('1.5 Boolean', function(){
            expect(castArray(true)).to.deep.equal([true])
        })

        it('1.6 Date', function () {
            const date = new Date()
            expect(castArray(date)).to.deep.equal([date])
      })
    })

    describe('2. Array', function(){
        it('2.1 Array', function(){
            const myd = [1, 2, 3]
            expect(castArray(myd)).to.equal(myd)
        })

        it('2.2 Array', function(){
            const myd = [1, 2, [1, "fhi"]]
            expect(castArray(myd)).to.equal(myd)
        })
        
    })

    describe('3. Multiple arguments', function () {
        it('3.1 First argument', function () {
            expect(castArray(1, 2, 3)).to.deep.equal([1])
        })

        it('3.2 Ignore additional arguments', function () {
            const arr = [1, 2]
            expect(castArray(arr, 2, 3)).to.equal(arr)
        })
    })
})