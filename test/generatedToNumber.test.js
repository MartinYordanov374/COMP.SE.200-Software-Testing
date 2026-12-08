import { expect } from 'chai'
import toNumber from '../src/toNumber.js'
describe('toNumber', function () {

  // =====================================================
  // 1. NUMBER INPUTS
  // =====================================================

  describe('1. Number inputs', function () {

    it('1.1 Positive integer', function () {
      expect(toNumber(5)).to.equal(5)
    })

    it('1.2 Negative integer', function () {
      expect(toNumber(-5)).to.equal(-5)
    })

    it('1.3 Positive decimal', function () {
      expect(toNumber(3.2)).to.equal(3.2)
    })

    it('1.4 Negative decimal', function () {
      expect(toNumber(-3.2)).to.equal(-3.2)
    })

    it('1.5 Zero', function () {
      expect(toNumber(0)).to.equal(0)
    })

    it('1.6 Negative zero', function () {
      expect(Object.is(toNumber(-0), -0)).to.equal(true)
    })

    it('1.7 NaN', function () {
      expect(toNumber(NaN)).to.be.NaN
    })

    it('1.8 Positive Infinity', function () {
      expect(toNumber(Infinity)).to.equal(Infinity)
    })

    it('1.9 Negative Infinity', function () {
      expect(toNumber(-Infinity)).to.equal(-Infinity)
    })

    it('1.10 Number.MIN_VALUE', function () {
      expect(toNumber(Number.MIN_VALUE)).to.equal(Number.MIN_VALUE)
    })

    it('1.11 Number.MAX_VALUE', function () {
      expect(toNumber(Number.MAX_VALUE)).to.equal(Number.MAX_VALUE)
    })

    it('1.12 Number.MAX_SAFE_INTEGER', function () {
      expect(toNumber(Number.MAX_SAFE_INTEGER))
        .to.equal(Number.MAX_SAFE_INTEGER)
    })

    it('1.13 Number.MIN_SAFE_INTEGER', function () {
      expect(toNumber(Number.MIN_SAFE_INTEGER))
        .to.equal(Number.MIN_SAFE_INTEGER)
    })
  })


  // =====================================================
  // 2. SYMBOL INPUTS
  // =====================================================

  describe('2. Symbol inputs', function () {

    it('2.1 Symbol with description', function () {
      expect(toNumber(Symbol('test'))).to.be.NaN
    })

    it('2.2 Symbol without description', function () {
      expect(toNumber(Symbol())).to.be.NaN
    })

    it('2.3 Symbol with empty description', function () {
      expect(toNumber(Symbol(''))).to.be.NaN
    })

    it('2.4 Boxed Symbol object', function () {
      expect(toNumber(Object(Symbol('test')))).to.be.NaN
    })
  })


  // =====================================================
  // 3. STRING INPUTS
  // =====================================================

  describe('3. String inputs', function () {

    describe('3.1 Valid decimal strings', function () {

      it('3.1.1 Positive integer string', function () {
        expect(toNumber('5')).to.equal(5)
      })

      it('3.1.2 Negative integer string', function () {
        expect(toNumber('-5')).to.equal(-5)
      })

      it('3.1.3 Positive decimal string', function () {
        expect(toNumber('3.2')).to.equal(3.2)
      })

      it('3.1.4 Negative decimal string', function () {
        expect(toNumber('-3.2')).to.equal(-3.2)
      })

      it('3.1.5 Zero string', function () {
        expect(toNumber('0')).to.equal(0)
      })

      it('3.1.6 Decimal without leading zero', function () {
        expect(toNumber('.5')).to.equal(0.5)
      })

      it('3.1.7 Decimal without trailing digits', function () {
        expect(toNumber('5.')).to.equal(5)
      })

      it('3.1.8 Scientific notation', function () {
        expect(toNumber('1e3')).to.equal(1000)
      })

      it('3.1.9 Negative scientific notation', function () {
        expect(toNumber('-1e3')).to.equal(-1000)
      })

    })


    describe('3.2 Hexadecimal strings', function () {

      it('3.2.1 Valid hexadecimal string', function () {
        expect(toNumber('0x10')).to.equal(16)
      })

      it('3.2.2 Uppercase hexadecimal string', function () {
        expect(toNumber('0XFF')).to.equal(255)
      })

      it('3.2.3 Hexadecimal string containing letters', function () {
        expect(toNumber('0xAB')).to.equal(171)
      })

      it('3.2.4 Negative hexadecimal string', function () {
        expect(toNumber('-0x10')).to.be.NaN
      })

      it('3.2.5 Positive signed hexadecimal string', function () {
        expect(toNumber('+0x10')).to.be.NaN
      })

      it('3.2.6 Invalid hexadecimal string', function () {
        expect(toNumber('0xGG')).to.be.NaN
      })

      it('3.2.7 Incomplete hexadecimal string', function () {
        expect(toNumber('0x')).to.be.NaN
      })

    })


    describe('3.3 Binary strings', function () {

      it('3.3.1 Valid binary string', function () {
        expect(toNumber('0b1010')).to.equal(10)
      })

      it('3.3.2 Binary string containing only zeros', function () {
        expect(toNumber('0b000')).to.equal(0)
      })

      it('3.3.3 Binary string containing only ones', function () {
        expect(toNumber('0b111')).to.equal(7)
      })

      it('3.3.4 Binary string with invalid digit', function () {
        expect(toNumber('0b102')).to.be.NaN
      })

      it('3.3.5 Incomplete binary string', function () {
        expect(toNumber('0b')).to.be.NaN
      })

      it('3.3.6 Signed binary string', function () {
        expect(toNumber('-0b101')).to.be.NaN
      })

    })


    describe('3.4 Octal strings', function () {

      it('3.4.1 Valid octal string', function () {
        expect(toNumber('0o10')).to.equal(8)
      })

      it('3.4.2 Octal string containing only zeros', function () {
        expect(toNumber('0o000')).to.equal(0)
      })

      it('3.4.3 Octal string containing maximum valid digit', function () {
        expect(toNumber('0o777')).to.equal(511)
      })

      it('3.4.4 Octal string with invalid digit', function () {
        expect(toNumber('0o89')).to.be.NaN
      })

      it('3.4.5 Incomplete octal string', function () {
        expect(toNumber('0o')).to.be.NaN
      })

      it('3.4.6 Signed octal string', function () {
        expect(toNumber('-0o10')).to.be.NaN
      })

    })


    describe('3.5 Whitespace handling', function () {

      it('3.5.1 Leading whitespace', function () {
        expect(toNumber(' 5')).to.equal(5)
      })

      it('3.5.2 Trailing whitespace', function () {
        expect(toNumber('5 ')).to.equal(5)
      })

      it('3.5.3 Leading and trailing whitespace', function () {
        expect(toNumber(' 5 ')).to.equal(5)
      })

      it('3.5.4 Tab characters', function () {
        expect(toNumber('\t5\t')).to.equal(5)
      })

      it('3.5.5 Newline characters', function () {
        expect(toNumber('\n5\n')).to.equal(5)
      })

      it('3.5.6 Empty string', function () {
        expect(toNumber('')).to.equal(0)
      })

      it('3.5.7 String containing only whitespace', function () {
        expect(toNumber('   ')).to.equal(0)
      })

    })


    describe('3.6 Invalid strings', function () {

      it('3.6.1 Alphabetic string', function () {
        expect(toNumber('abc')).to.be.NaN
      })

      it('3.6.2 Alphanumeric string', function () {
        expect(toNumber('123abc')).to.be.NaN
      })

      it('3.6.3 Multiple decimal points', function () {
        expect(toNumber('1.2.3')).to.be.NaN
      })

      it('3.6.4 Multiple signs', function () {
        expect(toNumber('--5')).to.be.NaN
      })

      it('3.6.5 String containing internal whitespace', function () {
        expect(toNumber('1 2')).to.be.NaN
      })

      it('3.6.6 String containing only a sign', function () {
        expect(toNumber('+')).to.be.NaN
      })

      it('3.6.7 String containing only a decimal point', function () {
        expect(toNumber('.')).to.be.NaN
      })

    })

  })


  // =====================================================
  // 4. BOOLEAN, NULL AND UNDEFINED INPUTS
  // =====================================================

  describe('4. Boolean, null and undefined inputs', function () {

    describe('4.1 Boolean inputs', function () {

      it('4.1.1 True', function () {
        expect(toNumber(true)).to.equal(1)
      })

      it('4.1.2 False', function () {
        expect(toNumber(false)).to.equal(0)
      })

    })


    describe('4.2 Null and undefined inputs', function () {

      it('4.2.1 Null', function () {
        expect(toNumber(null)).to.equal(0)
      })

      it('4.2.2 Undefined', function () {
        expect(toNumber(undefined)).to.be.NaN
      })

    })

  })


  // =====================================================
  // 5. OBJECT INPUTS
  // =====================================================

  describe('5. Object inputs', function () {

    describe('5.1 Number objects', function () {

      it('5.1.1 Positive Number object', function () {
        expect(toNumber(new Number(5))).to.equal(5)
      })

      it('5.1.2 Negative Number object', function () {
        expect(toNumber(new Number(-5))).to.equal(-5)
      })

      it('5.1.3 Zero Number object', function () {
        expect(toNumber(new Number(0))).to.equal(0)
      })

    })


    describe('5.2 String objects', function () {

      it('5.2.1 Numeric String object', function () {
        expect(toNumber(new String('5'))).to.equal(5)
      })

      it('5.2.2 Invalid String object', function () {
        expect(toNumber(new String('abc'))).to.be.NaN
      })

    })


    describe('5.3 Objects with custom valueOf()', function () {

      it('5.3.1 valueOf() returns a number', function () {
        const obj = {
          valueOf: function () {
            return 5
          }
        }

        expect(toNumber(obj)).to.equal(5)
      })

      it('5.3.2 valueOf() returns a numeric string', function () {
        const obj = {
          valueOf: function () {
            return '5'
          }
        }

        expect(toNumber(obj)).to.equal(5)
      })

      it('5.3.3 valueOf() returns an object', function () {
        const obj = {
          valueOf: function () {
            return {}
          },
          toString: function () {
            return '10'
          }
        }

        expect(toNumber(obj)).to.be.NaN
      })

      it('5.3.4 valueOf() returns null', function () {
        const obj = {
          valueOf: function () {
            return null
          }
        }

        expect(toNumber(obj)).to.equal(0)
      })

    })


    describe('5.4 Objects without a usable valueOf()', function () {

      it('5.4.1 Object with non-function valueOf property', function () {
        const obj = {
          valueOf: 5,
          toString: function () {
            return '10'
          }
        }

        expect(toNumber(obj)).to.equal(10)
      })

      it('5.4.2 Plain empty object', function () {
        expect(toNumber({})).to.be.NaN
      })

      it('5.4.3 Array containing a number', function () {
        expect(toNumber([5])).to.equal(5)
      })

      it('5.4.4 Empty array', function () {
        expect(toNumber([])).to.equal(0)
      })

      it('5.4.5 Array containing multiple numbers', function () {
        expect(toNumber([1, 2])).to.be.NaN
      })

    })

  })


  // =====================================================
  // 6. FUNCTION INPUTS
  // =====================================================

  describe('6. Function inputs', function () {

    it('6.1 Function without numeric conversion', function () {
      expect(toNumber(function () {})).to.be.NaN
    })

  })


  // =====================================================
  // 7. ERROR SITUATIONS
  // =====================================================

  describe('7. Error situations', function () {

    it('7.1 BigInt input should throw TypeError', function () {
      expect(function () {
        toNumber(BigInt(10))
      }).to.throw(TypeError)
    })

    it('7.2 Object with valueOf() throwing an error', function () {
      const obj = {
        valueOf: function () {
          throw new Error('valueOf error')
        }
      }

      expect(function () {
        toNumber(obj)
      }).to.throw('valueOf error')
    })

    it('7.3 Object with toString() throwing an error', function () {
      const obj = {
        valueOf: function () {
          return {}
        },
        toString: function () {
          throw new Error('toString error')
        }
      }

      expect(function () {
        toNumber(obj)
      }).to.throw('toString error')
    })

    it('7.4 Object with valueOf() returning a Symbol', function () {
      const obj = {
        valueOf: function () {
          return Symbol('test')
        }
      }

      expect(function () {
        toNumber(obj)
      }).to.throw(TypeError)
    })

  })


  // =====================================================
  // 8. ADDITIONAL EDGE CASES
  // =====================================================

  describe('8. Additional edge cases', function () {

    describe('8.1 Unicode whitespace', function () {

      it('8.1.1 Non-breaking space before number', function () {
        expect(toNumber('\u00A05')).to.equal(5)
      })

      it('8.1.2 Non-breaking space after number', function () {
        expect(toNumber('5\u00A0')).to.equal(5)
      })

      it('8.1.3 Unicode whitespace around number', function () {
        expect(toNumber('\u00A05\u00A0')).to.equal(5)
      })

      it('8.1.4 Zero-width space should produce NaN', function () {
        expect(toNumber('\u200B5')).to.be.NaN
      })

    })


    describe('8.2 Strings with leading zeros', function () {

      it('8.2.1 Integer string with leading zeros', function () {
        expect(toNumber('00123')).to.equal(123)
      })

      it('8.2.2 Decimal string with leading zeros', function () {
        expect(toNumber('0005.25')).to.equal(5.25)
      })

      it('8.2.3 String containing only zeros', function () {
        expect(toNumber('00000')).to.equal(0)
      })

    })


    describe('8.3 Strings with numeric separators', function () {

      it('8.3.1 Integer with numeric separator', function () {
        expect(toNumber('1_000')).to.be.NaN
      })

      it('8.3.2 Decimal with numeric separator', function () {
        expect(toNumber('1_000.50')).to.be.NaN
      })

      it('8.3.3 Multiple numeric separators', function () {
        expect(toNumber('1_000_000')).to.be.NaN
      })

    })


    describe('8.4 Arrays with special values', function () {

      it('8.4.1 Array containing null', function () {
        expect(toNumber([null])).to.equal(0)
      })

      it('8.4.2 Nested array containing a number', function () {
        expect(toNumber([[5]])).to.equal(5)
      })

      it('8.4.3 Nested empty array', function () {
        expect(toNumber([[]])).to.equal(0)
      })

      it('8.4.4 Array containing undefined', function () {
        expect(toNumber([undefined])).to.be.NaN
      })

      it('8.4.5 Array containing multiple null values', function () {
        expect(toNumber([null, null])).to.be.NaN
      })

    })


    describe('8.5 Objects with inherited valueOf()', function () {

      it('8.5.1 Inherited valueOf() returns a number', function () {
        const prototype = {
          valueOf: function () {
            return 15
          }
        }

        const obj = Object.create(prototype)

        expect(toNumber(obj)).to.equal(15)
      })

      it('8.5.2 Inherited valueOf() returns a numeric string', function () {
        const prototype = {
          valueOf: function () {
            return '25'
          }
        }

        const obj = Object.create(prototype)

        expect(toNumber(obj)).to.equal(25)
      })

      it('8.5.3 Inherited valueOf() returns an object', function () {
        const prototype = {
          valueOf: function () {
            return {}
          }
        }

        const obj = Object.create(prototype)

        expect(toNumber(obj)).to.be.NaN
      })

    })


    describe('8.6 Objects with overridden Symbol.toPrimitive', function () {

      it('8.6.1 Symbol.toPrimitive returns a number', function () {
        const obj = {
          [Symbol.toPrimitive]: function () {
            return 10
          }
        }

        expect(toNumber(obj)).to.equal(10)
      })

      it('8.6.2 Symbol.toPrimitive returns a numeric string', function () {
        const obj = {
          [Symbol.toPrimitive]: function () {
            return '20'
          }
        }

        expect(toNumber(obj)).to.equal(20)
      })

      it('8.6.3 Symbol.toPrimitive returns an invalid string', function () {
        const obj = {
          [Symbol.toPrimitive]: function () {
            return 'abc'
          }
        }

        expect(toNumber(obj)).to.be.NaN
      })

      it('8.6.4 Symbol.toPrimitive returns a Symbol', function () {
        const obj = {
          [Symbol.toPrimitive]: function () {
            return Symbol('test')
          }
        }

        expect(function () {
          toNumber(obj)
        }).to.throw(TypeError)
      })

      it('8.6.5 Symbol.toPrimitive throws an error', function () {
        const obj = {
          [Symbol.toPrimitive]: function () {
            throw new Error('Conversion error')
          }
        }

        expect(function () {
          toNumber(obj)
        }).to.throw('Conversion error')
      })

    })


    describe('8.7 Objects with null valueOf property', function () {

      it('8.7.1 valueOf is null and toString returns a number', function () {
        const obj = {
          valueOf: null,
          toString: function () {
            return '30'
          }
        }

        expect(toNumber(obj)).to.equal(30)
      })

      it('8.7.2 valueOf is null and toString returns an invalid string', function () {
        const obj = {
          valueOf: null,
          toString: function () {
            return 'abc'
          }
        }

        expect(toNumber(obj)).to.be.NaN
      })

      it('8.7.3 valueOf is null and toString throws an error', function () {
        const obj = {
          valueOf: null,
          toString: function () {
            throw new Error('toString error')
          }
        }

        expect(function () {
          toNumber(obj)
        }).to.throw('toString error')
      })

    })

  })

})
