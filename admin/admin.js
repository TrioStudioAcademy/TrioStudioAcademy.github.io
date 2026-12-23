(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/can-promise.js
  var require_can_promise = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/can-promise.js"(exports, module) {
      module.exports = function() {
        return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/utils.js
  var require_utils = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/utils.js"(exports) {
      var toSJISFunction;
      var CODEWORDS_COUNT = [
        0,
        // Not used
        26,
        44,
        70,
        100,
        134,
        172,
        196,
        242,
        292,
        346,
        404,
        466,
        532,
        581,
        655,
        733,
        815,
        901,
        991,
        1085,
        1156,
        1258,
        1364,
        1474,
        1588,
        1706,
        1828,
        1921,
        2051,
        2185,
        2323,
        2465,
        2611,
        2761,
        2876,
        3034,
        3196,
        3362,
        3532,
        3706
      ];
      exports.getSymbolSize = function getSymbolSize(version) {
        if (!version) throw new Error('"version" cannot be null or undefined');
        if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
        return version * 4 + 17;
      };
      exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
        return CODEWORDS_COUNT[version];
      };
      exports.getBCHDigit = function(data) {
        let digit = 0;
        while (data !== 0) {
          digit++;
          data >>>= 1;
        }
        return digit;
      };
      exports.setToSJISFunction = function setToSJISFunction(f) {
        if (typeof f !== "function") {
          throw new Error('"toSJISFunc" is not a valid function.');
        }
        toSJISFunction = f;
      };
      exports.isKanjiModeEnabled = function() {
        return typeof toSJISFunction !== "undefined";
      };
      exports.toSJIS = function toSJIS(kanji) {
        return toSJISFunction(kanji);
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/error-correction-level.js
  var require_error_correction_level = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
      exports.L = { bit: 1 };
      exports.M = { bit: 0 };
      exports.Q = { bit: 3 };
      exports.H = { bit: 2 };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "l":
          case "low":
            return exports.L;
          case "m":
          case "medium":
            return exports.M;
          case "q":
          case "quartile":
            return exports.Q;
          case "h":
          case "high":
            return exports.H;
          default:
            throw new Error("Unknown EC Level: " + string);
        }
      }
      exports.isValid = function isValid(level) {
        return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
      };
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/bit-buffer.js
  var require_bit_buffer = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
      function BitBuffer() {
        this.buffer = [];
        this.length = 0;
      }
      BitBuffer.prototype = {
        get: function(index) {
          const bufIndex = Math.floor(index / 8);
          return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
        },
        put: function(num, length) {
          for (let i = 0; i < length; i++) {
            this.putBit((num >>> length - i - 1 & 1) === 1);
          }
        },
        getLengthInBits: function() {
          return this.length;
        },
        putBit: function(bit) {
          const bufIndex = Math.floor(this.length / 8);
          if (this.buffer.length <= bufIndex) {
            this.buffer.push(0);
          }
          if (bit) {
            this.buffer[bufIndex] |= 128 >>> this.length % 8;
          }
          this.length++;
        }
      };
      module.exports = BitBuffer;
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/bit-matrix.js
  var require_bit_matrix = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
      function BitMatrix(size) {
        if (!size || size < 1) {
          throw new Error("BitMatrix size must be defined and greater than 0");
        }
        this.size = size;
        this.data = new Uint8Array(size * size);
        this.reservedBit = new Uint8Array(size * size);
      }
      BitMatrix.prototype.set = function(row, col, value, reserved) {
        const index = row * this.size + col;
        this.data[index] = value;
        if (reserved) this.reservedBit[index] = true;
      };
      BitMatrix.prototype.get = function(row, col) {
        return this.data[row * this.size + col];
      };
      BitMatrix.prototype.xor = function(row, col, value) {
        this.data[row * this.size + col] ^= value;
      };
      BitMatrix.prototype.isReserved = function(row, col) {
        return this.reservedBit[row * this.size + col];
      };
      module.exports = BitMatrix;
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/alignment-pattern.js
  var require_alignment_pattern = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      exports.getRowColCoords = function getRowColCoords(version) {
        if (version === 1) return [];
        const posCount = Math.floor(version / 7) + 2;
        const size = getSymbolSize(version);
        const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
        const positions = [size - 7];
        for (let i = 1; i < posCount - 1; i++) {
          positions[i] = positions[i - 1] - intervals;
        }
        positions.push(6);
        return positions.reverse();
      };
      exports.getPositions = function getPositions(version) {
        const coords = [];
        const pos = exports.getRowColCoords(version);
        const posLength = pos.length;
        for (let i = 0; i < posLength; i++) {
          for (let j = 0; j < posLength; j++) {
            if (i === 0 && j === 0 || // top-left
            i === 0 && j === posLength - 1 || // bottom-left
            i === posLength - 1 && j === 0) {
              continue;
            }
            coords.push([pos[i], pos[j]]);
          }
        }
        return coords;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/finder-pattern.js
  var require_finder_pattern = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
      var getSymbolSize = require_utils().getSymbolSize;
      var FINDER_PATTERN_SIZE = 7;
      exports.getPositions = function getPositions(version) {
        const size = getSymbolSize(version);
        return [
          // top-left
          [0, 0],
          // top-right
          [size - FINDER_PATTERN_SIZE, 0],
          // bottom-left
          [0, size - FINDER_PATTERN_SIZE]
        ];
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/mask-pattern.js
  var require_mask_pattern = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
      exports.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
      };
      var PenaltyScores = {
        N1: 3,
        N2: 3,
        N3: 40,
        N4: 10
      };
      exports.isValid = function isValid(mask) {
        return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
      };
      exports.from = function from(value) {
        return exports.isValid(value) ? parseInt(value, 10) : void 0;
      };
      exports.getPenaltyN1 = function getPenaltyN1(data) {
        const size = data.size;
        let points = 0;
        let sameCountCol = 0;
        let sameCountRow = 0;
        let lastCol = null;
        let lastRow = null;
        for (let row = 0; row < size; row++) {
          sameCountCol = sameCountRow = 0;
          lastCol = lastRow = null;
          for (let col = 0; col < size; col++) {
            let module2 = data.get(row, col);
            if (module2 === lastCol) {
              sameCountCol++;
            } else {
              if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
              lastCol = module2;
              sameCountCol = 1;
            }
            module2 = data.get(col, row);
            if (module2 === lastRow) {
              sameCountRow++;
            } else {
              if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
              lastRow = module2;
              sameCountRow = 1;
            }
          }
          if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
          if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
        }
        return points;
      };
      exports.getPenaltyN2 = function getPenaltyN2(data) {
        const size = data.size;
        let points = 0;
        for (let row = 0; row < size - 1; row++) {
          for (let col = 0; col < size - 1; col++) {
            const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
            if (last === 4 || last === 0) points++;
          }
        }
        return points * PenaltyScores.N2;
      };
      exports.getPenaltyN3 = function getPenaltyN3(data) {
        const size = data.size;
        let points = 0;
        let bitsCol = 0;
        let bitsRow = 0;
        for (let row = 0; row < size; row++) {
          bitsCol = bitsRow = 0;
          for (let col = 0; col < size; col++) {
            bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
            if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
            bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
            if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
          }
        }
        return points * PenaltyScores.N3;
      };
      exports.getPenaltyN4 = function getPenaltyN4(data) {
        let darkCount = 0;
        const modulesCount = data.data.length;
        for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
        const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
        return k * PenaltyScores.N4;
      };
      function getMaskAt(maskPattern, i, j) {
        switch (maskPattern) {
          case exports.Patterns.PATTERN000:
            return (i + j) % 2 === 0;
          case exports.Patterns.PATTERN001:
            return i % 2 === 0;
          case exports.Patterns.PATTERN010:
            return j % 3 === 0;
          case exports.Patterns.PATTERN011:
            return (i + j) % 3 === 0;
          case exports.Patterns.PATTERN100:
            return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
          case exports.Patterns.PATTERN101:
            return i * j % 2 + i * j % 3 === 0;
          case exports.Patterns.PATTERN110:
            return (i * j % 2 + i * j % 3) % 2 === 0;
          case exports.Patterns.PATTERN111:
            return (i * j % 3 + (i + j) % 2) % 2 === 0;
          default:
            throw new Error("bad maskPattern:" + maskPattern);
        }
      }
      exports.applyMask = function applyMask(pattern, data) {
        const size = data.size;
        for (let col = 0; col < size; col++) {
          for (let row = 0; row < size; row++) {
            if (data.isReserved(row, col)) continue;
            data.xor(row, col, getMaskAt(pattern, row, col));
          }
        }
      };
      exports.getBestMask = function getBestMask(data, setupFormatFunc) {
        const numPatterns = Object.keys(exports.Patterns).length;
        let bestPattern = 0;
        let lowerPenalty = Infinity;
        for (let p = 0; p < numPatterns; p++) {
          setupFormatFunc(p);
          exports.applyMask(p, data);
          const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
          exports.applyMask(p, data);
          if (penalty < lowerPenalty) {
            lowerPenalty = penalty;
            bestPattern = p;
          }
        }
        return bestPattern;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/error-correction-code.js
  var require_error_correction_code = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
      var ECLevel = require_error_correction_level();
      var EC_BLOCKS_TABLE = [
        // L  M  Q  H
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        2,
        2,
        1,
        2,
        2,
        4,
        1,
        2,
        4,
        4,
        2,
        4,
        4,
        4,
        2,
        4,
        6,
        5,
        2,
        4,
        6,
        6,
        2,
        5,
        8,
        8,
        4,
        5,
        8,
        8,
        4,
        5,
        8,
        11,
        4,
        8,
        10,
        11,
        4,
        9,
        12,
        16,
        4,
        9,
        16,
        16,
        6,
        10,
        12,
        18,
        6,
        10,
        17,
        16,
        6,
        11,
        16,
        19,
        6,
        13,
        18,
        21,
        7,
        14,
        21,
        25,
        8,
        16,
        20,
        25,
        8,
        17,
        23,
        25,
        9,
        17,
        23,
        34,
        9,
        18,
        25,
        30,
        10,
        20,
        27,
        32,
        12,
        21,
        29,
        35,
        12,
        23,
        34,
        37,
        12,
        25,
        34,
        40,
        13,
        26,
        35,
        42,
        14,
        28,
        38,
        45,
        15,
        29,
        40,
        48,
        16,
        31,
        43,
        51,
        17,
        33,
        45,
        54,
        18,
        35,
        48,
        57,
        19,
        37,
        51,
        60,
        19,
        38,
        53,
        63,
        20,
        40,
        56,
        66,
        21,
        43,
        59,
        70,
        22,
        45,
        62,
        74,
        24,
        47,
        65,
        77,
        25,
        49,
        68,
        81
      ];
      var EC_CODEWORDS_TABLE = [
        // L  M  Q  H
        7,
        10,
        13,
        17,
        10,
        16,
        22,
        28,
        15,
        26,
        36,
        44,
        20,
        36,
        52,
        64,
        26,
        48,
        72,
        88,
        36,
        64,
        96,
        112,
        40,
        72,
        108,
        130,
        48,
        88,
        132,
        156,
        60,
        110,
        160,
        192,
        72,
        130,
        192,
        224,
        80,
        150,
        224,
        264,
        96,
        176,
        260,
        308,
        104,
        198,
        288,
        352,
        120,
        216,
        320,
        384,
        132,
        240,
        360,
        432,
        144,
        280,
        408,
        480,
        168,
        308,
        448,
        532,
        180,
        338,
        504,
        588,
        196,
        364,
        546,
        650,
        224,
        416,
        600,
        700,
        224,
        442,
        644,
        750,
        252,
        476,
        690,
        816,
        270,
        504,
        750,
        900,
        300,
        560,
        810,
        960,
        312,
        588,
        870,
        1050,
        336,
        644,
        952,
        1110,
        360,
        700,
        1020,
        1200,
        390,
        728,
        1050,
        1260,
        420,
        784,
        1140,
        1350,
        450,
        812,
        1200,
        1440,
        480,
        868,
        1290,
        1530,
        510,
        924,
        1350,
        1620,
        540,
        980,
        1440,
        1710,
        570,
        1036,
        1530,
        1800,
        570,
        1064,
        1590,
        1890,
        600,
        1120,
        1680,
        1980,
        630,
        1204,
        1770,
        2100,
        660,
        1260,
        1860,
        2220,
        720,
        1316,
        1950,
        2310,
        750,
        1372,
        2040,
        2430
      ];
      exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
      exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case ECLevel.L:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
          case ECLevel.M:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
          case ECLevel.Q:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
          case ECLevel.H:
            return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/galois-field.js
  var require_galois_field = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/galois-field.js"(exports) {
      var EXP_TABLE = new Uint8Array(512);
      var LOG_TABLE = new Uint8Array(256);
      (function initTables() {
        let x = 1;
        for (let i = 0; i < 255; i++) {
          EXP_TABLE[i] = x;
          LOG_TABLE[x] = i;
          x <<= 1;
          if (x & 256) {
            x ^= 285;
          }
        }
        for (let i = 255; i < 512; i++) {
          EXP_TABLE[i] = EXP_TABLE[i - 255];
        }
      })();
      exports.log = function log(n) {
        if (n < 1) throw new Error("log(" + n + ")");
        return LOG_TABLE[n];
      };
      exports.exp = function exp(n) {
        return EXP_TABLE[n];
      };
      exports.mul = function mul(x, y) {
        if (x === 0 || y === 0) return 0;
        return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/polynomial.js
  var require_polynomial = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/polynomial.js"(exports) {
      var GF = require_galois_field();
      exports.mul = function mul(p1, p2) {
        const coeff = new Uint8Array(p1.length + p2.length - 1);
        for (let i = 0; i < p1.length; i++) {
          for (let j = 0; j < p2.length; j++) {
            coeff[i + j] ^= GF.mul(p1[i], p2[j]);
          }
        }
        return coeff;
      };
      exports.mod = function mod(divident, divisor) {
        let result = new Uint8Array(divident);
        while (result.length - divisor.length >= 0) {
          const coeff = result[0];
          for (let i = 0; i < divisor.length; i++) {
            result[i] ^= GF.mul(divisor[i], coeff);
          }
          let offset = 0;
          while (offset < result.length && result[offset] === 0) offset++;
          result = result.slice(offset);
        }
        return result;
      };
      exports.generateECPolynomial = function generateECPolynomial(degree) {
        let poly = new Uint8Array([1]);
        for (let i = 0; i < degree; i++) {
          poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
        }
        return poly;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/reed-solomon-encoder.js
  var require_reed_solomon_encoder = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
      var Polynomial = require_polynomial();
      function ReedSolomonEncoder(degree) {
        this.genPoly = void 0;
        this.degree = degree;
        if (this.degree) this.initialize(this.degree);
      }
      ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
        this.degree = degree;
        this.genPoly = Polynomial.generateECPolynomial(this.degree);
      };
      ReedSolomonEncoder.prototype.encode = function encode(data) {
        if (!this.genPoly) {
          throw new Error("Encoder not initialized");
        }
        const paddedData = new Uint8Array(data.length + this.degree);
        paddedData.set(data);
        const remainder = Polynomial.mod(paddedData, this.genPoly);
        const start = this.degree - remainder.length;
        if (start > 0) {
          const buff = new Uint8Array(this.degree);
          buff.set(remainder, start);
          return buff;
        }
        return remainder;
      };
      module.exports = ReedSolomonEncoder;
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/version-check.js
  var require_version_check = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/version-check.js"(exports) {
      exports.isValid = function isValid(version) {
        return !isNaN(version) && version >= 1 && version <= 40;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/regex.js
  var require_regex = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/regex.js"(exports) {
      var numeric = "[0-9]+";
      var alphanumeric = "[A-Z $%*+\\-./:]+";
      var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
      kanji = kanji.replace(/u/g, "\\u");
      var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
      exports.KANJI = new RegExp(kanji, "g");
      exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
      exports.BYTE = new RegExp(byte, "g");
      exports.NUMERIC = new RegExp(numeric, "g");
      exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
      var TEST_KANJI = new RegExp("^" + kanji + "$");
      var TEST_NUMERIC = new RegExp("^" + numeric + "$");
      var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
      exports.testKanji = function testKanji(str) {
        return TEST_KANJI.test(str);
      };
      exports.testNumeric = function testNumeric(str) {
        return TEST_NUMERIC.test(str);
      };
      exports.testAlphanumeric = function testAlphanumeric(str) {
        return TEST_ALPHANUMERIC.test(str);
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/mode.js
  var require_mode = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/mode.js"(exports) {
      var VersionCheck = require_version_check();
      var Regex = require_regex();
      exports.NUMERIC = {
        id: "Numeric",
        bit: 1 << 0,
        ccBits: [10, 12, 14]
      };
      exports.ALPHANUMERIC = {
        id: "Alphanumeric",
        bit: 1 << 1,
        ccBits: [9, 11, 13]
      };
      exports.BYTE = {
        id: "Byte",
        bit: 1 << 2,
        ccBits: [8, 16, 16]
      };
      exports.KANJI = {
        id: "Kanji",
        bit: 1 << 3,
        ccBits: [8, 10, 12]
      };
      exports.MIXED = {
        bit: -1
      };
      exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
        if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid version: " + version);
        }
        if (version >= 1 && version < 10) return mode.ccBits[0];
        else if (version < 27) return mode.ccBits[1];
        return mode.ccBits[2];
      };
      exports.getBestModeForData = function getBestModeForData(dataStr) {
        if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
        else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
        else if (Regex.testKanji(dataStr)) return exports.KANJI;
        else return exports.BYTE;
      };
      exports.toString = function toString(mode) {
        if (mode && mode.id) return mode.id;
        throw new Error("Invalid mode");
      };
      exports.isValid = function isValid(mode) {
        return mode && mode.bit && mode.ccBits;
      };
      function fromString(string) {
        if (typeof string !== "string") {
          throw new Error("Param is not a string");
        }
        const lcStr = string.toLowerCase();
        switch (lcStr) {
          case "numeric":
            return exports.NUMERIC;
          case "alphanumeric":
            return exports.ALPHANUMERIC;
          case "kanji":
            return exports.KANJI;
          case "byte":
            return exports.BYTE;
          default:
            throw new Error("Unknown mode: " + string);
        }
      }
      exports.from = function from(value, defaultValue) {
        if (exports.isValid(value)) {
          return value;
        }
        try {
          return fromString(value);
        } catch (e) {
          return defaultValue;
        }
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/version.js
  var require_version = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/version.js"(exports) {
      var Utils = require_utils();
      var ECCode = require_error_correction_code();
      var ECLevel = require_error_correction_level();
      var Mode = require_mode();
      var VersionCheck = require_version_check();
      var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
      var G18_BCH = Utils.getBCHDigit(G18);
      function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      function getReservedBitsCount(mode, version) {
        return Mode.getCharCountIndicator(mode, version) + 4;
      }
      function getTotalBitsFromDataArray(segments, version) {
        let totalBits = 0;
        segments.forEach(function(data) {
          const reservedBits = getReservedBitsCount(data.mode, version);
          totalBits += reservedBits + data.getBitsLength();
        });
        return totalBits;
      }
      function getBestVersionForMixedData(segments, errorCorrectionLevel) {
        for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
          const length = getTotalBitsFromDataArray(segments, currentVersion);
          if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
            return currentVersion;
          }
        }
        return void 0;
      }
      exports.from = function from(value, defaultValue) {
        if (VersionCheck.isValid(value)) {
          return parseInt(value, 10);
        }
        return defaultValue;
      };
      exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
        if (!VersionCheck.isValid(version)) {
          throw new Error("Invalid QR Code version");
        }
        if (typeof mode === "undefined") mode = Mode.BYTE;
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (mode === Mode.MIXED) return dataTotalCodewordsBits;
        const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
        switch (mode) {
          case Mode.NUMERIC:
            return Math.floor(usableBits / 10 * 3);
          case Mode.ALPHANUMERIC:
            return Math.floor(usableBits / 11 * 2);
          case Mode.KANJI:
            return Math.floor(usableBits / 13);
          case Mode.BYTE:
          default:
            return Math.floor(usableBits / 8);
        }
      };
      exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
        let seg;
        const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
        if (Array.isArray(data)) {
          if (data.length > 1) {
            return getBestVersionForMixedData(data, ecl);
          }
          if (data.length === 0) {
            return 1;
          }
          seg = data[0];
        } else {
          seg = data;
        }
        return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
      };
      exports.getEncodedBits = function getEncodedBits(version) {
        if (!VersionCheck.isValid(version) || version < 7) {
          throw new Error("Invalid QR Code version");
        }
        let d = version << 12;
        while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
          d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
        }
        return version << 12 | d;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/format-info.js
  var require_format_info = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/format-info.js"(exports) {
      var Utils = require_utils();
      var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
      var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
      var G15_BCH = Utils.getBCHDigit(G15);
      exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
        const data = errorCorrectionLevel.bit << 3 | mask;
        let d = data << 10;
        while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
          d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
        }
        return (data << 10 | d) ^ G15_MASK;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/numeric-data.js
  var require_numeric_data = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
      var Mode = require_mode();
      function NumericData(data) {
        this.mode = Mode.NUMERIC;
        this.data = data.toString();
      }
      NumericData.getBitsLength = function getBitsLength(length) {
        return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
      };
      NumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      NumericData.prototype.getBitsLength = function getBitsLength() {
        return NumericData.getBitsLength(this.data.length);
      };
      NumericData.prototype.write = function write(bitBuffer) {
        let i, group, value;
        for (i = 0; i + 3 <= this.data.length; i += 3) {
          group = this.data.substr(i, 3);
          value = parseInt(group, 10);
          bitBuffer.put(value, 10);
        }
        const remainingNum = this.data.length - i;
        if (remainingNum > 0) {
          group = this.data.substr(i);
          value = parseInt(group, 10);
          bitBuffer.put(value, remainingNum * 3 + 1);
        }
      };
      module.exports = NumericData;
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/alphanumeric-data.js
  var require_alphanumeric_data = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
      var Mode = require_mode();
      var ALPHA_NUM_CHARS = [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
        " ",
        "$",
        "%",
        "*",
        "+",
        "-",
        ".",
        "/",
        ":"
      ];
      function AlphanumericData(data) {
        this.mode = Mode.ALPHANUMERIC;
        this.data = data;
      }
      AlphanumericData.getBitsLength = function getBitsLength(length) {
        return 11 * Math.floor(length / 2) + 6 * (length % 2);
      };
      AlphanumericData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      AlphanumericData.prototype.getBitsLength = function getBitsLength() {
        return AlphanumericData.getBitsLength(this.data.length);
      };
      AlphanumericData.prototype.write = function write(bitBuffer) {
        let i;
        for (i = 0; i + 2 <= this.data.length; i += 2) {
          let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
          value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
          bitBuffer.put(value, 11);
        }
        if (this.data.length % 2) {
          bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
        }
      };
      module.exports = AlphanumericData;
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/byte-data.js
  var require_byte_data = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
      var Mode = require_mode();
      function ByteData(data) {
        this.mode = Mode.BYTE;
        if (typeof data === "string") {
          this.data = new TextEncoder().encode(data);
        } else {
          this.data = new Uint8Array(data);
        }
      }
      ByteData.getBitsLength = function getBitsLength(length) {
        return length * 8;
      };
      ByteData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      ByteData.prototype.getBitsLength = function getBitsLength() {
        return ByteData.getBitsLength(this.data.length);
      };
      ByteData.prototype.write = function(bitBuffer) {
        for (let i = 0, l = this.data.length; i < l; i++) {
          bitBuffer.put(this.data[i], 8);
        }
      };
      module.exports = ByteData;
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/kanji-data.js
  var require_kanji_data = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
      var Mode = require_mode();
      var Utils = require_utils();
      function KanjiData(data) {
        this.mode = Mode.KANJI;
        this.data = data;
      }
      KanjiData.getBitsLength = function getBitsLength(length) {
        return length * 13;
      };
      KanjiData.prototype.getLength = function getLength() {
        return this.data.length;
      };
      KanjiData.prototype.getBitsLength = function getBitsLength() {
        return KanjiData.getBitsLength(this.data.length);
      };
      KanjiData.prototype.write = function(bitBuffer) {
        let i;
        for (i = 0; i < this.data.length; i++) {
          let value = Utils.toSJIS(this.data[i]);
          if (value >= 33088 && value <= 40956) {
            value -= 33088;
          } else if (value >= 57408 && value <= 60351) {
            value -= 49472;
          } else {
            throw new Error(
              "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
            );
          }
          value = (value >>> 8 & 255) * 192 + (value & 255);
          bitBuffer.put(value, 13);
        }
      };
      module.exports = KanjiData;
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/dijkstrajs/dijkstra.js
  var require_dijkstra = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/dijkstrajs/dijkstra.js"(exports, module) {
      "use strict";
      var dijkstra = {
        single_source_shortest_paths: function(graph, s, d) {
          var predecessors = {};
          var costs = {};
          costs[s] = 0;
          var open = dijkstra.PriorityQueue.make();
          open.push(s, 0);
          var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
          while (!open.empty()) {
            closest = open.pop();
            u = closest.value;
            cost_of_s_to_u = closest.cost;
            adjacent_nodes = graph[u] || {};
            for (v in adjacent_nodes) {
              if (adjacent_nodes.hasOwnProperty(v)) {
                cost_of_e = adjacent_nodes[v];
                cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
                cost_of_s_to_v = costs[v];
                first_visit = typeof costs[v] === "undefined";
                if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                  costs[v] = cost_of_s_to_u_plus_cost_of_e;
                  open.push(v, cost_of_s_to_u_plus_cost_of_e);
                  predecessors[v] = u;
                }
              }
            }
          }
          if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
            var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
            throw new Error(msg);
          }
          return predecessors;
        },
        extract_shortest_path_from_predecessor_list: function(predecessors, d) {
          var nodes = [];
          var u = d;
          var predecessor;
          while (u) {
            nodes.push(u);
            predecessor = predecessors[u];
            u = predecessors[u];
          }
          nodes.reverse();
          return nodes;
        },
        find_path: function(graph, s, d) {
          var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
          return dijkstra.extract_shortest_path_from_predecessor_list(
            predecessors,
            d
          );
        },
        /**
         * A very naive priority queue implementation.
         */
        PriorityQueue: {
          make: function(opts) {
            var T = dijkstra.PriorityQueue, t = {}, key;
            opts = opts || {};
            for (key in T) {
              if (T.hasOwnProperty(key)) {
                t[key] = T[key];
              }
            }
            t.queue = [];
            t.sorter = opts.sorter || T.default_sorter;
            return t;
          },
          default_sorter: function(a, b) {
            return a.cost - b.cost;
          },
          /**
           * Add a new item to the queue and ensure the highest priority element
           * is at the front of the queue.
           */
          push: function(value, cost) {
            var item = { value, cost };
            this.queue.push(item);
            this.queue.sort(this.sorter);
          },
          /**
           * Return the highest priority element in the queue.
           */
          pop: function() {
            return this.queue.shift();
          },
          empty: function() {
            return this.queue.length === 0;
          }
        }
      };
      if (typeof module !== "undefined") {
        module.exports = dijkstra;
      }
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/segments.js
  var require_segments = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/segments.js"(exports) {
      var Mode = require_mode();
      var NumericData = require_numeric_data();
      var AlphanumericData = require_alphanumeric_data();
      var ByteData = require_byte_data();
      var KanjiData = require_kanji_data();
      var Regex = require_regex();
      var Utils = require_utils();
      var dijkstra = require_dijkstra();
      function getStringByteLength(str) {
        return unescape(encodeURIComponent(str)).length;
      }
      function getSegments(regex, mode, str) {
        const segments = [];
        let result;
        while ((result = regex.exec(str)) !== null) {
          segments.push({
            data: result[0],
            index: result.index,
            mode,
            length: result[0].length
          });
        }
        return segments;
      }
      function getSegmentsFromString(dataStr) {
        const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
        const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
        let byteSegs;
        let kanjiSegs;
        if (Utils.isKanjiModeEnabled()) {
          byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
          kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
        } else {
          byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
          kanjiSegs = [];
        }
        const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
        return segs.sort(function(s1, s2) {
          return s1.index - s2.index;
        }).map(function(obj) {
          return {
            data: obj.data,
            mode: obj.mode,
            length: obj.length
          };
        });
      }
      function getSegmentBitsLength(length, mode) {
        switch (mode) {
          case Mode.NUMERIC:
            return NumericData.getBitsLength(length);
          case Mode.ALPHANUMERIC:
            return AlphanumericData.getBitsLength(length);
          case Mode.KANJI:
            return KanjiData.getBitsLength(length);
          case Mode.BYTE:
            return ByteData.getBitsLength(length);
        }
      }
      function mergeSegments(segs) {
        return segs.reduce(function(acc, curr) {
          const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
          if (prevSeg && prevSeg.mode === curr.mode) {
            acc[acc.length - 1].data += curr.data;
            return acc;
          }
          acc.push(curr);
          return acc;
        }, []);
      }
      function buildNodes(segs) {
        const nodes = [];
        for (let i = 0; i < segs.length; i++) {
          const seg = segs[i];
          switch (seg.mode) {
            case Mode.NUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.ALPHANUMERIC:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: seg.length }
              ]);
              break;
            case Mode.KANJI:
              nodes.push([
                seg,
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
              break;
            case Mode.BYTE:
              nodes.push([
                { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
              ]);
          }
        }
        return nodes;
      }
      function buildGraph(nodes, version) {
        const table = {};
        const graph = { start: {} };
        let prevNodeIds = ["start"];
        for (let i = 0; i < nodes.length; i++) {
          const nodeGroup = nodes[i];
          const currentNodeIds = [];
          for (let j = 0; j < nodeGroup.length; j++) {
            const node = nodeGroup[j];
            const key = "" + i + j;
            currentNodeIds.push(key);
            table[key] = { node, lastCount: 0 };
            graph[key] = {};
            for (let n = 0; n < prevNodeIds.length; n++) {
              const prevNodeId = prevNodeIds[n];
              if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
                graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
                table[prevNodeId].lastCount += node.length;
              } else {
                if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
                graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
              }
            }
          }
          prevNodeIds = currentNodeIds;
        }
        for (let n = 0; n < prevNodeIds.length; n++) {
          graph[prevNodeIds[n]].end = 0;
        }
        return { map: graph, table };
      }
      function buildSingleSegment(data, modesHint) {
        let mode;
        const bestMode = Mode.getBestModeForData(data);
        mode = Mode.from(modesHint, bestMode);
        if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
          throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
        }
        if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
          mode = Mode.BYTE;
        }
        switch (mode) {
          case Mode.NUMERIC:
            return new NumericData(data);
          case Mode.ALPHANUMERIC:
            return new AlphanumericData(data);
          case Mode.KANJI:
            return new KanjiData(data);
          case Mode.BYTE:
            return new ByteData(data);
        }
      }
      exports.fromArray = function fromArray(array) {
        return array.reduce(function(acc, seg) {
          if (typeof seg === "string") {
            acc.push(buildSingleSegment(seg, null));
          } else if (seg.data) {
            acc.push(buildSingleSegment(seg.data, seg.mode));
          }
          return acc;
        }, []);
      };
      exports.fromString = function fromString(data, version) {
        const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
        const nodes = buildNodes(segs);
        const graph = buildGraph(nodes, version);
        const path = dijkstra.find_path(graph.map, "start", "end");
        const optimizedSegs = [];
        for (let i = 1; i < path.length - 1; i++) {
          optimizedSegs.push(graph.table[path[i]].node);
        }
        return exports.fromArray(mergeSegments(optimizedSegs));
      };
      exports.rawSplit = function rawSplit(data) {
        return exports.fromArray(
          getSegmentsFromString(data, Utils.isKanjiModeEnabled())
        );
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/qrcode.js
  var require_qrcode = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/core/qrcode.js"(exports) {
      var Utils = require_utils();
      var ECLevel = require_error_correction_level();
      var BitBuffer = require_bit_buffer();
      var BitMatrix = require_bit_matrix();
      var AlignmentPattern = require_alignment_pattern();
      var FinderPattern = require_finder_pattern();
      var MaskPattern = require_mask_pattern();
      var ECCode = require_error_correction_code();
      var ReedSolomonEncoder = require_reed_solomon_encoder();
      var Version = require_version();
      var FormatInfo = require_format_info();
      var Mode = require_mode();
      var Segments = require_segments();
      function setupFinderPattern(matrix, version) {
        const size = matrix.size;
        const pos = FinderPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -1; r <= 7; r++) {
            if (row + r <= -1 || size <= row + r) continue;
            for (let c = -1; c <= 7; c++) {
              if (col + c <= -1 || size <= col + c) continue;
              if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupTimingPattern(matrix) {
        const size = matrix.size;
        for (let r = 8; r < size - 8; r++) {
          const value = r % 2 === 0;
          matrix.set(r, 6, value, true);
          matrix.set(6, r, value, true);
        }
      }
      function setupAlignmentPattern(matrix, version) {
        const pos = AlignmentPattern.getPositions(version);
        for (let i = 0; i < pos.length; i++) {
          const row = pos[i][0];
          const col = pos[i][1];
          for (let r = -2; r <= 2; r++) {
            for (let c = -2; c <= 2; c++) {
              if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
                matrix.set(row + r, col + c, true, true);
              } else {
                matrix.set(row + r, col + c, false, true);
              }
            }
          }
        }
      }
      function setupVersionInfo(matrix, version) {
        const size = matrix.size;
        const bits = Version.getEncodedBits(version);
        let row, col, mod;
        for (let i = 0; i < 18; i++) {
          row = Math.floor(i / 3);
          col = i % 3 + size - 8 - 3;
          mod = (bits >> i & 1) === 1;
          matrix.set(row, col, mod, true);
          matrix.set(col, row, mod, true);
        }
      }
      function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
        const size = matrix.size;
        const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
        let i, mod;
        for (i = 0; i < 15; i++) {
          mod = (bits >> i & 1) === 1;
          if (i < 6) {
            matrix.set(i, 8, mod, true);
          } else if (i < 8) {
            matrix.set(i + 1, 8, mod, true);
          } else {
            matrix.set(size - 15 + i, 8, mod, true);
          }
          if (i < 8) {
            matrix.set(8, size - i - 1, mod, true);
          } else if (i < 9) {
            matrix.set(8, 15 - i - 1 + 1, mod, true);
          } else {
            matrix.set(8, 15 - i - 1, mod, true);
          }
        }
        matrix.set(size - 8, 8, 1, true);
      }
      function setupData(matrix, data) {
        const size = matrix.size;
        let inc = -1;
        let row = size - 1;
        let bitIndex = 7;
        let byteIndex = 0;
        for (let col = size - 1; col > 0; col -= 2) {
          if (col === 6) col--;
          while (true) {
            for (let c = 0; c < 2; c++) {
              if (!matrix.isReserved(row, col - c)) {
                let dark = false;
                if (byteIndex < data.length) {
                  dark = (data[byteIndex] >>> bitIndex & 1) === 1;
                }
                matrix.set(row, col - c, dark);
                bitIndex--;
                if (bitIndex === -1) {
                  byteIndex++;
                  bitIndex = 7;
                }
              }
            }
            row += inc;
            if (row < 0 || size <= row) {
              row -= inc;
              inc = -inc;
              break;
            }
          }
        }
      }
      function createData(version, errorCorrectionLevel, segments) {
        const buffer = new BitBuffer();
        segments.forEach(function(data) {
          buffer.put(data.mode.bit, 4);
          buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
          data.write(buffer);
        });
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
        if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
          buffer.put(0, 4);
        }
        while (buffer.getLengthInBits() % 8 !== 0) {
          buffer.putBit(0);
        }
        const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
        for (let i = 0; i < remainingByte; i++) {
          buffer.put(i % 2 ? 17 : 236, 8);
        }
        return createCodewords(buffer, version, errorCorrectionLevel);
      }
      function createCodewords(bitBuffer, version, errorCorrectionLevel) {
        const totalCodewords = Utils.getSymbolTotalCodewords(version);
        const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
        const dataTotalCodewords = totalCodewords - ecTotalCodewords;
        const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
        const blocksInGroup2 = totalCodewords % ecTotalBlocks;
        const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
        const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
        const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
        const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
        const rs = new ReedSolomonEncoder(ecCount);
        let offset = 0;
        const dcData = new Array(ecTotalBlocks);
        const ecData = new Array(ecTotalBlocks);
        let maxDataSize = 0;
        const buffer = new Uint8Array(bitBuffer.buffer);
        for (let b = 0; b < ecTotalBlocks; b++) {
          const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
          dcData[b] = buffer.slice(offset, offset + dataSize);
          ecData[b] = rs.encode(dcData[b]);
          offset += dataSize;
          maxDataSize = Math.max(maxDataSize, dataSize);
        }
        const data = new Uint8Array(totalCodewords);
        let index = 0;
        let i, r;
        for (i = 0; i < maxDataSize; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            if (i < dcData[r].length) {
              data[index++] = dcData[r][i];
            }
          }
        }
        for (i = 0; i < ecCount; i++) {
          for (r = 0; r < ecTotalBlocks; r++) {
            data[index++] = ecData[r][i];
          }
        }
        return data;
      }
      function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
        let segments;
        if (Array.isArray(data)) {
          segments = Segments.fromArray(data);
        } else if (typeof data === "string") {
          let estimatedVersion = version;
          if (!estimatedVersion) {
            const rawSegments = Segments.rawSplit(data);
            estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
          }
          segments = Segments.fromString(data, estimatedVersion || 40);
        } else {
          throw new Error("Invalid data");
        }
        const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
        if (!bestVersion) {
          throw new Error("The amount of data is too big to be stored in a QR Code");
        }
        if (!version) {
          version = bestVersion;
        } else if (version < bestVersion) {
          throw new Error(
            "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
          );
        }
        const dataBits = createData(version, errorCorrectionLevel, segments);
        const moduleCount = Utils.getSymbolSize(version);
        const modules = new BitMatrix(moduleCount);
        setupFinderPattern(modules, version);
        setupTimingPattern(modules);
        setupAlignmentPattern(modules, version);
        setupFormatInfo(modules, errorCorrectionLevel, 0);
        if (version >= 7) {
          setupVersionInfo(modules, version);
        }
        setupData(modules, dataBits);
        if (isNaN(maskPattern)) {
          maskPattern = MaskPattern.getBestMask(
            modules,
            setupFormatInfo.bind(null, modules, errorCorrectionLevel)
          );
        }
        MaskPattern.applyMask(maskPattern, modules);
        setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
        return {
          modules,
          version,
          errorCorrectionLevel,
          maskPattern,
          segments
        };
      }
      exports.create = function create(data, options) {
        if (typeof data === "undefined" || data === "") {
          throw new Error("No input text");
        }
        let errorCorrectionLevel = ECLevel.M;
        let version;
        let mask;
        if (typeof options !== "undefined") {
          errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
          version = Version.from(options.version);
          mask = MaskPattern.from(options.maskPattern);
          if (options.toSJISFunc) {
            Utils.setToSJISFunction(options.toSJISFunc);
          }
        }
        return createSymbol(data, version, errorCorrectionLevel, mask);
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/renderer/utils.js
  var require_utils2 = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/renderer/utils.js"(exports) {
      function hex2rgba(hex) {
        if (typeof hex === "number") {
          hex = hex.toString();
        }
        if (typeof hex !== "string") {
          throw new Error("Color should be defined as hex string");
        }
        let hexCode = hex.slice().replace("#", "").split("");
        if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
          throw new Error("Invalid hex color: " + hex);
        }
        if (hexCode.length === 3 || hexCode.length === 4) {
          hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
            return [c, c];
          }));
        }
        if (hexCode.length === 6) hexCode.push("F", "F");
        const hexValue = parseInt(hexCode.join(""), 16);
        return {
          r: hexValue >> 24 & 255,
          g: hexValue >> 16 & 255,
          b: hexValue >> 8 & 255,
          a: hexValue & 255,
          hex: "#" + hexCode.slice(0, 6).join("")
        };
      }
      exports.getOptions = function getOptions(options) {
        if (!options) options = {};
        if (!options.color) options.color = {};
        const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
        const width = options.width && options.width >= 21 ? options.width : void 0;
        const scale = options.scale || 4;
        return {
          width,
          scale: width ? 4 : scale,
          margin,
          color: {
            dark: hex2rgba(options.color.dark || "#000000ff"),
            light: hex2rgba(options.color.light || "#ffffffff")
          },
          type: options.type,
          rendererOpts: options.rendererOpts || {}
        };
      };
      exports.getScale = function getScale(qrSize, opts) {
        return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
      };
      exports.getImageWidth = function getImageWidth(qrSize, opts) {
        const scale = exports.getScale(qrSize, opts);
        return Math.floor((qrSize + opts.margin * 2) * scale);
      };
      exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
        const size = qr.modules.size;
        const data = qr.modules.data;
        const scale = exports.getScale(size, opts);
        const symbolSize = Math.floor((size + opts.margin * 2) * scale);
        const scaledMargin = opts.margin * scale;
        const palette = [opts.color.light, opts.color.dark];
        for (let i = 0; i < symbolSize; i++) {
          for (let j = 0; j < symbolSize; j++) {
            let posDst = (i * symbolSize + j) * 4;
            let pxColor = opts.color.light;
            if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
              const iSrc = Math.floor((i - scaledMargin) / scale);
              const jSrc = Math.floor((j - scaledMargin) / scale);
              pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
            }
            imgData[posDst++] = pxColor.r;
            imgData[posDst++] = pxColor.g;
            imgData[posDst++] = pxColor.b;
            imgData[posDst] = pxColor.a;
          }
        }
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/renderer/canvas.js
  var require_canvas = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/renderer/canvas.js"(exports) {
      var Utils = require_utils2();
      function clearCanvas(ctx, canvas, size) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (!canvas.style) canvas.style = {};
        canvas.height = size;
        canvas.width = size;
        canvas.style.height = size + "px";
        canvas.style.width = size + "px";
      }
      function getCanvasElement() {
        try {
          return document.createElement("canvas");
        } catch (e) {
          throw new Error("You need to specify a canvas element");
        }
      }
      exports.render = function render(qrData, canvas, options) {
        let opts = options;
        let canvasEl = canvas;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!canvas) {
          canvasEl = getCanvasElement();
        }
        opts = Utils.getOptions(opts);
        const size = Utils.getImageWidth(qrData.modules.size, opts);
        const ctx = canvasEl.getContext("2d");
        const image = ctx.createImageData(size, size);
        Utils.qrToImageData(image.data, qrData, opts);
        clearCanvas(ctx, canvasEl, size);
        ctx.putImageData(image, 0, 0);
        return canvasEl;
      };
      exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
        let opts = options;
        if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
          opts = canvas;
          canvas = void 0;
        }
        if (!opts) opts = {};
        const canvasEl = exports.render(qrData, canvas, opts);
        const type = opts.type || "image/png";
        const rendererOpts = opts.rendererOpts || {};
        return canvasEl.toDataURL(type, rendererOpts.quality);
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/renderer/svg-tag.js
  var require_svg_tag = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
      var Utils = require_utils2();
      function getColorAttrib(color, attrib) {
        const alpha = color.a / 255;
        const str = attrib + '="' + color.hex + '"';
        return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
      }
      function svgCmd(cmd, x, y) {
        let str = cmd + x;
        if (typeof y !== "undefined") str += " " + y;
        return str;
      }
      function qrToPath(data, size, margin) {
        let path = "";
        let moveBy = 0;
        let newRow = false;
        let lineLength = 0;
        for (let i = 0; i < data.length; i++) {
          const col = Math.floor(i % size);
          const row = Math.floor(i / size);
          if (!col && !newRow) newRow = true;
          if (data[i]) {
            lineLength++;
            if (!(i > 0 && col > 0 && data[i - 1])) {
              path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
              moveBy = 0;
              newRow = false;
            }
            if (!(col + 1 < size && data[i + 1])) {
              path += svgCmd("h", lineLength);
              lineLength = 0;
            }
          } else {
            moveBy++;
          }
        }
        return path;
      }
      exports.render = function render(qrData, options, cb) {
        const opts = Utils.getOptions(options);
        const size = qrData.modules.size;
        const data = qrData.modules.data;
        const qrcodesize = size + opts.margin * 2;
        const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
        const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
        const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
        const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
        const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
        if (typeof cb === "function") {
          cb(null, svgTag);
        }
        return svgTag;
      };
    }
  });

  // ../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/browser.js
  var require_browser = __commonJS({
    "../../../../AppData/Local/Temp/trio-admin-build/node_modules/qrcode/lib/browser.js"(exports) {
      var canPromise = require_can_promise();
      var QRCode2 = require_qrcode();
      var CanvasRenderer = require_canvas();
      var SvgRenderer = require_svg_tag();
      function renderCanvas(renderFunc, canvas, text, opts, cb) {
        const args = [].slice.call(arguments, 1);
        const argsNum = args.length;
        const isLastArgCb = typeof args[argsNum - 1] === "function";
        if (!isLastArgCb && !canPromise()) {
          throw new Error("Callback required as last argument");
        }
        if (isLastArgCb) {
          if (argsNum < 2) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 2) {
            cb = text;
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 3) {
            if (canvas.getContext && typeof cb === "undefined") {
              cb = opts;
              opts = void 0;
            } else {
              cb = opts;
              opts = text;
              text = canvas;
              canvas = void 0;
            }
          }
        } else {
          if (argsNum < 1) {
            throw new Error("Too few arguments provided");
          }
          if (argsNum === 1) {
            text = canvas;
            canvas = opts = void 0;
          } else if (argsNum === 2 && !canvas.getContext) {
            opts = text;
            text = canvas;
            canvas = void 0;
          }
          return new Promise(function(resolve, reject) {
            try {
              const data = QRCode2.create(text, opts);
              resolve(renderFunc(data, canvas, opts));
            } catch (e) {
              reject(e);
            }
          });
        }
        try {
          const data = QRCode2.create(text, opts);
          cb(null, renderFunc(data, canvas, opts));
        } catch (e) {
          cb(e);
        }
      }
      exports.create = QRCode2.create;
      exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
      exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
      exports.toString = renderCanvas.bind(null, function(data, _, opts) {
        return SvgRenderer.render(data, opts);
      });
    }
  });

  // site/admin/admin.ts
  var import_qrcode = __toESM(require_browser());
  var $ = (selector, root = document) => {
    const element = root.querySelector(selector);
    if (!element) throw new Error(`Required UI element missing: ${selector}`);
    return element;
  };
  var appConfig = window.TRIO_CONFIG || {};
  var apiBase = String(appConfig.apiBase || "").replace(/\/$/, "");
  var turnstileSiteKey = String(appConfig.turnstileSiteKey || "");
  var turnstileReady = null;
  var turnstileWidgetId = null;
  var csrfToken = "";
  var currentUser = null;
  var currentSessionType = "standard";
  var projects = [];
  var canReorderProjects = false;
  var assets = [];
  var users = [];
  var editingProject = null;
  var busy = false;
  async function getTurnstileToken(action) {
    if (!turnstileSiteKey) return void 0;
    const w = window;
    if (!w.turnstile) {
      if (!turnstileReady) {
        turnstileReady = new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
          script.async = true;
          script.defer = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("\u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC Turnstile \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F."));
          document.head.append(script);
        });
      }
      await turnstileReady;
    }
    const host = $("#turnstile-container");
    return new Promise((resolve, reject) => {
      let settled = false;
      const fail = (message) => {
        if (!settled) {
          settled = true;
          reject(new Error(message));
        }
      };
      const callback = (token) => {
        if (settled) return;
        settled = true;
        try {
          w.turnstile.reset(turnstileWidgetId);
        } catch {
        }
        resolve(token);
      };
      if (turnstileWidgetId === null) {
        turnstileWidgetId = w.turnstile.render(host, { sitekey: turnstileSiteKey, size: "invisible", execution: "execute", callback, "error-callback": () => fail("\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC Turnstile \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F."), "expired-callback": () => fail("\u062A\u0648\u06A9\u0646 Turnstile \u0645\u0646\u0642\u0636\u06CC \u0634\u062F."), "timeout-callback": () => fail("\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC Turnstile \u0632\u0645\u0627\u0646\u200C\u0628\u0631 \u0634\u062F.") });
      } else {
        w.turnstile.reset(turnstileWidgetId);
        w.turnstile.remove(turnstileWidgetId);
        turnstileWidgetId = w.turnstile.render(host, { sitekey: turnstileSiteKey, size: "invisible", execution: "execute", callback, "error-callback": () => fail("\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC Turnstile \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F."), "expired-callback": () => fail("\u062A\u0648\u06A9\u0646 Turnstile \u0645\u0646\u0642\u0636\u06CC \u0634\u062F."), "timeout-callback": () => fail("\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC Turnstile \u0632\u0645\u0627\u0646\u200C\u0628\u0631 \u0634\u062F.") });
      }
      w.turnstile.execute(turnstileWidgetId, { action });
      window.setTimeout(() => fail("\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC Turnstile \u067E\u0627\u06CC\u0627\u0646 \u0646\u06CC\u0627\u0641\u062A\u061B \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F."), 2e4);
    });
  }
  function toast(message, bad = false) {
    const box = $("#toast");
    box.textContent = message;
    box.style.borderColor = bad ? "rgba(248,113,113,.4)" : "rgba(52,211,153,.3)";
    box.classList.add("show");
    window.setTimeout(() => box.classList.remove("show"), 3600);
  }
  function setBusy(button, value, label) {
    button.disabled = value;
    if (button instanceof HTMLButtonElement && label) button.textContent = label;
  }
  async function api(path, options = {}, csrf = true) {
    if (!apiBase || apiBase.includes("REPLACE-WITH-WORKER")) throw new Error("\u0622\u062F\u0631\u0633 API \u062F\u0631 assets/app-config.js \u062A\u0646\u0638\u06CC\u0645 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.");
    const headers = new Headers(options.headers || {});
    if (options.body && !(options.body instanceof FormData) && !(options.body instanceof Blob)) headers.set("Content-Type", "application/json");
    if (csrf && csrfToken) headers.set("X-CSRF-Token", csrfToken);
    const response = await fetch(`${apiBase}${path}`, { ...options, headers, credentials: "include" });
    const type = response.headers.get("Content-Type") || "";
    const payload = type.includes("application/json") ? await response.json() : null;
    if (!response.ok) throw new Error(payload?.error || `\u062E\u0637\u0627\u06CC \u0633\u0631\u0648\u0631 (${response.status})`);
    return payload;
  }
  async function getCsrf() {
    const response = await api("/api/auth/csrf", { method: "GET" }, false);
    csrfToken = response.csrfToken;
    currentSessionType = response.sessionType;
  }
  var activeAssetPreviewUrl = null;
  function releaseAssetPreviewUrl() {
    if (activeAssetPreviewUrl) {
      URL.revokeObjectURL(activeAssetPreviewUrl);
      activeAssetPreviewUrl = null;
    }
  }
  function showModal(content) {
    releaseAssetPreviewUrl();
    const modal = $("#modal");
    const target = $("#modalContent");
    target.replaceChildren();
    if (typeof content === "string") target.textContent = content;
    else target.append(content);
    modal.hidden = false;
  }
  function hideModal() {
    releaseAssetPreviewUrl();
    $("#modal").hidden = true;
    $("#modalContent").replaceChildren();
  }
  async function displayEnrollment(enrollment, title = "\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC Authenticator") {
    const wrap = document.createElement("div");
    const h = document.createElement("h2");
    h.textContent = title;
    wrap.append(h);
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "\u0627\u06CC\u0646 QR \u0648 \u06A9\u0644\u06CC\u062F \u0641\u0642\u0637 \u062F\u0631 \u0647\u0645\u06CC\u0646 \u0641\u0631\u0627\u06CC\u0646\u062F \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F. \u0622\u0646 \u0631\u0627 \u0641\u0642\u0637 \u0628\u0647 \u0635\u0627\u062D\u0628 \u062D\u0633\u0627\u0628 \u0646\u0634\u0627\u0646 \u062F\u0647\u06CC\u062F \u0648 \u062F\u0631 \u067E\u06CC\u0627\u0645 \u0639\u0645\u0648\u0645\u06CC \u06CC\u0627 \u062A\u0635\u0648\u06CC\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9\u06CC \u0642\u0631\u0627\u0631 \u0646\u062F\u0647\u06CC\u062F.";
    wrap.append(p);
    const qr = document.createElement("div");
    qr.className = "qr-wrap";
    const canvas = document.createElement("canvas");
    qr.append(canvas);
    wrap.append(qr);
    try {
      await import_qrcode.default.toCanvas(canvas, enrollment.otpauthUri, { width: 240, margin: 1, errorCorrectionLevel: "M" });
    } catch {
      const fallback = document.createElement("p");
      fallback.textContent = "QR \u0633\u0627\u062E\u062A\u0647 \u0646\u0634\u062F\u061B \u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u06CC \u0631\u0627 \u062F\u0631 Authenticator \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.";
      qr.append(fallback);
    }
    const username = document.createElement("p");
    username.textContent = `\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC: ${enrollment.username}`;
    wrap.append(username);
    const keyLabel = document.createElement("p");
    keyLabel.textContent = "\u06A9\u0644\u06CC\u062F \u062F\u0633\u062A\u06CC \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC";
    wrap.append(keyLabel);
    const key = document.createElement("div");
    key.className = "secret-box";
    key.textContent = enrollment.manualSetupKey;
    wrap.append(key);
    if (enrollment.enrollmentToken) {
      const tokenLabel = document.createElement("p");
      tokenLabel.textContent = "\u062A\u0648\u06A9\u0646 \u062F\u0639\u0648\u062A \u06CC\u06A9\u200C\u0628\u0627\u0631\u0645\u0635\u0631\u0641";
      wrap.append(tokenLabel);
      const token = document.createElement("div");
      token.className = "secret-box";
      token.textContent = enrollment.enrollmentToken;
      wrap.append(token);
    }
    const expires = document.createElement("p");
    expires.className = "muted";
    expires.textContent = `\u0627\u0639\u062A\u0628\u0627\u0631 \u062A\u0627 ${new Date(enrollment.expiresAt * 1e3).toLocaleString()}`;
    wrap.append(expires);
    const copy = document.createElement("button");
    copy.className = "btn ghost";
    copy.textContent = "\u06A9\u067E\u06CC \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC";
    copy.addEventListener("click", async () => {
      const text = `Username: ${enrollment.username}
Setup key: ${enrollment.manualSetupKey}
${enrollment.enrollmentToken ? `Enrollment token: ${enrollment.enrollmentToken}
` : ""}OTP Auth URI: ${enrollment.otpauthUri}`;
      try {
        await navigator.clipboard.writeText(text);
        toast("\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u06A9\u067E\u06CC \u0634\u062F. \u0628\u0627 \u0627\u0645\u0646\u06CC\u062A \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F.");
      } catch {
        toast("\u06A9\u067E\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631 \u0627\u06CC\u0646 \u0645\u0631\u0648\u0631\u06AF\u0631 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A.", true);
      }
    });
    wrap.append(copy);
    const close = document.createElement("p");
    close.className = "field-help";
    close.textContent = "\u067E\u0633 \u0627\u0632 \u0628\u0633\u062A\u0646 \u0627\u06CC\u0646 \u067E\u0646\u062C\u0631\u0647\u060C \u0627\u06CC\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062F\u0648\u0628\u0627\u0631\u0647 \u0627\u0632 \u0633\u0631\u0648\u0631 \u0642\u0627\u0628\u0644 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0646\u06CC\u0633\u062A\u0646\u062F. \u0628\u0631\u0627\u06CC \u062A\u06A9\u0645\u06CC\u0644 \u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC\u060C \u062D\u0633\u0627\u0628 \u0628\u0627\u06CC\u062F \u06A9\u062F \u0645\u0639\u062A\u0628\u0631 \u0634\u0634\u200C\u0631\u0642\u0645\u06CC \u062A\u0648\u0644\u06CC\u062F \u06A9\u0646\u062F.";
    wrap.append(close);
    showModal(wrap);
  }
  function displayRecoveryCodes(codes) {
    const wrap = document.createElement("div");
    const title = document.createElement("h2");
    title.textContent = "\u06A9\u062F\u0647\u0627\u06CC \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u06CC\u06A9\u200C\u0628\u0627\u0631\u0645\u0635\u0631\u0641";
    wrap.append(title);
    const warning = document.createElement("p");
    warning.className = "muted";
    warning.textContent = "\u0627\u06CC\u0646 \u06A9\u062F\u0647\u0627 \u0641\u0642\u0637 \u0627\u06A9\u0646\u0648\u0646 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0634\u062F\u0647\u200C\u0627\u0646\u062F. \u0647\u0631 \u06A9\u062F \u06CC\u06A9 \u0628\u0627\u0631 \u0642\u0627\u0628\u0644 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0633\u062A. \u0622\u0646\u200C\u0647\u0627 \u0631\u0627 \u062E\u0627\u0631\u062C \u0627\u0632 \u06AF\u0648\u0634\u06CC Authenticator \u0648 \u062F\u0631 \u0645\u062D\u0644 \u0627\u0645\u0646 \u0622\u0641\u0644\u0627\u06CC\u0646 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F.";
    wrap.append(warning);
    const grid = document.createElement("div");
    grid.className = "recovery-codes";
    codes.forEach((code) => {
      const node = document.createElement("code");
      node.textContent = code;
      grid.append(node);
    });
    wrap.append(grid);
    const copy = document.createElement("button");
    copy.className = "btn ghost";
    copy.textContent = "\u06A9\u067E\u06CC \u06A9\u062F\u0647\u0627";
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(codes.join("\n"));
        toast("\u06A9\u062F\u0647\u0627\u06CC \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u06A9\u067E\u06CC \u0634\u062F\u0646\u062F.");
      } catch {
        toast("\u06A9\u067E\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u0645\u0645\u06A9\u0646 \u0646\u06CC\u0633\u062A.", true);
      }
    });
    wrap.append(copy);
    const done = document.createElement("button");
    done.className = "btn primary";
    done.textContent = "\u06A9\u062F\u0647\u0627 \u0631\u0627 \u0630\u062E\u06CC\u0631\u0647 \u06A9\u0631\u062F\u0645";
    done.style.marginInlineStart = "8px";
    done.addEventListener("click", () => {
      hideModal();
      if (currentUser) showDashboard();
    });
    wrap.append(done);
    showModal(wrap);
  }
  function switchAuthTab(name) {
    document.querySelectorAll("[data-auth-tab]").forEach((button) => button.classList.toggle("active", button.dataset.authTab === name));
    $("#loginForm").hidden = name !== "login";
    $("#recoverForm").hidden = name !== "recover";
    $("#enrollForm").hidden = name !== "enroll";
  }
  function showAuth() {
    $("#authPanel").hidden = false;
    $("#dashboard").hidden = true;
    $("#logoutBtn").hidden = true;
    $("#identity").textContent = "";
    $("#bootstrapBox").hidden = false;
  }
  function showDashboard() {
    if (currentSessionType === "recovery") {
      showRecoveryWorkspace();
      return;
    }
    $("#authPanel").hidden = true;
    $("#dashboard").hidden = false;
    $("#logoutBtn").hidden = false;
    $("#identity").textContent = currentUser?.fullNameEn || currentUser?.full_name_en || "";
    $("#welcomeText").textContent = `${currentUser?.fullNameFa || currentUser?.full_name_fa || ""} \xB7 ${currentUser?.username || ""}`;
    const owner = currentUser?.role === "owner";
    $("#roleBadge").textContent = owner ? "Owner / Super Administrator" : "Portfolio Contributor";
    $("#statRole").textContent = owner ? "\u0645\u0627\u0644\u06A9" : "\u0645\u0634\u0627\u0631\u06A9\u062A\u200C\u06A9\u0646\u0646\u062F\u0647";
    document.querySelectorAll(".owner-only").forEach((el) => el.hidden = !owner);
    loadDashboard();
  }
  function showRecoveryWorkspace() {
    $("#authPanel").hidden = false;
    $("#dashboard").hidden = true;
    $("#logoutBtn").hidden = false;
    $("#identity").textContent = "Authenticator recovery";
    const panel = document.createElement("div");
    const h = document.createElement("h2");
    h.textContent = "\u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0627\u0645\u0646 \u062D\u0633\u0627\u0628";
    panel.append(h);
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = "\u0627\u06CC\u0646 \u0646\u0634\u0633\u062A \u0641\u0642\u0637 \u0627\u062C\u0627\u0632\u0647 \u062B\u0628\u062A Authenticator \u062C\u062F\u06CC\u062F \u0631\u0627 \u062F\u0627\u0631\u062F \u0648 \u0628\u0647 \u067E\u0631\u0648\u0698\u0647\u200C\u0647\u0627\u060C \u0641\u0627\u06CC\u0644\u200C\u0647\u0627 \u06CC\u0627 \u0645\u062F\u06CC\u0631\u06CC\u062A \u062A\u06CC\u0645 \u062F\u0633\u062A\u0631\u0633\u06CC \u0646\u062F\u0627\u0631\u062F.";
    panel.append(p);
    const button = document.createElement("button");
    button.className = "btn primary";
    button.textContent = "\u0633\u0627\u062E\u062A \u06A9\u0644\u06CC\u062F Authenticator \u062C\u062F\u06CC\u062F";
    button.addEventListener("click", async () => {
      try {
        const result = await api("/api/auth/recovery/reenroll", { method: "POST", body: "{}" });
        await displayEnrollment({ username: result.username, manualSetupKey: result.manualSetupKey, otpauthUri: result.otpauthUri, expiresAt: result.expiresAt }, "\u062B\u0628\u062A Authenticator \u062C\u062F\u06CC\u062F");
      } catch (e) {
        toast(e.message, true);
      }
    });
    panel.append(button);
    const form = document.createElement("form");
    form.className = "auth-form";
    form.style.marginTop = "20px";
    const label = document.createElement("label");
    label.textContent = "\u06A9\u062F \u0634\u0634\u200C\u0631\u0642\u0645\u06CC Authenticator \u062C\u062F\u06CC\u062F";
    const code = document.createElement("input");
    code.name = "code";
    code.inputMode = "numeric";
    code.pattern = "[0-9]{6}";
    code.maxLength = 6;
    code.required = true;
    label.append(code);
    form.append(label);
    const submit = document.createElement("button");
    submit.className = "btn secondary";
    submit.textContent = "\u062A\u0623\u06CC\u06CC\u062F \u0648 \u067E\u0627\u06CC\u0627\u0646 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC";
    form.append(submit);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const result = await api("/api/auth/recovery/complete", { method: "POST", body: JSON.stringify({ code: code.value }) });
        csrfToken = result.csrfToken;
        currentSessionType = "standard";
        const me = await api("/api/auth/me", { method: "GET" }, false);
        currentUser = me.user;
        currentSessionType = me.sessionType;
        displayRecoveryCodes(result.recoveryCodes);
      } catch (err) {
        toast(err.message, true);
      }
    });
    panel.append(form);
    showModal(panel);
  }
  async function initializeSession() {
    try {
      const me = await api("/api/auth/me", { method: "GET" }, false);
      currentUser = me.user;
      currentSessionType = me.sessionType;
      await getCsrf();
      showDashboard();
    } catch {
      showAuth();
    }
  }
  async function loadDashboard() {
    try {
      await Promise.all([loadProjects(), loadAssets()]);
      if (currentUser.role === "owner") await Promise.all([loadUsers(), loadEvents(), loadSettings()]);
      updateStats();
    } catch (e) {
      toast(e.message, true);
    }
  }
  function updateStats() {
    $("#statProjects").textContent = String(projects.length);
    $("#statPending").textContent = String(assets.filter((a) => a.publication_status === "pending_review").length);
  }
  function statusBadge(status) {
    const el = document.createElement("span");
    el.className = `status ${status}`;
    el.textContent = status;
    return el;
  }
  function actionButton(label, action, kind = "ghost") {
    const button = document.createElement("button");
    button.className = `btn ${kind}`;
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", action);
    return button;
  }
  function emptyList(target, message) {
    const p = document.createElement("p");
    p.className = "muted";
    p.textContent = message;
    target.replaceChildren(p);
  }
  async function loadProjects() {
    const data = await api("/api/admin/projects");
    projects = data.projects || [];
    canReorderProjects = Boolean(data.canReorder);
    const list = $("#projectList");
    list.replaceChildren();
    if (!projects.length) {
      emptyList(list, "\u0647\u0646\u0648\u0632 \u067E\u0631\u0648\u0698\u0647\u200C\u0627\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A.");
      return;
    }
    for (const project of projects) {
      const card = document.createElement("article");
      card.className = "item-card";
      const main = document.createElement("div");
      main.className = "item-main";
      const title = document.createElement("strong");
      title.textContent = `${project.title_fa} / ${project.title_en}`;
      main.append(title);
      const meta = document.createElement("div");
      meta.className = "item-meta";
      meta.textContent = `${project.slug} \xB7 ${project.creator_name || "Team"} \xB7 \u062A\u0631\u062A\u06CC\u0628 ${project.sort_order}`;
      main.append(meta);
      main.append(statusBadge(project.status));
      card.append(main);
      const actions = document.createElement("div");
      actions.className = "item-actions";
      if (currentUser.role === "owner" || project.created_by === currentUser.id && ["draft", "pending_review"].includes(project.status)) actions.append(actionButton("\u0648\u06CC\u0631\u0627\u06CC\u0634", () => editProject(project)));
      if (project.status === "draft" || project.status === "pending_review") actions.append(actionButton("\u0627\u0631\u0633\u0627\u0644 \u0628\u0631\u0627\u06CC \u0628\u0631\u0631\u0633\u06CC", () => projectAction(project.id, "submit"), "secondary"));
      if (canReorderProjects && (currentUser.role === "owner" || project.created_by === currentUser.id && ["draft", "pending_review"].includes(project.status))) {
        const movable = currentUser.role === "owner" ? projects : projects.filter((p) => p.created_by === currentUser.id && ["draft", "pending_review"].includes(p.status));
        const position = movable.findIndex((p) => p.id === project.id);
        if (position > 0) actions.append(actionButton("\u2191 \u0628\u0627\u0644\u0627\u062A\u0631", () => moveProject(project.id, -1)));
        if (position >= 0 && position < movable.length - 1) actions.append(actionButton("\u2193 \u067E\u0627\u06CC\u06CC\u0646\u200C\u062A\u0631", () => moveProject(project.id, 1)));
      }
      if (currentUser.role === "owner") {
        if (project.status !== "published") actions.append(actionButton("\u0627\u0646\u062A\u0634\u0627\u0631", () => projectAction(project.id, "publish"), "primary"));
        else actions.append(actionButton("\u0644\u063A\u0648 \u0627\u0646\u062A\u0634\u0627\u0631", () => projectAction(project.id, "unpublish")));
        actions.append(actionButton("\u0628\u0627\u06CC\u06AF\u0627\u0646\u06CC", () => projectAction(project.id, "archive")));
        actions.append(actionButton("\u062D\u0630\u0641", () => deleteProject(project.id), "danger"));
      }
      card.append(actions);
      list.append(card);
    }
  }
  async function moveProject(id, direction) {
    const movable = currentUser.role === "owner" ? [...projects] : projects.filter((p) => p.created_by === currentUser.id && ["draft", "pending_review"].includes(p.status));
    const index = movable.findIndex((p) => p.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= movable.length) return;
    [movable[index], movable[target]] = [movable[target], movable[index]];
    try {
      await api("/api/admin/projects/reorder", { method: "POST", body: JSON.stringify({ orderedIds: movable.map((p) => p.id) }) });
      toast("\u062A\u0631\u062A\u06CC\u0628 \u067E\u0631\u0648\u0698\u0647\u200C\u0647\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F.");
      await loadProjects();
    } catch (e) {
      toast(e.message, true);
    }
  }
  async function projectAction(id, action) {
    try {
      await api(`/api/admin/projects/${encodeURIComponent(id)}/${action}`, { method: "POST", body: "{}" });
      toast("\u0648\u0636\u0639\u06CC\u062A \u067E\u0631\u0648\u0698\u0647 \u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0634\u062F.");
      await loadProjects();
    } catch (e) {
      toast(e.message, true);
    }
  }
  async function deleteProject(id) {
    if (!confirm("\u0627\u06CC\u0646 \u067E\u0631\u0648\u0698\u0647 \u0627\u0632 \u067E\u0627\u06CC\u06AF\u0627\u0647 \u062F\u0627\u062F\u0647 \u062D\u0630\u0641 \u0634\u0648\u062F\u061F \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC R2 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u067E\u0627\u06A9 \u0646\u0645\u06CC\u200C\u0634\u0648\u0646\u062F \u062A\u0627 \u0627\u0632 \u062D\u0630\u0641 \u0646\u0627\u062E\u0648\u0627\u0633\u062A\u0647 \u0641\u0627\u06CC\u0644 \u0645\u0634\u062A\u0631\u06A9 \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0634\u0648\u062F.")) return;
    try {
      await api(`/api/admin/projects/${encodeURIComponent(id)}`, { method: "DELETE" });
      toast("\u067E\u0631\u0648\u0698\u0647 \u062D\u0630\u0641 \u0634\u062F.");
      await loadProjects();
    } catch (e) {
      toast(e.message, true);
    }
  }
  function existingGallerySnapshot() {
    try {
      return JSON.parse($('#projectForm [name="existingGalleryJson"]').value || "[]");
    } catch {
      return [];
    }
  }
  function addGalleryUploadRow(initialTarget, initialCaption) {
    const container = $("#galleryUploadRows");
    const row = document.createElement("div");
    row.className = "gallery-upload-row";
    const targetLabel = document.createElement("label");
    targetLabel.textContent = "\u0627\u062A\u0635\u0627\u0644 \u0627\u06CC\u0646 \u0631\u062F\u06CC\u0641 \u0628\u0647";
    const target = document.createElement("select");
    target.className = "gallery-target";
    const addOption = (value, label) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      target.append(option);
    };
    addOption("__new__", "\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u062C\u062F\u06CC\u062F (\u0627\u0632 \u0641\u0627\u06CC\u0644 \u0632\u06CC\u0631)");
    addOption("__cover__", "\u062A\u0635\u0648\u06CC\u0631 \u06A9\u0627\u0648\u0631 \u0641\u0639\u0644\u06CC \u067E\u0631\u0648\u0698\u0647");
    for (const item of existingGallerySnapshot()) addOption(item.previewAssetId, `\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0645\u0648\u062C\u0648\u062F: ${item.previewName || item.previewAssetId}`);
    if (initialTarget && Array.from(target.options).some((o) => o.value === initialTarget)) target.value = initialTarget;
    targetLabel.append(target);
    const previewLabel = document.createElement("label");
    previewLabel.textContent = "\u0641\u0627\u06CC\u0644 \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u062C\u062F\u06CC\u062F (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC \u0628\u0631\u0627\u06CC \u0647\u062F\u0641\u200C\u0647\u0627\u06CC \u0645\u0648\u062C\u0648\u062F)";
    const preview = document.createElement("input");
    preview.type = "file";
    preview.className = "gallery-preview-file";
    preview.accept = ".jpg,.jpeg,.png,.webp,.gif,.mp4,.webm,.mov";
    previewLabel.append(preview);
    const downloadsLabel = document.createElement("label");
    downloadsLabel.textContent = "\u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u062F\u0627\u0646\u0644\u0648\u062F\u06CC \u0648\u0627\u0628\u0633\u062A\u0647 \u0628\u0647 \u0627\u06CC\u0646 \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634";
    const downloads = document.createElement("input");
    downloads.type = "file";
    downloads.className = "gallery-download-files";
    downloads.multiple = true;
    downloadsLabel.append(downloads);
    const captionLabel = document.createElement("label");
    captionLabel.textContent = "\u062A\u0648\u0636\u06CC\u062D \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)";
    const caption = document.createElement("input");
    caption.type = "text";
    caption.className = "gallery-caption";
    caption.maxLength = 300;
    caption.value = initialCaption || "";
    if (initialCaption) row.dataset.captionPrefilled = "1";
    captionLabel.append(caption);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "btn danger";
    remove.textContent = "\u062D\u0630\u0641 \u0631\u062F\u06CC\u0641";
    remove.addEventListener("click", () => row.remove());
    row.append(targetLabel, previewLabel, downloadsLabel, captionLabel, remove);
    container.append(row);
  }
  function resetProjectForm() {
    const form = $("#projectForm");
    form.reset();
    form.elements.namedItem("projectId").value = "";
    form.elements.namedItem("existingCoverAssetId").value = "";
    form.elements.namedItem("existingGalleryJson").value = "[]";
    form.elements.namedItem("sortOrder").value = "1000";
    $("#galleryUploadRows").replaceChildren();
    editingProject = null;
    $("#projectFormTitle").textContent = "\u062B\u0628\u062A \u067E\u0631\u0648\u0698\u0647 \u062C\u062F\u06CC\u062F";
  }
  function editProject(project) {
    editingProject = project;
    const form = $("#projectForm");
    form.elements.namedItem("projectId").value = project.id;
    form.elements.namedItem("existingCoverAssetId").value = project.coverAssetId;
    form.elements.namedItem("existingGalleryJson").value = JSON.stringify(project.gallery || []);
    form.elements.namedItem("sortOrder").value = String(project.sort_order);
    form.elements.namedItem("actionMode").value = project.action_mode === "gallery" ? "gallery" : "contact";
    form.elements.namedItem("siteUrl").value = project.site_url || "";
    $("#galleryUploadRows").replaceChildren();
    for (const item of project.gallery || []) addGalleryUploadRow(item.previewAssetId, item.caption);
    form.elements.namedItem("titleFa").value = project.title_fa;
    form.elements.namedItem("titleEn").value = project.title_en;
    form.elements.namedItem("categoryFa").value = project.category_fa;
    form.elements.namedItem("categoryEn").value = project.category_en;
    form.elements.namedItem("descriptionFa").value = project.description_fa;
    form.elements.namedItem("descriptionEn").value = project.description_en;
    let tags = [];
    try {
      tags = JSON.parse(project.tags_json || "[]");
    } catch {
    }
    form.elements.namedItem("tags").value = tags.join(", ");
    $("#projectFormTitle").textContent = `\u0648\u06CC\u0631\u0627\u06CC\u0634: ${project.title_fa}`;
    form.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  async function uploadFile(file) {
    if (file.size <= 0 || file.size >= 25e6) throw new Error(`\u062D\u062C\u0645 \u0641\u0627\u06CC\u0644 ${file.name} \u0628\u0627\u06CC\u062F \u06A9\u0645\u062A\u0631 \u0627\u0632 \u06F2\u06F5\u066C\u06F0\u06F0\u06F0\u066C\u06F0\u06F0\u06F0 \u0628\u0627\u06CC\u062A \u0628\u0627\u0634\u062F.`);
    const turnstileToken = await getTurnstileToken("asset_upload");
    const headers = { "X-File-Name": encodeURIComponent(file.name), "Content-Type": file.type || "application/octet-stream" };
    if (turnstileToken) headers["X-Turnstile-Token"] = turnstileToken;
    const result = await api("/api/admin/uploads", { method: "POST", headers, body: file });
    return result.asset.id;
  }
  async function readProjectForm(shouldSubmit) {
    const form = $("#projectForm");
    const val = (name) => form.elements.namedItem(name).value.trim();
    const projectId = val("projectId");
    const coverFile = form.elements.namedItem("coverFile").files?.[0];
    let coverAssetId = val("existingCoverAssetId");
    if (coverFile) coverAssetId = await uploadFile(coverFile);
    if (!coverAssetId) throw new Error("\u062A\u0635\u0648\u06CC\u0631 \u06A9\u0627\u0648\u0631 \u067E\u0631\u0648\u0698\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.");
    let gallery = [];
    try {
      gallery = JSON.parse(val("existingGalleryJson") || "[]");
    } catch {
    }
    const rows = Array.from($("#galleryUploadRows").querySelectorAll(".gallery-upload-row"));
    for (const row of rows) {
      const target = row.querySelector(".gallery-target")?.value || "__new__";
      const previewFile = row.querySelector(".gallery-preview-file")?.files?.[0];
      const downloads = Array.from(row.querySelector(".gallery-download-files")?.files || []);
      const caption = row.querySelector(".gallery-caption")?.value.trim() || null;
      // A row without files only matters when it edits the caption of an existing preview.
      if (!previewFile && !downloads.length && target === "__new__") continue;
      if (!previewFile && !downloads.length && target === "__cover__" && !caption) continue;
      let targetId = target;
      if (target === "__new__") {
        if (!previewFile) throw new Error("\u0628\u0631\u0627\u06CC \u0631\u062F\u06CC\u0641 \u00AB\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u062C\u062F\u06CC\u062F\u00BB\u060C \u0627\u0628\u062A\u062F\u0627 \u0641\u0627\u06CC\u0644 \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.");
        targetId = await uploadFile(previewFile);
        gallery.push({ previewAssetId: targetId, downloadAssetIds: [], caption });
      } else {
        if (previewFile) throw new Error("\u0628\u0631\u0627\u06CC \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0645\u0648\u062C\u0648\u062F \u06CC\u0627 \u06A9\u0627\u0648\u0631\u060C \u0641\u0627\u06CC\u0644 \u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u062A\u0627\u0632\u0647 \u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u06A9\u0646\u06CC\u062F\u061B \u0647\u062F\u0641 \u0631\u0627 \u0631\u0648\u06CC \u00AB\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u062C\u062F\u06CC\u062F\u00BB \u0642\u0631\u0627\u0631 \u062F\u0647\u06CC\u062F.");
        if (target === "__cover__") {
          targetId = coverAssetId;
          if (!gallery.some((item) => item.previewAssetId === targetId)) gallery.push({ previewAssetId: targetId, downloadAssetIds: [] });
        }
        if (!gallery.some((item) => item.previewAssetId === targetId)) throw new Error("\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 \u0627\u0646\u062A\u062E\u0627\u0628\u200C\u0634\u062F\u0647 \u062F\u06CC\u06AF\u0631 \u062F\u0631 \u0627\u06CC\u0646 \u067E\u0631\u0648\u0698\u0647 \u0645\u0648\u062C\u0648\u062F \u0646\u06CC\u0633\u062A.");
      }
      const uploaded = [];
      for (const file of downloads) uploaded.push(await uploadFile(file));
      const existing = gallery.find((item) => item.previewAssetId === targetId);
      if (existing) {
        existing.downloadAssetIds = [...existing.downloadAssetIds || [], ...uploaded];
        // Only a row that was prefilled with this item's caption may change or clear it.
        if (caption || row.dataset.captionPrefilled) existing.caption = caption;
      }
    }
    const sortOrderField = form.elements.namedItem("sortOrder");
    const parsedOrder = Number(sortOrderField?.value || 1e3);
    if (!Number.isSafeInteger(parsedOrder) || Math.abs(parsedOrder) > 1e6) throw new Error("\u062A\u0631\u062A\u06CC\u0628 \u0646\u0645\u0627\u06CC\u0634 \u0628\u0627\u06CC\u062F \u0639\u062F\u062F \u0635\u062D\u06CC\u062D \u0628\u06CC\u0646 \u0645\u0646\u0641\u06CC \u06CC\u06A9 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0627 \u0645\u062B\u0628\u062A \u06CC\u06A9 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u0628\u0627\u0634\u062F.");
    const payload = { titleFa: val("titleFa"), titleEn: val("titleEn"), descriptionFa: val("descriptionFa"), descriptionEn: val("descriptionEn"), categoryFa: val("categoryFa"), categoryEn: val("categoryEn"), tags: val("tags").split(",").map((x) => x.trim()).filter(Boolean), coverAssetId, gallery, sortOrder: parsedOrder, actionMode: val("actionMode"), siteUrl: val("siteUrl").trim() || null };
    let id = projectId;
    if (projectId) await api(`/api/admin/projects/${encodeURIComponent(projectId)}`, { method: "PATCH", body: JSON.stringify(payload) });
    else {
      const created = await api("/api/admin/projects", { method: "POST", body: JSON.stringify(payload) });
      id = created.id;
    }
    if (shouldSubmit && id) await api(`/api/admin/projects/${encodeURIComponent(id)}/submit`, { method: "POST", body: "{}" });
    toast(shouldSubmit ? "\u067E\u0631\u0648\u0698\u0647 \u0628\u0631\u0627\u06CC \u0628\u0631\u0631\u0633\u06CC \u0627\u0631\u0633\u0627\u0644 \u0634\u062F." : "\u067E\u06CC\u0634\u200C\u0646\u0648\u06CC\u0633 \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F. \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u062C\u062F\u06CC\u062F \u062A\u0627 \u062A\u0623\u06CC\u06CC\u062F \u0645\u0627\u0644\u06A9 \u062E\u0635\u0648\u0635\u06CC \u0645\u06CC\u200C\u0645\u0627\u0646\u0646\u062F.");
    form.hidden = true;
    resetProjectForm();
    await loadDashboard();
  }
  async function previewAsset(asset) {
    const extension = String(asset.extension || "").replace(/^\./, "").toLowerCase();
    const mimeByExtension = {
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      webp: "image/webp",
      gif: "image/gif",
      mp4: "video/mp4",
      webm: "video/webm",
      mov: "video/quicktime"
    };
    const wrap = document.createElement("section");
    const heading = document.createElement("h2");
    heading.textContent = asset.original_name;
    const metadata = document.createElement("div");
    metadata.className = "item-meta";
    metadata.textContent = `${extension.toUpperCase()} \xB7 ${Number(asset.byte_size).toLocaleString()} bytes \xB7 ${asset.content_type || "Unknown MIME"}`;
    const note = document.createElement("p");
    note.className = "asset-preview-note";
    wrap.append(heading, metadata, note);
    showModal(wrap);
    if (asset.active_content) {
      note.textContent = "Preview is disabled for active or executable files.";
      return;
    }
    const expectedMime = mimeByExtension[extension];
    if (!expectedMime) {
      note.textContent = "Preview is disabled for this file type.";
      return;
    }
    if (!apiBase) {
      note.textContent = "API address is not configured.";
      return;
    }
    note.textContent = "Loading preview...";
    try {
      const response = await fetch(
        `${apiBase}/api/admin/assets/${encodeURIComponent(asset.id)}/preview`,
        {
          method: "GET",
          credentials: "include",
          headers: { "X-CSRF-Token": csrfToken }
        }
      );
      if (!response.ok) throw new Error("Preview request failed.");
      const responseMime = (response.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
      if (responseMime !== expectedMime) {
        throw new Error("Received MIME type does not match the allowed file type.");
      }
      const blob = await response.blob();
      if (blob.type && blob.type.split(";")[0].trim().toLowerCase() !== expectedMime) {
        throw new Error("Invalid received file type.");
      }
      if (!$("#modalContent").contains(wrap)) return;
      const url = URL.createObjectURL(blob);
      activeAssetPreviewUrl = url;
      if (expectedMime.startsWith("image/")) {
        const media = document.createElement("img");
        media.className = "asset-preview-media";
        media.alt = asset.original_name;
        media.loading = "lazy";
        media.src = url;
        wrap.append(media);
      } else {
        const media = document.createElement("video");
        media.className = "asset-preview-media";
        media.controls = true;
        media.preload = "metadata";
        media.playsInline = true;
        media.src = url;
        wrap.append(media);
      }
      note.textContent = "";
    } catch {
      if ($("#modalContent").contains(wrap)) {
        note.textContent = "Unable to load or display this preview.";
      }
    }
  }
  async function loadAssets() {
    const data = await api("/api/admin/assets");
    assets = data.assets || [];
    const list = $("#assetList");
    list.replaceChildren();
    if (!assets.length) {
      emptyList(list, "\u0641\u0627\u06CC\u0644\u06CC \u0628\u0631\u0627\u06CC \u0646\u0645\u0627\u06CC\u0634 \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F.");
      updateStats();
      return;
    }
    for (const asset of assets) {
      const card = document.createElement("article");
      card.className = "item-card";
      const main = document.createElement("div");
      main.className = "item-main";
      const title = document.createElement("strong");
      title.textContent = asset.original_name;
      main.append(title);
      const meta = document.createElement("div");
      meta.className = "item-meta";
      meta.textContent = `${asset.extension.toUpperCase()} \xB7 ${Number(asset.byte_size).toLocaleString()} bytes \xB7 uploader: ${asset.uploader_name || "legacy"}`;
      main.append(meta);
      const scan = document.createElement("div");
      scan.className = "item-meta";
      scan.textContent = `\u0627\u0639\u062A\u0628\u0627\u0631\u0633\u0646\u062C\u06CC: ${asset.validation_status} \xB7 \u0627\u0633\u06A9\u0646: ${asset.scan_status} \xB7 \u0627\u0646\u062A\u0634\u0627\u0631: ${asset.publication_status} \xB7 \u0648\u0636\u0639\u06CC\u062A \u062D\u0630\u0641: ${asset.deletion_status === "deleting" ? "\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u06A9\u0645\u06CC\u0644 \u062D\u0630\u0641" : "\u0641\u0639\u0627\u0644"}${asset.active_content ? " \xB7 \u0641\u0627\u06CC\u0644 \u0641\u0639\u0627\u0644/\u0627\u062C\u0631\u0627\u06CC\u06CC (\u0641\u0642\u0637 \u062F\u0627\u0646\u0644\u0648\u062F)" : ""}`;
      scan.textContent += asset.storage_provider === "legacy" ? " \xB7 Legacy\u061B \u0641\u0627\u06CC\u0644 \u0641\u06CC\u0632\u06CC\u06A9\u06CC \u062F\u0631 Pages \u0628\u0627\u0642\u06CC \u0645\u06CC\u200C\u0645\u0627\u0646\u062F" : " \xB7 ImageKit";
      main.append(scan);
      main.append(statusBadge(asset.publication_status));
      card.append(main);
      const actions = document.createElement("div");
      actions.className = "item-actions";
      actions.append(actionButton("\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634", () => previewAsset(asset)));
      if (currentUser.role === "owner" && asset.publication_status === "pending_review") actions.append(actionButton("\u062A\u0623\u06CC\u06CC\u062F \u062F\u0633\u062A\u06CC", () => approveAsset(asset.id), "primary"));
      if (currentUser.role === "owner") actions.append(actionButton(asset.storage_provider === "legacy" ? asset.deletion_status === "deleting" ? "\u062A\u06A9\u0645\u06CC\u0644 \u062D\u0630\u0641 \u0627\u0632 \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647" : "\u062D\u0630\u0641 \u0627\u0632 \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647" : asset.deletion_status === "deleting" ? "\u062A\u0644\u0627\u0634 \u0645\u062C\u062F\u062F \u0628\u0631\u0627\u06CC \u062D\u0630\u0641" : "\u062D\u0630\u0641 \u0641\u0627\u06CC\u0644", () => deleteAsset(asset.id), "danger"));
      card.append(actions);
      list.append(card);
    }
    updateStats();
  }
  async function approveAsset(id) {
    const note = "Owner reviewed the file manually. No malware scanner is configured; this is not a virus-free certification.";
    if (!confirm("\u0641\u0627\u06CC\u0644 \u0631\u0627 \u067E\u0633 \u0627\u0632 \u0628\u0631\u0631\u0633\u06CC \u062F\u0633\u062A\u06CC \u062A\u0623\u06CC\u06CC\u062F \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F \u062A\u0648\u062C\u0647: \u0647\u06CC\u0686 \u0627\u0633\u06A9\u0646 \u0628\u062F\u0627\u0641\u0632\u0627\u0631\u06CC \u0627\u0646\u062C\u0627\u0645 \u0646\u0634\u062F\u0647 \u0648 \u062A\u0623\u06CC\u06CC\u062F \u0628\u0647 \u0645\u0639\u0646\u06CC \u062A\u0636\u0645\u06CC\u0646 \u067E\u0627\u06A9\u200C\u0628\u0648\u062F\u0646 \u0641\u0627\u06CC\u0644 \u0646\u06CC\u0633\u062A.")) return;
    try {
      await api(`/api/admin/assets/${encodeURIComponent(id)}/approve`, { method: "POST", body: JSON.stringify({ reviewNote: note }) });
      toast("\u0641\u0627\u06CC\u0644 \u062A\u0623\u06CC\u06CC\u062F \u0634\u062F\u061B \u0647\u0646\u0648\u0632 \u0628\u0627\u06CC\u062F \u067E\u0631\u0648\u0698\u0647 \u0645\u0646\u062A\u0634\u0631 \u0634\u0648\u062F.");
      await loadAssets();
    } catch (e) {
      toast(e.message, true);
    }
  }
  async function deleteAsset(id) {
    const asset = assets.find((item) => item.id === id);
    const retry = asset?.deletion_status === "deleting";
    const message = retry ? asset?.storage_provider === "legacy" ? "\u062D\u0630\u0641 \u0627\u0632 \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u0642\u0628\u0644\u0627\u064B \u0634\u0631\u0648\u0639 \u0634\u062F\u0647 \u0627\u0633\u062A. \u0628\u0627 \u0627\u062F\u0627\u0645\u0647\u060C \u0631\u06A9\u0648\u0631\u062F \u062F\u06CC\u062A\u0627\u0628\u06CC\u0633 \u062D\u0630\u0641 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0641\u0627\u06CC\u0644 \u0641\u06CC\u0632\u06CC\u06A9\u06CC \u062F\u0631 Pages \u0628\u0627\u0642\u06CC \u0645\u06CC\u200C\u0645\u0627\u0646\u062F. \u0627\u062F\u0627\u0645\u0647 \u0645\u06CC\u200C\u062F\u0647\u06CC\u062F\u061F" : "\u062D\u0630\u0641 \u0627\u06CC\u0646 \u0641\u0627\u06CC\u0644 \u0642\u0628\u0644\u0627\u064B \u0634\u0631\u0648\u0639 \u0634\u062F\u0647 \u0627\u0645\u0627 \u06A9\u0627\u0645\u0644 \u0646\u0634\u062F\u0647 \u0627\u0633\u062A. \u0628\u0631\u0627\u06CC \u062A\u06A9\u0645\u06CC\u0644 \u062D\u0630\u0641 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F\u061F" : asset?.storage_provider === "legacy" ? "\u0627\u06CC\u0646 \u0641\u0627\u06CC\u0644 \u0641\u0642\u0637 \u0627\u0632 \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u0648 \u0646\u0645\u0627\u06CC\u0634 \u067E\u0631\u0648\u0698\u0647\u200C\u0647\u0627 \u062D\u0630\u0641 \u0645\u06CC\u200C\u0634\u0648\u062F\u061B \u0641\u0627\u06CC\u0644 \u0641\u06CC\u0632\u06CC\u06A9\u06CC \u0622\u0646 \u062F\u0631 Pages \u0628\u0627\u0642\u06CC \u0645\u06CC\u200C\u0645\u0627\u0646\u062F. \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u0645\u062A\u0635\u0644 \u0628\u0647 \u067E\u0631\u0648\u0698\u0647 \u0642\u0627\u0628\u0644 \u062D\u0630\u0641 \u0646\u06CC\u0633\u062A\u0646\u062F. \u0627\u062F\u0627\u0645\u0647 \u0645\u06CC\u200C\u062F\u0647\u06CC\u062F\u061F" : "\u0627\u06CC\u0646 \u0641\u0627\u06CC\u0644 \u062D\u0630\u0641 \u0634\u0648\u062F\u061F \u0641\u0627\u06CC\u0644\u200C\u0647\u0627\u06CC \u0645\u062A\u0635\u0644 \u0628\u0647 \u067E\u0631\u0648\u0698\u0647 \u0642\u0627\u0628\u0644 \u062D\u0630\u0641 \u0646\u06CC\u0633\u062A\u0646\u062F.";
    if (!confirm(message)) return;
    try {
      await api(`/api/admin/assets/${encodeURIComponent(id)}`, { method: "DELETE" });
      toast(asset?.storage_provider === "legacy" ? "\u0641\u0627\u06CC\u0644 \u0627\u0632 \u06A9\u062A\u0627\u0628\u062E\u0627\u0646\u0647 \u062D\u0630\u0641 \u0634\u062F\u061B \u0646\u0633\u062E\u0647 \u0641\u06CC\u0632\u06CC\u06A9\u06CC \u062F\u0631 Pages \u0628\u0627\u0642\u06CC \u0645\u0627\u0646\u062F\u0647 \u0627\u0633\u062A." : "\u0641\u0627\u06CC\u0644 \u062D\u0630\u0641 \u0634\u062F.");
      await loadAssets();
    } catch (e) {
      toast(e.message, true);
      try {
        await loadAssets();
      } catch {
      }
    }
  }
  async function loadUsers() {
    const data = await api("/api/admin/users");
    users = data.users || [];
    const list = $("#teamList");
    list.replaceChildren();
    for (const user of users) {
      const card = document.createElement("article");
      card.className = "item-card";
      const main = document.createElement("div");
      main.className = "item-main";
      const title = document.createElement("strong");
      title.textContent = `${user.full_name_fa} / ${user.full_name_en}`;
      main.append(title);
      const meta = document.createElement("div");
      meta.className = "item-meta";
      meta.textContent = `${user.role} \xB7 username: ${user.username || "\u062A\u0639\u06CC\u06CC\u0646\u200C\u0646\u0634\u062F\u0647"} \xB7 sessions: ${user.active_session_count} \xB7 recovery codes: ${user.unused_recovery_codes}`;
      main.append(meta);
      main.append(statusBadge(user.status));
      card.append(main);
      const actions = document.createElement("div");
      actions.className = "item-actions";
      actions.append(actionButton(user.username ? "\u0635\u062F\u0648\u0631 \u0645\u062C\u062F\u062F Authenticator" : "\u062A\u0639\u06CC\u06CC\u0646 \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0648 \u062F\u0639\u0648\u062A", () => inviteUser(user), "secondary"));
      actions.append(actionButton("\u0644\u063A\u0648 \u0646\u0634\u0633\u062A\u200C\u0647\u0627", () => userAction(user.id, "revoke-sessions")));
      if (user.id !== "team-owner") {
        if (user.status === "suspended") actions.append(actionButton("\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u0645\u062C\u062F\u062F", () => userAction(user.id, "reactivate"), "primary"));
        else actions.append(actionButton("\u062A\u0639\u0644\u06CC\u0642 \u062D\u0633\u0627\u0628", () => userAction(user.id, "suspend"), "danger"));
      }
      card.append(actions);
      list.append(card);
    }
  }
  async function inviteUser(user) {
    const username = prompt(`\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062C\u062F\u06CC\u062F \u0628\u0631\u0627\u06CC ${user.full_name_en} \u0631\u0627 \u062A\u0639\u06CC\u06CC\u0646 \u06A9\u0646\u06CC\u062F. \u0627\u0632 \u062D\u062F\u0633\u200C\u0632\u062F\u0646 \u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062E\u0648\u062F\u062F\u0627\u0631\u06CC \u06A9\u0646\u06CC\u062F.`, user.username || "");
    if (!username) return;
    try {
      const data = await api(`/api/admin/users/${encodeURIComponent(user.id)}/enroll`, { method: "POST", body: JSON.stringify({ username }) });
      await displayEnrollment(data.enrollment, `\u062F\u0639\u0648\u062A \u0627\u0645\u0646 \u0628\u0631\u0627\u06CC ${user.full_name_en}`);
      await loadUsers();
    } catch (e) {
      toast(e.message, true);
    }
  }
  async function userAction(id, action) {
    if (action === "suspend" && !confirm("\u0627\u06CC\u0646 \u062D\u0633\u0627\u0628 \u062A\u0639\u0644\u06CC\u0642 \u0648 \u062A\u0645\u0627\u0645 \u0646\u0634\u0633\u062A\u200C\u0647\u0627 \u0648 \u06A9\u062F\u0647\u0627\u06CC \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0622\u0646 \u0628\u0627\u0637\u0644 \u0634\u0648\u0646\u062F\u061F")) return;
    try {
      await api(`/api/admin/users/${encodeURIComponent(id)}/${action}`, { method: "POST", body: "{}" });
      toast("\u0639\u0645\u0644\u06CC\u0627\u062A \u062D\u0633\u0627\u0628 \u0627\u0646\u062C\u0627\u0645 \u0634\u062F.");
      await loadUsers();
    } catch (e) {
      toast(e.message, true);
    }
  }
  async function loadEvents() {
    const data = await api("/api/admin/events?limit=100");
    const list = $("#eventList");
    list.replaceChildren();
    if (!data.events?.length) {
      emptyList(list, "\u0631\u0648\u06CC\u062F\u0627\u062F \u062B\u0628\u062A\u200C\u0634\u062F\u0647\u200C\u0627\u06CC \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F.");
      return;
    }
    for (const event of data.events) {
      const card = document.createElement("article");
      card.className = "item-card";
      const main = document.createElement("div");
      main.className = "item-main";
      const title = document.createElement("strong");
      title.textContent = event.event_type;
      main.append(title);
      const meta = document.createElement("div");
      meta.className = "item-meta";
      let details = "";
      try {
        details = JSON.stringify(JSON.parse(event.details_json || "{}"));
      } catch {
      }
      meta.textContent = `${event.actor_name || "System"} \xB7 ${event.target_type || ""} ${event.target_id || ""} \xB7 ${new Date(event.created_at * 1e3).toLocaleString()} \xB7 ${details}`;
      main.append(meta);
      card.append(main);
      list.append(card);
    }
  }
  async function loadSettings() {
    const data = await api("/api/admin/settings");
    const settings = Object.fromEntries((data.settings || []).map((s) => [s.setting_key, s.setting_value]));
    const form = $("#settingsForm");
    form.elements.namedItem("maxUploadBytes").value = settings.max_upload_bytes || "24999999";
    form.elements.namedItem("allowContributorReordering").checked = settings.allow_contributor_reordering === "1";
    const list = $("#filePolicyList");
    list.replaceChildren();
    (data.fileTypes || []).forEach((policy) => {
      const card = document.createElement("label");
      card.className = "item-card";
      const text = document.createElement("span");
      text.textContent = `.${policy.extension} \xB7 ${policy.category} \xB7 ${policy.mime_type}`;
      card.append(text);
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !!policy.enabled;
      input.dataset.extension = policy.extension;
      card.append(input);
      list.append(card);
    });
  }
  function showSection(name) {
    document.querySelectorAll("[data-panel]").forEach((panel) => panel.hidden = panel.dataset.panel !== name);
    document.querySelectorAll("[data-section]").forEach((button) => button.classList.toggle("active", button.dataset.section === name));
  }
  $("#loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    const form = e.currentTarget;
    const button = form.querySelector("button[type=submit]");
    setBusy(button, true, "\u062F\u0631 \u062D\u0627\u0644 \u0628\u0631\u0631\u0633\u06CC...");
    try {
      const values = Object.fromEntries(new FormData(form).entries());
      const turnstileToken = await getTurnstileToken("admin_login");
      const data = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ ...values, turnstileToken }) }, false);
      currentUser = data.user;
      csrfToken = data.csrfToken;
      currentSessionType = "standard";
      showDashboard();
      toast("\u0648\u0631\u0648\u062F \u0645\u0648\u0641\u0642 \u0628\u0648\u062F.");
    } catch (err) {
      toast(err.message, true);
    } finally {
      busy = false;
      setBusy(button, false, "\u0648\u0631\u0648\u062F \u0627\u0645\u0646");
    }
  });
  $("#recoverForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const values = Object.fromEntries(new FormData(form).entries());
      const turnstileToken = await getTurnstileToken("account_recovery");
      const data = await api("/api/auth/recovery", { method: "POST", body: JSON.stringify({ ...values, turnstileToken }) }, false);
      csrfToken = data.csrfToken;
      currentSessionType = "recovery";
      showRecoveryWorkspace();
      toast("\u06A9\u062F \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u067E\u0630\u06CC\u0631\u0641\u062A\u0647 \u0634\u062F.");
    } catch (err) {
      toast(err.message, true);
    }
  });
  $("#enrollForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const data = await api("/api/auth/enroll/complete", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) }, false);
      currentUser = data.user;
      csrfToken = data.csrfToken;
      currentSessionType = "standard";
      displayRecoveryCodes(data.recoveryCodes);
    } catch (err) {
      toast(err.message, true);
    }
  });
  $("#bootstrapForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const result = await api("/api/auth/bootstrap-owner", { method: "POST", headers: { "X-Bootstrap-Token": String(data.bootstrapToken) }, body: JSON.stringify({ username: data.username }) }, false);
      form.reset();
      await displayEnrollment(result.enrollment, "\u062B\u0628\u062A \u0627\u0648\u0644\u06CC\u0647 \u062D\u0633\u0627\u0628 \u0645\u0627\u0644\u06A9");
    } catch (err) {
      toast(err.message, true);
    }
  });
  document.querySelectorAll("[data-auth-tab]").forEach((button) => button.addEventListener("click", () => switchAuthTab(button.dataset.authTab || "login")));
  document.querySelectorAll("[data-section]").forEach((button) => button.addEventListener("click", () => showSection(button.dataset.section || "overview")));
  $("#logoutBtn").addEventListener("click", async () => {
    try {
      await api("/api/auth/logout", { method: "POST", body: "{}" });
    } catch {
    }
    currentUser = null;
    csrfToken = "";
    hideModal();
    showAuth();
    toast("\u0627\u0632 \u062D\u0633\u0627\u0628 \u062E\u0627\u0631\u062C \u0634\u062F\u06CC\u062F.");
  });
  $("#newProjectBtn").addEventListener("click", () => {
    resetProjectForm();
    $("#projectForm").hidden = false;
    $("#projectForm").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#addGalleryRowBtn").addEventListener("click", addGalleryUploadRow);
  $("#cancelProjectBtn").addEventListener("click", () => {
    $("#projectForm").hidden = true;
    resetProjectForm();
  });
  $("#projectForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    try {
      await readProjectForm(false);
    } catch (err) {
      toast(err.message, true);
    } finally {
      busy = false;
    }
  });
  $("#submitProjectBtn").addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    try {
      await readProjectForm(true);
    } catch (err) {
      toast(err.message, true);
    } finally {
      busy = false;
    }
  });
  $("#refreshAssetsBtn").addEventListener("click", () => loadAssets().catch((e) => toast(e.message, true)));
  $("#refreshUsersBtn").addEventListener("click", () => loadUsers().catch((e) => toast(e.message, true)));
  $("#refreshEventsBtn").addEventListener("click", () => loadEvents().catch((e) => toast(e.message, true)));
  $("#settingsForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const maxUploadBytes = Number(form.elements.namedItem("maxUploadBytes").value);
    const allowContributorReordering = form.elements.namedItem("allowContributorReordering").checked;
    const fileTypes = Array.from($("#filePolicyList").querySelectorAll("input[data-extension]")).map((input) => ({ extension: input.dataset.extension, enabled: input.checked }));
    try {
      await api("/api/admin/settings", { method: "PATCH", body: JSON.stringify({ maxUploadBytes, allowContributorReordering, fileTypes }) });
      toast("\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F.");
      await loadSettings();
    } catch (err) {
      toast(err.message, true);
    }
  });
  $("#modalClose").addEventListener("click", hideModal);
  $("#modal").addEventListener("click", (e) => {
    if (e.target === $("#modal")) hideModal();
  });
  if (apiBase && !apiBase.includes("REPLACE-WITH-WORKER")) initializeSession();
  else showAuth();
})();

/* ---------- soft glowing cursor trail (desktop pointers only) ---------- */
(function(){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion) return;
  if(window.matchMedia('(hover:none), (pointer:coarse)').matches) return; /* touch: no cursor trail */

  const canvas = document.createElement('canvas');
  canvas.id = 'cursor-trail';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  /* two-tone trail: the fresh end (near the cursor) and the fading tail
     are two different brand colors — emerald and gold — and which end
     carries which color slowly swaps back and forth every 2s, so you
     get "green head / gold tail" one moment and the reverse the next */
  const EMERALD = {r:52,g:211,b:153};   /* #34d399 */
  const GOLD    = {r:212,g:175,b:55};   /* #d4af37 */
  function lerpRGB(c1,c2,t){
    return { r:c1.r+(c2.r-c1.r)*t, g:c1.g+(c2.g-c1.g)*t, b:c1.b+(c2.b-c1.b)*t };
  }
  function rgbStr(c){ return `${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)}`; }

  let w,h, points = [];
  function resize(){ w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, {passive:true});

  let lastX = null, lastY = null;
  window.addEventListener('pointermove', (e)=>{
    if(lastX !== null && Math.hypot(e.clientX-lastX, e.clientY-lastY) < 5) return;
    lastX = e.clientX; lastY = e.clientY;
    points.push({ x:e.clientX, y:e.clientY, born:performance.now() });
    if(points.length > 46) points.shift();
  }, {passive:true});

  const maxLife = 850;     /* ms a single trail point stays visible */
  const swapPeriod = 4000; /* ms for a full back-and-forth — each direction takes 2s */
  function draw(now){
    ctx.clearRect(0,0,w,h);
    /* 0..1, smoothly oscillating — which color sits at the head right now */
    const swap = (Math.sin((now/swapPeriod)*Math.PI*2 - Math.PI/2) + 1) / 2;
    const headC = lerpRGB(EMERALD, GOLD, swap);
    const tailC = lerpRGB(GOLD, EMERALD, swap);
    points = points.filter(p => now - p.born < maxLife);
    for(const p of points){
      const age = (now - p.born) / maxLife; /* 0 = head/fresh, 1 = tail/about to fade */
      const color = rgbStr(lerpRGB(headC, tailC, age));
      const alpha = (1 - age) * 0.4;
      const radius = 34 + age * 30;
      const grad = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,radius);
      grad.addColorStop(0, `rgba(${color},${alpha})`);
      grad.addColorStop(1, `rgba(${color},0)`);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x,p.y,radius,0,Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
