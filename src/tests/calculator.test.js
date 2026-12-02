const { spawnSync } = require('child_process');
const { join } = require('path');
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
  test('resto da divisão', () => expect(modulo(10, 3)).toBe(1));
  test('dividendo negativo', () => expect(modulo(-10, 3)).toBe(-1));
  test('divisor zero lança erro', () => {
    expect(() => modulo(10, 0)).toThrow('Divisão por zero não é permitida.');
    expect(() => modulo(0, -0)).toThrow('Divisão por zero não é permitida.');
  });
});

describe('power', () => {
  test('expoente positivo', () => expect(power(2, 3)).toBe(8));
  test('expoente zero', () => expect(power(2, 0)).toBe(1));
  test('expoente negativo', () => expect(power(2, -2)).toBe(0.25));
  test('base negativa com expoente inteiro', () => expect(power(-2, 3)).toBe(-8));
  test('zero elevado a expoente negativo lança erro', () => {
    expect(() => power(0, -1)).toThrow();
  });
  test('potência sem resultado real lança erro', () => {
    expect(() => power(-1, 0.5)).toThrow();
  });
});

describe('square root', () => {
  test('raiz exata', () => expect(squareRoot(9)).toBe(3));
  test('raiz decimal', () => expect(squareRoot(2)).toBeCloseTo(Math.SQRT2));
  test('raiz de zero', () => expect(squareRoot(0)).toBe(0));
  test('número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('Raiz quadrada de número negativo não é permitida.');
  });
});

describe('CLI', () => {
  const run = (...args) => spawnSync(process.execPath, [join(__dirname, '../calculator.js'), ...args], { encoding: 'utf8' });

  test.each([
    [['mod', '10', '3'], '1'],
    [['power', '2', '3'], '8'],
    [['sqrt', '9'], '3'],
    [['squareRoot', '9'], '3'],
    [['add', '2', '3'], '5'],
  ])('%j retorna %s', (args, expected) => {
    const result = run(...args);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
  });

  test.each([
    ['mod', '1', '0'],
    ['power', '0', '-1'],
    ['sqrt', '-1'],
  ])('%j informa erro', (...args) => {
    const result = run(...args);
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/^Erro:/);
  });

  test.each([
    ['sqrt'],
    ['sqrt', 'inválido'],
    ['mod', '1'],
    ['add', '2'],
  ])('%j informa uso inválido', (...args) => {
    const result = run(...args);
    expect(result.status).toBe(1);
    expect(result.stderr).toMatch(/^Uso:/);
  });
});
