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
})