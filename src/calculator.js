#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   add       (adição)        -> a + b
 *   subtract  (subtração)     -> a - b
 *   multiply  (multiplicação) -> a * b
 *   divide    (divisão)       -> a / b (divisão por zero gera erro)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Exemplo: node src/calculator.js add 2 3
 */

const operations = {
  // Adição
  add: (a, b) => a + b,
  // Subtração
  subtract: (a, b) => a - b,
  // Multiplicação
  multiply: (a, b) => a * b,
  // Divisão
  divide: (a, b) => {
    if (b === 0) {
      throw new Error('Divisão por zero não é permitida.');
    }
    return a / b;
  },
};

function usage() {
  return `Uso: node src/calculator.js <operação> <número1> <número2>
Operações: ${Object.keys(operations).join(', ')}`;
}

function main(args) {
  if (args.length !== 3) {
    throw new Error(`Número de argumentos inválido.\n${usage()}`);
  }

  const [op, rawA, rawB] = args;
  const operation = operations[op];
  if (!Object.hasOwn(operations, op)) {
    throw new Error(`Operação desconhecida: "${op}".\n${usage()}`);
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || Number.isNaN(a) || Number.isNaN(b)) {
    throw new Error('Ambos os operandos devem ser números válidos.');
  }

  return operation(a, b);
}

try {
  console.log(main(process.argv.slice(2)));
} catch (err) {
  console.error(`Erro: ${err.message}`);
  process.exit(1);
}
