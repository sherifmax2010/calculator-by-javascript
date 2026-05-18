const fs = require('fs');
const vm = require('vm');

// Read the project script
const scriptPath = __dirname + '/../script.js';
const code = fs.readFileSync(scriptPath, 'utf8');

// Execute pre-DOM part of script to access helper functions and state
const splitToken = 'const display =';
const idx = code.indexOf(splitToken);
const preDom = idx >= 0 ? code.slice(0, idx) : code;

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(preDom, sandbox);

const results = [];
function check(name, ok, details) {
  results.push({ name, ok, details });
  console.log((ok ? 'PASS' : 'FAIL') + ':', name, details ? ('-- ' + details) : '');
}

// Basic arithmetic tests
try {
  check('add(2,3) === 5', sandbox.add(2,3) === 5);
  check('subtract(5,2) === 3', sandbox.subtract(5,2) === 3);
  check('multiply(3,4) === 12', sandbox.multiply(3,4) === 12);
  check('divide(10,2) === 5', sandbox.divide(10,2) === 5);
} catch (err) {
  console.error('Error running arithmetic tests:', err);
  process.exit(1);
}

// operate tests
try {
  check("operate(2,3,'+') === 5", sandbox.operate(2,3,'+') === 5);
  check("operate(10,2,'/') === 5", sandbox.operate(10,2,'/') === 5);
  check("operate(4,5,'*') === 20", sandbox.operate(4,5,'*') === 20);
  check("operate(5,2,'-') === 3", sandbox.operate(5,2,'-') === 3);
  // divide by zero behavior
  const divZero = sandbox.operate(5,0,'/');
  check('operate divide by zero returns Infinity (needs handling)', divZero === Infinity, 'returned: ' + String(divZero));
} catch (err) {
  console.error('Error running operate tests:', err);
  process.exit(1);
}

// Chaining via operate (logic-level test)
try {
  const first = sandbox.operate(12,7,'+'); // 19
  const second = sandbox.operate(first,1,'-'); // 18
  check('Chaining operate: 12 + 7 - 1 === 18', second === 18);
} catch (err) {
  console.error('Error running chaining tests:', err);
  process.exit(1);
}

// Check clear function existence
check('clear function exists', typeof sandbox.clear === 'function');

// Check HTML for necessary buttons and display attributes
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
function hasValue(val){
  return html.indexOf('value="' + val + '"') !== -1;
}

check('HTML has digits 0-9', [0,1,2,3,4,5,6,7,8,9].every(n => hasValue(String(n))));
check('HTML has operators + - * /', ['+','-','*','/'].every(op => hasValue(op)));
check('HTML has decimal button .', hasValue('.'));
check('HTML has clear button C', hasValue('C'));
check('HTML has equals button =', hasValue('='));

// Check display readonly presence
check('Display has readonly attribute', html.indexOf('class="display"') !== -1 && html.indexOf('readonly') !== -1);

// Summary
const failed = results.filter(r => !r.ok);
console.log('\nSummary: ' + (failed.length === 0 ? 'All tests passed' : (failed.length + ' test(s) failed')));
if (failed.length > 0) process.exitCode = 1;
