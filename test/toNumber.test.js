
import { expect } from 'chai'
import toNumber from '../src/toNumber.js'

describe('toNumber', function () {

  describe('1. Conversion of different data types', function () {

    it('1.1 Convert a non-numeric string to NaN', function () {
      expect(toNumber('test')).to.be.NaN
    })

    it('1.2 Convert an integer number', function () {
      expect(toNumber(5)).to.equal(5)
    })

    it('1.3 Convert a decimal number', function () {
      expect(toNumber(5.67)).to.equal(5.67)
    })

    it('1.3 Convert a negative number', function () {
      expect(toNumber(-5)).to.equal(-5)
    })

    it('1.4 Zero', function () {
      expect(toNumber(0)).to.equal(0)
    })

  })

  describe('2. Conversion of different number formats', function () {

    it('2.1 Convert a binary string to a number', function () {
      expect(toNumber('0b0010')).to.equal(2)
    })

    it('2.2 Convert an octal string to a number', function () {
      expect(toNumber('0o0010')).to.equal(8)
    })

    it('2.3 Convert a hexadecimal string to a number', function () {
      expect(toNumber('0xA')).to.equal(10)
    })

  })

  describe('3. Invalid number formats', function () {

    it('3.1 Negative hexadecimal string', function () {
      expect(toNumber('-0xA')).to.be.NaN
    })

    it('5.1 NAN', function () {
      expect(toNumber(NaN)).to.be.NaN
    })

    it('5.7 Undefined', function () {
        expect(toNumber(undefined)).to.be.NaN
    })

  })

  describe('4. Handling whitespace', function () {

    it('4.1 Trim leading and trailing whitespace', function () {
      expect(toNumber(' 132 ')).to.equal(132)
    })

    it('4.2 Tab', function () {
        expect(toNumber('\t123\t')).to.equal(123)
      })

      it('4.3 Newline', function () {
        expect(toNumber('\n123\n')).to.equal(123)
      })

      it('4.4 Empty string', function () {
        expect(toNumber('')).to.equal(0)
      })

      it('4.5 Only whitespace', function () {
        expect(toNumber('   ')).to.equal(0)
      })

    it('4.6 Double sign', function () {
      expect(toNumber('--132')).to.be.NaN
    })

  })

  describe('5. Boundary values', function() {
    

    it('5.2 Positive Infinity', function () {
      expect(toNumber(Infinity)).to.equal(Infinity)
    })

    it('5.3 Negative Infinity', function () {
      expect(toNumber(-Infinity)).to.equal(-Infinity)
    })

    it('5.4 Number.MIN_VALUE', function () {
      expect(toNumber(Number.MIN_VALUE)).to.equal(Number.MIN_VALUE)
    })

    it('5.5 Number.MAX_VALUE', function () {
      expect(toNumber(Number.MAX_VALUE)).to.equal(Number.MAX_VALUE)
    })

    it('5.6 Null', function () {
        expect(toNumber(null)).to.equal(0)
    })
  })

  describe('6. String conversions', function() {
    it('6.1 Positive integer', function () {
        expect(toNumber('5')).to.equal(5)
      })

      it('6.2 Negative integer', function () {
        expect(toNumber('-5')).to.equal(-5)
      })

      it('6.3 Positive decimal', function () {
        expect(toNumber('-1.1')).to.equal(-1.1)
      })

      it('6.4 Decimal without leading zero', function () {
        expect(toNumber('.5')).to.equal(0.5)
      })

      it('6.5 Decimal without trailing digits', function () {
        expect(toNumber('5.')).to.equal(5)
      })
    })

    describe('7. Invalid no numbers', function () {

        it('7.1 Alphanumeric string', function () {
            expect(toNumber('5abc')).to.be.NaN
        })

        it('7.2 Sign', function () {
            expect(toNumber('+')).to.be.NaN
        })

        it('7.3 Decimal point', function () {
            expect(toNumber('.')).to.be.NaN
        })

        it('7.4 Object', function () {
            expect(toNumber(Object())).to.be.NaN
        })

        it('7.4 True', function () {
            expect(toNumber(true)).to.be.NaN
        })

        it('7.4 False', function () {
            expect(toNumber(false)).to.be.NaN
        })

        it('7.4 Function', function () {
            expect(toNumber(function() {})).to.be.NaN
        })

    })

})
