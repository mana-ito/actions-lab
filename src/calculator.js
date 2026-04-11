/**
 * シンプルな計算ライブラリ
 * GitHub Actions の学習用サンプル
 */

function add(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("引数は数値でなければなりません");
  }
  return a + b;
}

function subtract(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("引数は数値でなければなりません");
  }
  return a - b;
}

function multiply(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("引数は数値でなければなりません");
  }
  return a * b;
}

function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("引数は数値でなければなりません");
  }
  if (b === 0) {
    throw new Error("ゼロ除算はできません");
  }
  return a / b;
}

module.exports = { add, subtract, multiply, divide };
