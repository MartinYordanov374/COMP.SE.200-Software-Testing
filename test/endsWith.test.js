import { expect } from "chai";
import endsWith from "../src/endsWith.js";

describe('endsWith', function(){
    describe('1. Strings', function(){
        it('1.1 Ends with string', function(){
            expect(endsWith('abCd', 'Cd')).to.equal(true)
        })

        it('1.2 Case string', function(){
            expect(endsWith('abCd', 'cd')).to.equal(false)
        })

        it('1.3 Ends with not this string', function(){
            expect(endsWith('abcd', 'c')).to.equal(false)
        })
    })

    describe('2. Boundary value', function(){
        it('2.1 Whole string', function(){
            expect(endsWith('abc', 'abc')).to.equal(true)
        })

        it('2.2 End empty string', function(){
            expect(endsWith('abc', '')).to.equal(true)
        })

        it('2.3 Empty string contains empty string', function(){
            expect(endsWith('', '')).to.equal(true)
        })

        it('2.4 Empty string contains nothing', function(){
            expect(endsWith('', '3434')).to.equal(false)
        })

        it('2.5 Longer target string', function(){
            expect(endsWith('abc', 'abcd')).to.equal(false)
        })

    })

})