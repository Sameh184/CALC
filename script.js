const disp = document.getElementById('disp');
const expr = document.getElementById('expr');
const btns = document.querySelector('.buttons');

let first = null;
let op = null;
let cur = '0';
let justEvaluated = false;

function setDisplay(text) { disp.value = text; }
function setExpr(text) { expr.textContent = text; }

function resetAll() {
  first = null;
  op = null;
  cur = '0';
  justEvaluated = false;
  setDisplay('0');
  setExpr('');
}

function inputDigit(d) {
  if (justEvaluated) {
    cur = d; justEvaluated = false; setExpr(''); setDisplay(cur); return;
  }
  if (cur === '0') cur = d;
  else cur += d;
  setDisplay(cur);
  updateExpressionTyping();
}

function inputDot() {
  if (justEvaluated) { cur = '0.'; justEvaluated = false; setExpr(''); setDisplay(cur); return; }
  if (!cur.includes('.')) cur += '.';
  setDisplay(cur);
  updateExpressionTyping();
}

function updateExpressionTyping() {
  if (op && first !== null) setExpr(format(first) + ' ' + symbol(op) + ' ' + cur);
  else setExpr(cur === '0' ? '' : cur);
}

function setOperator(nextOp) {
  if (op && !justEvaluated) {
    if (cur === '' || cur === '0') { op = nextOp; setExpr(format(first) + ' ' + symbol(op)); return; }
    equals(false);
  }
  if (!op) {
    first = Number(cur);
  }
  op = nextOp;
  cur = '0';
  justEvaluated = false;
  setExpr(format(first) + ' ' + symbol(op));
  setDisplay('0');
}

function compute(a, b, operator) {
  if (operator === '+') return a + b;
  if (operator === '-') return a - b;
  if (operator === '*') return a * b;
  if (operator === '/') return b === 0 ? NaN : a / b;
  return b;
}

function equals(showEqualsSign = true) {
  if (op === null || first === null) return;
  const b = Number(cur);
  const result = compute(first, b, op);
  if (showEqualsSign) setExpr(format(first) + ' ' + symbol(op) + ' ' + format(b) + ' =');
  setDisplay(format(result));
  first = result;
  cur = String(result);
  op = null;
  justEvaluated = true;
}

function toggleSign() {
  cur = String(-Number(cur));
  setDisplay(cur);
  updateExpressionTyping();
}

function percent() {
  cur = String(Number(cur) / 100);
  setDisplay(cur);
  updateExpressionTyping();
}

function format(n) {
  if (Number.isNaN(n)) return 'Error';
  let s = String(n);
  if (!s.includes('.')) return s;
  s = Number(s).toFixed(10).replace(/\\.0+$|(?<=\\.[0-9]*?)0+$/g, '');
  return s;
}

function symbol(o) {
  return o === '/' ? '÷' : o === '*' ? '×' : o;
}

btns.addEventListener('click', (e) => {
  const b = e.target;
  if (!(b instanceof HTMLButtonElement)) return;

  if (b.dataset.num !== undefined) return inputDigit(b.dataset.num);
  if (b.dataset.dot !== undefined) return inputDot();
  if (b.dataset.op !== undefined) return setOperator(b.dataset.op);

  const act = b.dataset.action;
  if (act === 'ac') return resetAll();
  if (act === 'equals') return equals();
  if (act === 'sign') return toggleSign();
  if (act === 'percent') return percent();
});

document.addEventListener('keydown', (e) => {
  const k = e.key;
  if (/^[0-9]$/.test(k)) return inputDigit(k);
  if (k === '.') return inputDot();
  if (['+', '-', '*', '/'].includes(k)) return setOperator(k);
  if (k === 'Enter' || k === '=') return equals();
  if (k.toLowerCase() === 'c') return resetAll();
});
