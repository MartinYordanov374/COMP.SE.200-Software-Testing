import { expect } from 'chai'
import slice from '../src/slice.js'


// NOTE: This function is assumed to be used when product pagination happens.
// The assumption is that the user will search for some products (with or without filter)
// and only some of them will be displayed on the first page

const productsToDisplayPerPage = 3 
const SampleListOfProducts = [
    {name:'salmon', price:10, quantity: 10},
    {name:'apple', price:0.12, quantity: 10},
    {name:'shrimp', price:0.02, quantity: 0},
    {name:'orange', price:10, quantity: 10},
    {name:'banana', price:1.90, quantity: 10},
    {name:'avocado', price:5, quantity: 20}
]

describe('1. Slice(pagination) tests', () => {
    describe('1.2 Happy path test cases', () => {
        it('1.2.1 Pagination should display only 3 products from the product list per page with no filters applied', () => {
            expect(slice(SampleListOfProducts, 0, productsToDisplayPerPage)).to.deep.equal(
                [
                    {name:'salmon', price:10, quantity: 10},
                    {name:'apple', price:0.12, quantity: 10},
                    {name:'shrimp', price:0.02, quantity: 0}
                ]
            )
        })

        describe('1.2.1.1 Pagination should display a user specified amount of products from the product list', () => {
            it('1.2.1.1.1 Pagination should display 1 item per page if the user specifies four products', () => {
                expect(slice(SampleListOfProducts, 0, 1)).to.deep.equal(
                    [
                        {name:'salmon', price:10, quantity: 10}
                    ]
            )})

            it('1.2.1.1.2. Pagination should display 6 item per page if the user specifies fix products', () => {
                expect(slice(SampleListOfProducts, 0, 6)).to.deep.equal(
                    [
                        {name:'salmon', price:10, quantity: 10},
                        {name:'apple', price:0.12, quantity: 10},
                        {name:'shrimp', price:0.02, quantity: 0},
                        {name:'orange', price:10, quantity: 10},
                        {name:'banana', price:1.90, quantity: 10},
                        {name:'avocado', price:5, quantity: 20}
                    ]
                )
            })
        })
    })

    describe('1.3 Not happy path test cases', () => {

        it('1.3.1 Pagination should not display more products per page than the total amount of products available', () => {
                expect(slice(SampleListOfProducts, 0, 10).length).to.be.lessThan(SampleListOfProducts.length)
        })
        
    })
})