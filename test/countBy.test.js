import { expect } from 'chai'
import countBy from '../src/countBy.js'

describe('countBy', function(){

    describe('1. Correct collection inputs', function(){

        it('1.1 Return empty {} for empty array', function (){
            expect(countBy([], x => x)).to.deep.equal({});
        });

        it('1.2 Return empty {} for empty object', function (){
            expect(countBy({}, x => x)).to.deep.equal({});
        });

        it('1.3 One element collection', function(){
            expect(countBy([1], x => x)).to.deep.equal({'1': 1});
        });

        it('1.4 Count distinct keys', function(){
            expect(countBy([1,2], x => x)).to.deep.equal({'1': 1, '2': 1});
        });

        it('1.5 Count identical keys', function(){
            expect(countBy([1,1,2,2,2], x => x)).to.deep.equal({'1': 2, '2': 3});
        });

        it('1.6 Count an object collection', function () {
            expect(countBy({ a: 1, b: 2, c: 1 }, x => x)).to.deep.equal({ '1': 2, '2': 1 })
        });
    
    });

    describe('2. Different types', function (){
        it('2.1 Numbers', function(){
            expect(countBy([2,3,4], x => x % 2)).to.deep.equal({'0': 2, '1': 1})
        })

        it('2.2 String', function(){
            expect(countBy(['sw', 'hw', 'testing', 'sw'], x => x)).to.deep.equal({'sw': 2, 'hw': 1, 'testing': 1});
        })

        it('2.3 Boolean', function(){
            expect(countBy([true, false, false], x => x)).to.deep.equal({true: 1, false: 2})
        })
    })

    describe('3. Unexpected key input', function (){
        it('3.1 Null key', function(){
            expect(countBy([2,3], x => null)).to.deep.equal({null: 2})
        })

        it('3.2 Undefined key', function(){
            expect(countBy([1,2,3], x => undefined)).to.deep.equal({undefined: 3})
        })

        it('3.3 Special property name', function () {
            const result = countBy(['__proto__', '__proto__'], x => x)

            expect(Object.prototype.hasOwnProperty.call(result, '__proto__')).to.equal(true)
            expect(result['__proto__']).to.equal(2)
        })

        it('3.4 Different data types', function(){
            expect(countBy([1, '1', 1], x => x)).to.deep.equal({ '1': 3 })
        })
    })

    describe('4. Negative testing', function(){
        describe('4. Invalid collection', function(){
            it('Null collection - return {}', function(){
                expect(countBy(null, x => x)).to.deep.equal({})
            })

            it('Undefined collection - return {}', function(){
                expect(countBy(undefined, x => x)).to.deep.equal({})
            })

            it('', function(){
                expect()
            })
        })

        describe('Invalid iteratees', function () {
            it('Iteratee is null -> TypeError', function () {
                expect(() => countBy([1, 2], null)).to.throw(TypeError)
            })

            it('Iteratee is undefined -> TypeError', function () {
                expect(() => countBy([1, 2], undefined)).to.throw(TypeError)
            })

            it('Iteratee is a string -> TypeError', function () {
                expect(() => countBy([1, 2], 'test')).to.throw(TypeError)
            })

            it('Collection is empty and iteratee is invalid -> no error', function () {
                expect(countBy([], null)).to.deep.equal({})
            })

        })
    })

    describe('5. Whitebox testing', function(){

        it('Invoke iteratee', function () {
            const receivedValues = []
            const iteratee = function (value) {
                receivedValues.push(value)
                return value
            }
            countBy([1, 2, 3], iteratee)

            expect(receivedValues).to.deep.equal([1, 2, 3])
        })

        // TODO: Add subs
    })

});