import { expect } from 'chai'
import isObject from '../src/isObject.js'


const ValidProductObject = {name: 'salmon', producer: 'BestSalmon', price: 13.50, quantity: 10}

describe('isObject Tests', () => {
    // Note: The assumption behind this function's tests is that 
    // when creating the products on the e-commerce website, the 
    // producers will be entering data that will be parsed to an object
    // The function has to verify that what was, supposedly, created by a producer's data
    // is an object.
   describe('Happy path test cases', () => {

        it('Should return true for a valid object data type in the context of the application', () => {
            expect(isObject(ValidProductObject)).to.be.equal(true)
        }) 
   })

   describe('Unhappy path test cases', () => {
        it('Should return false when given a function as a parameter, even though a function is an object in JavaScript', () => {
            expect(isObject(()=>{})).to.be.equal(false)
        })

        it('Should return false when given a string as a parameter', () => {
            expect(isObject('thisshouldbefalse')).to.be.equal(false)
        })

        it('Should return false when given undefined as a parameter', () => {
            expect(isObject(undefined)).to.be.equal(false)
        })

        it('Should return false when given null as a parameter', () => {
            expect(isObject(null)).to.be.equal(false)
        })

        it('Should return false when given a list of objects as a parameter, even though a list is an object in JavaScript', () => {
            expect(isObject([{name:'salmon', producer: 'BestSalmon', quantity: 10}])).to.be.equal(false)
        })

        it('Should return false when given a number as a parameter', () => {
            expect(isObject(2600)).to.be.equal(false)
        })

        it('Should return false when not given a parameter', () => {
            expect(isObject()).to.be.equal(false)
        })

        it('Should return false when given an empty object as a parameter because we do not want such products displayed on the website', () => {
            expect(isObject({}).to.be.equal(false))
        })
   })
   
})