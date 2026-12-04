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
            expect(countBy([1], x => x)).to.deep.equal({'1':1});
        });

        it('1.4 Count distinct keys', function(){
            expect(countBy([1,2], x => x)).to.deep.equal({'1':1, '2':1});
        });

        it('1.5 Count identical keys', function(){
            expect(countBy([1,1,2,2,2], x => x)).to.deep.equal({'1':2, '2':3});
        });

        it('Count an object collection', function () {
            expect(countBy({ a: 1, b: 2, c: 1 }, x => x)).to.deep.equal({ '1': 2, '2': 1 })
        });
    
    });

});