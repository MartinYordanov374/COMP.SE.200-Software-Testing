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

    
    describe('3. Position - implementation checking', function(){
        it('3.1 Ends with position first', function(){
            expect(endsWith('abcd', 'd', 1)).to.equal(true)
        })

        it('3.2 Ends with position last', function(){
            expect(endsWith('abcd', 'd', 4)).to.equal(true)
        })

        it('3.3 Ends with position middle', function(){
            expect(endsWith('abcd', 'bc', 4)).to.equal(true)
        })

        it('3.4 Ends with position middle shorter target', function(){
            expect(endsWith('abcd', 'bc', 3)).to.equal(true)
        })

        it('3.5 Ends with position', function(){
            expect(endsWith('abcd', 'bc', 2)).to.equal(false)
        })

        it('3.6 Ends with further in the string - 3', function(){
            expect(endsWith('abcd', 'c', 2)).to.equal(true)
        })

        it('3.7 Ends with further - 2', function(){
            expect(endsWith('abc', 'b', 2)).to.equal(true)
        })

        it('3.8 Zero postion', function(){
            expect(endsWith('abc', 'a', 0)).to.equal(false)
        })

        it('3.9 Negative position', function () {
            expect(endsWith('abc', 'a', -2)).to.equal(false)
        }) 
    })
    
    describe('4. Wrong types', function(){
        it('4.1 Decimal position', function () {
            expect(endsWith('abc', 'c', 2.6)).to.equal(false)
        })

        it('4.2 Boolean position', function () {
            expect(endsWith('abc', 'c', true)).to.equal(false)
        })

        it('4.3 Boolean target', function () {
            expect(endsWith('true', true)).to.equal(false)
        })

        it('4.4 Undefined position', function () {
            expect(endsWith('abc', 'a', undefined)).to.equal(true);
        });

        it('4.5 Null position', function () {
            expect(endsWith('abc', 'a', null)).to.equal(false);
        });

        it('4.6 Nan position', function () {
            expect(endsWith('abc', 'a', NaN)).to.equal(false);
        });
    })

    describe('5. Error situations', function(){
        it('5.1 Undefined string -> TypeError', function () {
            expect(() => endsWith(undefined, 'a')).to.throw(TypeError);
        });

        it('5.2 Missing target -> TypeError', function () {
            expect(() => endsWith('abc')).to.throw(TypeError);
        });

        it('5.3 Numeric target', function () {
            expect(() => endsWith('123', 3)).to.throw(TypeError)
        })

        it('5.4 Null target', function () {
            expect(() => endsWith('abc', null)).to.throw(TypeError)
        })

        it('5.5 Array with matching character', function () {
            expect(() => endsWith('abc', ['c'])).to.throw(TypeError);
        });

        it('5.6 Array as string argument', function () {
            expect(() => endsWith(['a', 'b'], 'b')).to.throw(TypeError);
        });
    })
})