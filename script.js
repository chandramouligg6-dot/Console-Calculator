/**
 * Console Challenge - Calculator Operations
 * All functions are attached to the global window object,
 * so you can call them directly from the browser console.
 */

// ---------- Basic operations ----------
function add(a, b) {
  const result = a + b;
  logOperation(`${a} + ${b}`, result);
  return result;
}

function subtract(a, b) {
  const result = a - b;
  logOperation(`${a} - ${b}`, result);
  return result;
}

function multiply(a, b) {
  const result = a * b;
  logOperation(`${a} × ${b}`, result);
  return result;
}

function divide(a, b) {
  if (b === 0) {
    console.error("❌ Division by zero is not allowed.");
    return "Error: Div by 0";
  }
  const result = a / b;
  logOperation(`${a} ÷ ${b}`, result);
  return result;
}

function power(base, exponent) {
  const result = Math.pow(base, exponent);
  logOperation(`${base}^${exponent}`, result);
  return result;
}

function modulo(a, b) {
  if (b === 0) {
    console.error("❌ Modulo by zero is not allowed.");
    return "Error";
  }
  const result = a % b;
  logOperation(`${a} % ${b}`, result);
  return result;
}

// ---------- Generic calculator with operator string ----------
function calculate(a, operator, b) {
  switch (operator) {
    case '+': return add(a, b);
    case '-': return subtract(a, b);
    case '*': return multiply(a, b);
    case '/': return divide(a, b);
    case '^': return power(a, b);
    case '%': return modulo(a, b);
    default:
      console.error(`❌ Invalid operator '${operator}'. Use +, -, *, /, ^, %`);
      return NaN;
  }
}

// ---------- Advanced calculator with expression parsing ----------
function advancedCalc(a, b, operator) {
  // same as calculate but more explicit name
  return calculate(a, operator, b);
}

// ---------- History feature (bonus) ----------
let operationHistory = [];

function logOperation(expression, result) {
  const entry = {
    timestamp: new Date().toLocaleTimeString(),
    expression: expression,
    result: result
  };
  operationHistory.unshift(entry); // newest first
  // keep only last 10 operations
  if (operationHistory.length > 10) operationHistory.pop();
  console.log(`✅ ${expression} = ${result}`);
}

function showHistory() {
  if (operationHistory.length === 0) {
    console.log("📭 No operations performed yet.");
    return;
  }
  console.table(operationHistory);
  console.log(`📋 Showing last ${operationHistory.length} calculation(s). Use clearHistory() to reset.`);
}

function clearHistory() {
  operationHistory = [];
  console.log("🗑️ Operation history cleared.");
}

// ---------- Additional utility: evaluate string expression (optional) ----------
function evalExpression(expr) {
  // Simple safety: only allow numbers and basic operators
  // This is a safe evaluation using Function constructor (limited risk).
  // Better than eval() because we restrict context.
  try {
    const sanitized = expr.replace(/[^0-9+\-*/().%^]/g, '');
    if (sanitized.includes('^')) {
      // handle power manually
      const parts = expr.split('^');
      if (parts.length === 2) {
        return power(parseFloat(parts[0]), parseFloat(parts[1]));
      }
    }
    // For + - * / % we can use Function (no access to global)
    const fn = new Function('return (' + sanitized + ')');
    const result = fn();
    logOperation(expr, result);
    return result;
  } catch (e) {
    console.error("❌ Invalid expression. Use numbers and + - * / % only.");
    return NaN;
  }
}

// expose all functions globally (already in global scope with 'var' or function declarations)
// but for safety, attach to window explicitly
window.add = add;
window.subtract = subtract;
window.multiply = multiply;
window.divide = divide;
window.power = power;
window.modulo = modulo;
window.calculate = calculate;
window.advancedCalc = advancedCalc;
window.showHistory = showHistory;
window.clearHistory = clearHistory;
window.evalExpression = evalExpression;

// Welcome message in console
console.log("%c🔥 Console Challenge Ready! 🔥", "color: #ffb347; font-size: 16px; font-weight: bold;");
console.log("Available functions: add(), subtract(), multiply(), divide(), power(), modulo(), calculate(), advancedCalc(), showHistory(), clearHistory(), evalExpression()");
console.log("Examples:\n  add(10,5) → 15\n  calculate(25, '/', 5) → 5\n  showHistory()\n  evalExpression('(8+2)*3')");