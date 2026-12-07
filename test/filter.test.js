import { expect, assert } from 'chai'
import filter from '../src/filter.js'

// TODO: Change the naming convention to something more readable and intuitive
// TODO: Use numbers for each test suite and case
const TestingList = [
        {name: 'bike', producer: 'BestBikes', inStock: true}, 
        {name: 'shovel', producer: 'BestShovels', inStock: true},
        {name: 'salmon', producer: 'BestSalmon', inStock: false},
        {name: 'BetterSalmon', producer: 'BestSalmon', inStock: true},
        {name: 'e-bike', producer: 'BestBikes', inStock: true}
]

describe('1. Filtering tests', () => {
    describe('1.1 Happy paths', () => {
        it('1.1.1 Function should return all in-stock items', () => {
            expect(filter(TestingList, (product) => product.inStock == true)).to.deep.equal([
                    {name: 'bike', producer: 'BestBikes', inStock: true}, 
                    {name: 'shovel', producer: 'BestShovels', inStock: true},
                    {name: 'BetterSalmon', producer: 'BestSalmon', inStock: true},
                    {name: 'e-bike', producer: 'BestBikes', inStock: true}
                ])
        })

        it('1.1.2 Function should return all in-stock items from the same producer', () => {
             expect(filter(TestingList, (product) => {return product.inStock == true && product.producer == 'BestSalmon'}))
             .to.deep.equal([{name: 'BetterSalmon', producer: 'BestSalmon', inStock: true}])
        })

        it('1.1.3 Function should return an empty list for filters that have no product matches', () => {
             expect(filter(TestingList, (product) => {return product.inStock == true && product.name == 'salmon'})).to.deep.equal([[]])
        })

        // NOTE: The assumption here is that if no filter is selected,
        // then the user sees all product items available. 
        // NOTE: This test does not take pagination into account 
        it('1.1.4 Function should return all products available if no filter is specified (pagination not taken into account)', () => {
             expect(filter(TestingList, (product) => true)).to.deep.equal(TestingList)
        })

        it('1.1.5 Function should be able to handle no products on the website and return an empty list', () => {
             expect(filter([], (product) => true)).to.deep.equal([[]])
        })
    })

    describe('1.2 Not happy paths', () => {
        // should not work with invalid filters (nan, undefined, null, empty strings, non-existent properties, etc.)
        // should not return the items in a different order than they are in the primary list
        describe('1.2.1 Function returns an empty array as a result if invalid filters are used', () => {
            it('1.2.2 NaN as a filter should cause an empty array to be returned', () => {
                expect(filter(TestingList, 
                (product) => NaN)).to.deep.equal([[]])
            })

            it('1.2.3 undefined as a filter should cause an empty array to be returned', () => {
                expect(filter(TestingList, 
                (product) => undefined)).to.deep.equal([[]])
            })

            it('1.2.4 null as a filter should cause an empty array to be returned', () => {
                expect(filter(TestingList,
                (product) => null)).to.deep.equal([[]])
            })

            it('1.2.5 Empty string as a filter should cause an empty array to be returned', () => {
                expect(filter(TestingList, 
                (product) => '')).to.deep.equal([[]])
            })

            it('1.2.6 Non-existent product properties as a filter should cause an empty array to be returned', () => {
                expect(filter(TestingList,
                (product) => product.price)).to.deep.equal([[]])
            })
        })
    })
})