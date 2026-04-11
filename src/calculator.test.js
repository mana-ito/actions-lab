const { add, subtract, multiply, divide } = require("./calculator");

describe("add()", () => {
  test("正の数の足し算", () => {
    expect(add(2, 3)).toBe(5);
  });
  test("負の数を含む足し算", () => {
    expect(add(-1, 4)).toBe(3);
  });
  test("数値以外を渡すとエラー", () => {
    expect(() => add("a", 1)).toThrow(TypeError);
  });
});

describe("subtract()", () => {
  test("引き算の基本", () => {
    expect(subtract(10, 4)).toBe(6);
  });
  test("結果が負になる場合", () => {
    expect(subtract(3, 7)).toBe(-4);
  });
});

describe("multiply()", () => {
  test("掛け算の基本", () => {
    expect(multiply(3, 4)).toBe(12);
  });
  test("ゼロをかける", () => {
    expect(multiply(5, 0)).toBe(0);
  });
});

describe("divide()", () => {
  test("割り算の基本", () => {
    expect(divide(10, 2)).toBe(5);
  });
  test("ゼロ除算はエラー", () => {
    expect(() => divide(5, 0)).toThrow("ゼロ除算はできません");
  });
  test("小数の結果", () => {
    expect(divide(1, 3)).toBeCloseTo(0.333, 3);
  });
});
