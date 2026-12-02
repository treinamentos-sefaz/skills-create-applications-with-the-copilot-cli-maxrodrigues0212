const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('números negativos', () => expect(add(-2, -3)).toBe(-5));
  test('com zero', () => expect(add(7, 0)).toBe(7));
  test('decimais', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('resultado negativo', () => expect(subtract(4, 10)).toBe(-6));
  test('com zero', () => expect(subtract(5, 0)).toBe(5));
  test('decimais', () => expect(subtract(1.5, 0.5)).toBeCloseTo(1));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('por zero', () => expect(multiply(9, 0)).toBe(0));
  test('sinais diferentes', () => expect(multiply(-3, 4)).toBe(-12));
  test('dois negativos', () => expect(multiply(-3, -4)).toBe(12));
  test('decimais', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('resultado decimal', () => expect(divide(1, 4)).toBeCloseTo(0.25));
  test('numerador zero', () => expect(divide(0, 5)).toBe(0));
  test('números negativos', () => expect(divide(-10, 2)).toBe(-5));
  test('divisão por zero lança erro', () => {
    expect(() => divide(1, 0)).toThrow('Divisão por zero não é permitida.');
  });
  test('zero dividido por zero lança erro', () => {
    expect(() => divide(0, 0)).toThrow();
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('divisão exata', () => expect(modulo(10, 5)).toBe(0));
  test('dividendo menor que divisor', () => expect(modulo(2, 5)).toBe(2));
  test('dividendo negativo', () => expect(modulo(-5, 3)).toBe(-2));
  test('decimais', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero não é permitido.');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('expoente zero', () => expect(power(5, 0)).toBe(1));
  test('expoente um', () => expect(power(7, 1)).toBe(7));
  test('expoente negativo', () => expect(power(2, -2)).toBeCloseTo(0.25));
  test('base negativa', () => expect(power(-2, 3)).toBe(-8));
  test('expoente fracionário', () => expect(power(9, 0.5)).toBe(3));
  test('zero elevado a zero', () => expect(power(0, 0)).toBe(1));
});

describe('squareRoot', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('zero', () => expect(squareRoot(0)).toBe(0));
  test('resultado decimal', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('Não é possível calcular a raiz quadrada de número negativo.');
  });
  test('negativo decimal lança erro', () => {
    expect(() => squareRoot(-0.0001)).toThrow();
  });
});
