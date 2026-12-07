import { expect } from 'chai'
import drop from '../src/drop.js'
import isEmpty from '../src/isEmpty.js'

const shoppingCartList = [
    {productName: 'salmon', price:34},
    {productName: 'apple', price:2},
    {productName: 'banana', price:100},
    {productName: 'avocado', price:1},
    {productName: 'chips', price:5},
    {productName: 'chocolate', price:3}
]

const EmptyShoppingCart = []
// NOTE: Since the drop function removes the first N items, we assume that
// the user also removes them in such an order

describe('1 IsEmpty tests for shopping cart', () => {
        it('1.1 Shopping cart should not be detected as empty if it is not empty', () => {
            expect(isEmpty(shoppingCartList)).to.be.equal(false)
        })

        it('1.2 Shopping cart should be detected as empty after user removes all products from it', () => {
            const EmptiedShoppingCart = drop(shoppingCartList, shoppingCartList.length)
            expect(isEmpty(EmptiedShoppingCart)).to.be.equal(true)
        })

        it('1.3 Shopping cart should not be detected as empty after user removes less products than it initially had', () => {
            const EmptiedShoppingCart = drop(shoppingCartList, 3)
            expect(isEmpty(EmptiedShoppingCart)).to.be.equal(false)
        })

        it('1.4 An already empty shopping cart should be detected as empty', () => {
            expect(isEmpty(EmptyShoppingCart)).to.be.equal(true)
        })

        it('1.5 Removing zero items should not affect the shopping cart if it already contains products', () => {
            const UpdatedShoppingCart = drop(shoppingCartList, 0)
            expect(isEmpty(UpdatedShoppingCart)).to.be.equal(false)
        })

        it('1.6 Removing zero items should not affect the shopping cart if it is already empty', () => {
            const UpdatedShoppingCart = drop(EmptyShoppingCart, 0)
            expect(isEmpty(UpdatedShoppingCart)).to.be.equal(true)
        })

        it('1.7 Removing N amount of items removes them from the zeroth index in the shopping cart onward', () => {
            const UpdatedShoppingCart = drop(shoppingCartList, 2)
            expect(UpdatedShoppingCart).to.deep.equal([
                {productName: 'banana', price:100},
                {productName: 'avocado', price:1},
                {productName: 'chips', price:5},
                {productName: 'chocolate', price:3}
            ])
        })

        it('1.8 Users should be able to clear their shopping cart', () => {
            const UpdatedShoppingCart = drop(shoppingCartList, 20)
            expect(UpdatedShoppingCart).to.deep.equal([])
        })
    })