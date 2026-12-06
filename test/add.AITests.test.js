/**
 * Test suite for `add` — lodash-es
 *
 * Authored by Lumo (Proton's AI assistant).
 * Purpose: these tests exist to pin down `add`'s real behavior — including the
 * less obvious parts of `createMathOperation`, namely the undefined-argument
 * defaults, numeric coercion for non-string values, string concatenation when
 * either argument is a string, and the TypeError thrown for Symbols.
 *
 * Run with: npx mocha add.test.js
 * Requires: mocha, chai (v4+), ESM enabled ("type": "module" in package.json).
 */

import { expect } from 'chai'
import add from '../src/add.js' // adjust the relative path to where add.js lives

describe("add tests entirely written by Lumo (Proton's AI assistant)", () => {
  describe('basic addition', () => {
    it('adds two positive integers', () => {
      expect(add(6, 4)).to.equal(10)
    })

    it('adds negative numbers', () => {
      expect(add(-2, -3)).to.equal(-5)
    })

    it('handles zero as an operand', () => {
      expect(add(0, 7)).to.equal(7)
      expect(add(7, 0)).to.equal(7)
    })

    it('adds floating point numbers', () => {
      expect(add(1.5, 2.25)).to.equal(3.75)
    })

    it('preserves IEEE-754 floating point imprecision', () => {
      // Documenting actual JS behavior: this is NOT 0.3
      expect(add(0.1, 0.2)).to.equal(0.30000000000000004)
    })

    it('adds mixed signs', () => {
      expect(add(-5, 10)).to.equal(5)
    })
  })

  describe('undefined arguments and defaults', () => {
    it('returns the default value 0 when called with no arguments', () => {
      expect(add()).to.equal(0)
    })

    it('returns the second argument when the first is undefined', () => {
      expect(add(undefined, 5)).to.equal(5)
    })

    it('returns the first argument when the second is undefined', () => {
      expect(add(5, undefined)).to.equal(5)
    })

    it('returns the value uncoerced when only one argument is given', () => {
      // createMathOperation returns the defined operand as-is in this branch,
      // so no numeric conversion happens here.
      expect(add('5', undefined)).to.equal('5')
    })
  })

  describe('numeric coercion of non-number, non-string values', () => {
    it('treats null as 0', () => {
      expect(add(null, 2)).to.equal(2)
      expect(add(2, null)).to.equal(2)
    })

    it('treats booleans as 1 (true) and 0 (false)', () => {
      expect(add(true, true)).to.equal(2)
      expect(add(false, 5)).to.equal(5)
    })

    it('coerces single-element arrays to numbers', () => {
      expect(add([5], 1)).to.equal(6)
    })

    it('treats empty arrays as 0', () => {
      expect(add([], [])).to.equal(0)
    })

    it('propagates NaN when any operand is NaN', () => {
      expect(add(NaN, 5)).to.be.NaN
      expect(add(5, NaN)).to.be.NaN
    })

    it('handles Infinity and very large values', () => {
      expect(add(Number.MAX_VALUE, Number.MAX_VALUE)).to.equal(Infinity)
      expect(add(Infinity, 1)).to.equal(Infinity)
      expect(add(Infinity, -Infinity)).to.be.NaN
    })
  })

  describe('string operands concatenate (documented lodash behavior)', () => {
    // When EITHER argument is a string, createMathOperation converts BOTH
    // via toString and the operator becomes string concatenation.
    it('concatenates two string operands', () => {
      expect(add('5', '5')).to.equal('55')
    })

    it('concatenates when only one operand is a string', () => {
      expect(add(5, '5')).to.equal('55')
      expect(add('5', 5)).to.equal('55')
    })

    it('concatenates an array operand using its toString form', () => {
      expect(add('3', [5, 4])).to.equal('35,4')
    })

    it('concatenates a Symbol when the other operand is a string', () => {
      expect(add('3', Symbol('a'))).to.equal('3Symbol(a)')
    })
  })

  describe('values that cannot be coerced to numbers', () => {
    it('throws a TypeError for a Symbol operand', () => {
      expect(() => add(Symbol('1'), 1)).to.throw(TypeError)
      expect(() => add(1, Symbol('1'))).to.throw(TypeError)
    })

    it('throws for objects without a primitive number value', () => {
      expect(() => add({}, 1)).to.throw(TypeError)
    })
  })
})


/*
Human comment here:
While the AI definitely found test cases I did not think of (IEEE-754 floating point precision),
it seems to have failed to understand the point of the add function. 
It wrote test cases that check if concatenation works correctly, which is not 
what we expect with an e-commerce website. Two products of prices 200 and 400 eur
in the cart should result in a total of 600 eur, not '200400' eur.

The prompt I used to make it write tests for the file was as follows:

"write test cases for this function and document yourself - 
who you are and the purpose of using you. 
The cases should be written with mocha and chai."

What I also gave it was the source code of the add.js file.

Perhaps giving it context that this was supposed to be a function used 
in an e-commerce file, would've given it useful context to avoid such test cases.
*/