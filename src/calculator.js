#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   - addition       (add, +)  : a + b
 *   - subtraction    (sub, -)  : a - b
 *   - multiplication (mul, x)  : a * b
 *   - division       (div, /)  : a / b (divisão por zero gera erro)
 *   - modulo         (mod, %)  : resto da divisão de a por b
 *   - power          (pow)     : a elevado a b
 *   - square root    (sqrt)    : raiz quadrada de a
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
    throw new Error('Divisão por zero não é permitida.');
  }
  return a % b;
}

// Power: eleva a base ao expoente
function power(base, exponent) {
  if (base === 0 && exponent < 0) {
    throw new Error('Zero não pode ser elevado a um expoente negativo.');
  }
  const result = Math.pow(base, exponent);
  if (Number.isNaN(result)) {
    throw new Error('Potência não é um número real.');
  }
  return result;
}

// Square root: calcula a raiz quadrada de um número
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  add, '+': add,
  sub: subtract, subtract, '-': subtract,
  mul: multiply, multiply, x: multiply,
  div: divide, divide, '/': divide,
  mod: modulo, modulo, '%': modulo,
  pow: power, power,
  sqrt: squareRoot, squareRoot,
};

function main(args) {
  const [op, rawA, rawB] = args;
  const a = Number(rawA);
  const b = Number(rawB);

  const unary = op === 'sqrt' || op === 'squareRoot';

  if (!op || !operations[op] || rawA === undefined || Number.isNaN(a) || (!unary && (rawB === undefined || Number.isNaN(b)))) {
    console.error('Uso: node src/calculator.js <add|sub|mul|div|mod|pow> <a> <b> ou <sqrt> <a>');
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
