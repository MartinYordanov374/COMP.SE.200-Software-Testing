import { expect } from 'chai'
import filter from '../src/filter.js'

describe('Filtering tests', () => {
    describe('Happy paths', () => {
        it('Function should return all in-stock items', () => {
            expect(filter([
                    {name: 'bike', producer: 'BestBikes', inStock: true}, 
                    {name: 'shovel', producer: 'BestShovels', inStock: true},
                    {name: 'salmon', producer: 'BestSalmon', inStock: false},
                    {name: 'e-bike', producer: 'BestBikes', inStock: true}
                ], (product) => product.inStock == true)).to.deep.equal([
                    {name: 'bike', producer: 'BestBikes', inStock: true}, 
                    {name: 'shovel', producer: 'BestShovels', inStock: true},
                    {name: 'e-bike', producer: 'BestBikes', inStock: true}
                ])
            
        })

        it('Function should return all in-stock items from the same producer', () => {
             expect(filter([
                    {name: 'bike', producer: 'BestBikes', inStock: true}, 
                    {name: 'shovel', producer: 'BestShovels', inStock: true},
                    {name: 'salmon', producer: 'BestSalmon', inStock: false},
                    {name: 'BetterSalmon', producer: 'BestSalmon', inStock: true},
                    {name: 'e-bike', producer: 'BestBikes', inStock: true}
                ], (product) => {return product.inStock == true && product.producer == 'BestSalmon'})).to.deep.equal([
                        {name: 'BetterSalmon', producer: 'BestSalmon', inStock: true}
                ])
        })

        it('Function should return an empty list for filters that have no product matches', () => {
             expect(filter([
                    {name: 'bike', producer: 'BestBikes', inStock: true}, 
                    {name: 'shovel', producer: 'BestShovels', inStock: true},
                    {name: 'salmon', producer: 'BestSalmon', inStock: false},
                    {name: 'BetterSalmon', producer: 'BestSalmon', inStock: true},
                    {name: 'e-bike', producer: 'BestBikes', inStock: true}
                ], (product) => {return product.inStock == true && product.name == 'salmon'})).to.deep.equal([[]])
        })

        // NOTE: The assumption here is that if no filter is selected,
        // then the user sees all product items available. 
        // NOTE: This test does not take pagination into account 
        it('Function should return all products available if no filter is specified (pagination not taken into account)', () => {
             expect(filter([
                    {name: 'bike', producer: 'BestBikes', inStock: true}, 
                    {name: 'shovel', producer: 'BestShovels', inStock: true},
                    {name: 'salmon', producer: 'BestSalmon', inStock: false},
                    {name: 'BetterSalmon', producer: 'BestSalmon', inStock: true},
                    {name: 'e-bike', producer: 'BestBikes', inStock: true}
                ], (product) => true)).to.deep.equal([
                        {name: 'bike', producer: 'BestBikes', inStock: true}, 
                        {name: 'shovel', producer: 'BestShovels', inStock: true},
                        {name: 'salmon', producer: 'BestSalmon', inStock: false},
                        {name: 'BetterSalmon', producer: 'BestSalmon', inStock: true},
                        {name: 'e-bike', producer: 'BestBikes', inStock: true}
                ])
        })

        it('Function should be able to handle no products on the website and return an empty list', () => {
             expect(filter([], (product) => true)).to.deep.equal([[]])
        })
    })
})