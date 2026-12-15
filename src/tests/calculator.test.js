const { spawnSync } = require('node:child_process');
const path = require('node:path');

const CLI = path.join(__dirname, '..', 'calculator.js');

const run = (...args) => {
  const r = spawnSync('node', [CLI, ...args], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout.trim(), err: r.stderr.trim() };
};

describe('addition', () => {
  test.each([
    ['2', '3', '5'],
    ['-2', '-3', '-5'],
    ['-2', '3', '1'],
    ['0', '0', '0'],
    ['0.1', '0.2', String(0.1 + 0.2)],
  ])('add %s %s = %s', (a, b, expected) => {
    expect(run('add', a, b)).toMatchObject({ code: 0, out: expected });
  });
});

describe('subtraction', () => {
  test.each([
    ['10', '4', '6'],
    ['4', '10', '-6'],
    ['-5', '-5', '0'],
    ['1.5', '0.5', '1'],
  ])('subtract %s %s = %s', (a, b, expected) => {
    expect(run('subtract', a, b)).toMatchObject({ code: 0, out: expected });
  });
});

describe('multiplication', () => {
  test.each([
    ['45', '2', '90'],
    ['7', '0', '0'],
    ['-3', '4', '-12'],
    ['-3', '-4', '12'],
    ['2.5', '2', '5'],
  ])('multiply %s %s = %s', (a, b, expected) => {
    expect(run('multiply', a, b)).toMatchObject({ code: 0, out: expected });
  });
});

describe('division', () => {
  test.each([
    ['20', '5', '4'],
    ['7', '2', '3.5'],
    ['-10', '2', '-5'],
    ['0', '5', '0'],
    ['1', '4', '0.25'],
  ])('divide %s %s = %s', (a, b, expected) => {
    expect(run('divide', a, b)).toMatchObject({ code: 0, out: expected });
  });

  test('division by zero shows a clear error', () => {
    const r = run('divide', '6', '0');
    expect(r.code).toBe(1);
    expect(r.err).toMatch(/Divisão por zero/);
    expect(r.out).toBe('');
  });

  test('division by negative zero is also rejected', () => {
    expect(run('divide', '6', '-0').code).toBe(1);
  });
});

describe('invalid input', () => {
  test('unknown operation', () => {
    const r = run('power', '2', '3');
    expect(r.code).toBe(1);
    expect(r.err).toMatch(/Operação desconhecida/);
  });

  test('inherited property names are not operations', () => {
    expect(run('toString', '2', '3').code).toBe(1);
  });

  test.each([
    [[]],
    [['add']],
    [['add', '1']],
    [['add', '1', '2', '3']],
  ])('wrong argument count %j', (args) => {
    const r = run(...args);
    expect(r.code).toBe(1);
    expect(r.err).toMatch(/argumentos inválido/);
  });

  test.each([
    ['abc', '1'],
    ['1', 'xyz'],
    ['', '1'],
    ['  ', '1'],
  ])('non-numeric operands %j %j', (a, b) => {
    const r = run('add', a, b);
    expect(r.code).toBe(1);
    expect(r.err).toMatch(/números válidos/);
  });
});
