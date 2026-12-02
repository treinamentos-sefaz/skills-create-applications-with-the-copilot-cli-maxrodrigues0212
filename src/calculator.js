#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition       (add, +)  : a + b
 *   - subtraction    (sub, -)  : a - b
 *   - multiplication (mul, x)  : a * b
 *   - division       (div, /)  : a / b (divisão por zero gera erro)
 *   - modulo         (mod, %)  : resto da divisão de a por b (b = 0 gera erro)
 *   - power          (pow, ^)  : base elevada ao expoente
 *   - squareRoot     (sqrt)    : raiz quadrada de n (negativo gera erro)
 *
 * Uso: node src/calculator.js <operação> <a> [b]
 * Exemplo: node src/calculator.js add 2 3
 */

// Addition: soma dois números
function add(a, b) {
  return a + b;
}

// Subtraction: subtrai b de a
function subtract(a, b) {
  return a - b;
}

// Multiplication: multiplica dois números
function multiply(a, b) {
  return a * b;
}

// Division: divide a por b
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

// Modulo: resto da divisão de a por b
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

// Power: base elevada ao expoente
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Square root: raiz quadrada de n
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Não é possível calcular a raiz quadrada de número negativo.');
  }
  return Math.sqrt(n);
}

const unaryOperations = new Set([squareRoot]);

const operations = {
  add, '+': add,
  sub: subtract, subtract, '-': subtract,
  mul: multiply, multiply, x: multiply,
  div: divide, divide, '/': divide,
  mod: modulo, modulo, '%': modulo,
  pow: power, power, '^': power,
  sqrt: squareRoot, squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const a = Number(rawA);
  const b = Number(rawB);
  const unary = unaryOperations.has(operations[op]);

  if (!op || !operations[op] || rawA === undefined || Number.isNaN(a) ||
      (!unary && (rawB === undefined || Number.isNaN(b)))) {
    console.error('Uso: node src/calculator.js <add|sub|mul|div|mod|pow> <a> <b> | sqrt <n>');
    process.exit(1);
  }

  try {
    console.log(operations[op](a, b));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
