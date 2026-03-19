import { parse } from "acorn";

/**
 * Extracts a boolean expression AST from a function, then renders it
 * as an ASCII tree.
 *
 * Handles two forms:
 *   1. Single return statement: extracts the return expression directly.
 *   2. If-chain ending in `return false`: converts the chain into a
 *      disjunction (OR of each branch's test, where branches that gate
 *      on a condition before returning true become AND nodes).
 */

// ---------------------------------------------------------------------------
// Parsing: function source -> expression AST
// ---------------------------------------------------------------------------

function parseFunctionBody(fn) {
  const src = fn.toString();
  // Wrap in parens so acorn treats it as an expression (handles both
  // function declarations and function expressions).
  const wrapped = `(${src})`;
  try {
    const ast = parse(wrapped, { ecmaVersion: 2022, sourceType: "module" });
    const expr = ast.body[0].expression;

    if (expr.type === "FunctionExpression" || expr.type === "ArrowFunctionExpression") {
      return expr.body;
    }
  } catch {
    // Vitest may transform function source (e.g. adding __vite_ssr_*).
    // If parsing fails, return null gracefully.
  }
  return null;
}

function extractExpression(fn) {
  const body = parseFunctionBody(fn);
  if (!body || body.type !== "BlockStatement") return null;

  const stmts = body.body;

  // Case 1: single return statement
  if (stmts.length === 1 && stmts[0].type === "ReturnStatement") {
    return stmts[0].argument;
  }

  // Case 2: const declarations followed by a return statement.
  //   const x = A && !B;
  //   return C || x;
  // Inline the bindings into the return expression.
  const lastStmt = stmts[stmts.length - 1];
  if (lastStmt.type === "ReturnStatement") {
    const bindings = {};
    let allConsts = true;
    for (let i = 0; i < stmts.length - 1; i++) {
      const stmt = stmts[i];
      if (stmt.type === "VariableDeclaration" && stmt.kind === "const") {
        for (const decl of stmt.declarations) {
          if (decl.id.type === "Identifier" && decl.init) {
            bindings[decl.id.name] = decl.init;
          }
        }
      } else {
        allConsts = false;
        break;
      }
    }
    if (allConsts && Object.keys(bindings).length > 0) {
      return inlineBindings(lastStmt.argument, bindings);
    }
    // Single return with no consts: already handled above
    if (stmts.length === 1) return lastStmt.argument;
  }

  // Filter out empty statements (vitest's transform can insert stray
  // semicolons after block-bodied if statements, producing EmptyStatement
  // nodes that would otherwise break the if-chain pattern).
  const filtered = stmts.filter(s => s.type !== "EmptyStatement");

  // Case 3: if-chain ending in `return false`
  //   if (A) return true;
  //   if (B && !C) return true;
  //   return false;
  // becomes: A || (B && !C)
  const last = filtered[filtered.length - 1];
  if (!last || last.type !== "ReturnStatement") return null;
  if (!isLiteral(last.argument, false)) return null;

  const branches = [];
  for (let i = 0; i < filtered.length - 1; i++) {
    const stmt = filtered[i];
    if (stmt.type !== "IfStatement") return null;
    if (!stmt.consequent) return null;

    // The consequent should be `return true` (possibly in a block)
    const ret = unwrapReturn(stmt.consequent);
    if (!ret || !isLiteral(ret.argument, true)) return null;

    branches.push(stmt.test);
  }

  if (branches.length === 0) return null;
  if (branches.length === 1) return branches[0];

  // Build a left-associative OR chain
  return branches.reduce((left, right) => ({
    type: "LogicalExpression",
    operator: "||",
    left,
    right,
  }));
}

function inlineBindings(node, bindings) {
  if (!node) return node;

  if (node.type === "Identifier" && bindings[node.name]) {
    return inlineBindings(bindings[node.name], bindings);
  }

  if (node.type === "UnaryExpression") {
    return { ...node, argument: inlineBindings(node.argument, bindings) };
  }

  if (node.type === "LogicalExpression" || node.type === "BinaryExpression") {
    return {
      ...node,
      left: inlineBindings(node.left, bindings),
      right: inlineBindings(node.right, bindings),
    };
  }

  return node;
}

function unwrapReturn(node) {
  if (node.type === "ReturnStatement") return node;
  if (node.type === "BlockStatement" && node.body.length === 1) {
    return unwrapReturn(node.body[0]);
  }
  return null;
}

function isLiteral(node, value) {
  if (!node) return false;
  if (node.type === "Literal") return node.value === value;
  return false;
}

// ---------------------------------------------------------------------------
// Rendering: expression AST -> ASCII tree
// ---------------------------------------------------------------------------

const OPERATOR_LABELS = {
  "&&": "AND",
  "||": "OR",
  "!==": "XOR",
  "===": "===",
};

function renderNode(node) {
  if (!node) return ["(unknown)"];

  switch (node.type) {
    case "Identifier":
      return [node.name];

    case "UnaryExpression":
      if (node.operator === "!") {
        const child = renderNode(node.argument);
        return prefixTree("NOT", [child]);
      }
      return [node.operator + " ..."];

    case "LogicalExpression": {
      const label = OPERATOR_LABELS[node.operator] || node.operator;
      const left = renderNode(node.left);
      const right = renderNode(node.right);
      return prefixTree(label, [left, right]);
    }

    case "BinaryExpression": {
      const label = OPERATOR_LABELS[node.operator] || node.operator;
      const left = renderNode(node.left);
      const right = renderNode(node.right);
      return prefixTree(label, [left, right]);
    }

    case "MemberExpression":
      if (node.property.type === "Identifier") {
        return [node.property.name];
      }
      return ["member"];

    case "CallExpression":
      return ["(call)"];

    case "ParenthesizedExpression":
      return renderNode(node.expression);

    default:
      return [`(${node.type})`];
  }
}

function prefixTree(label, childBlocks) {
  const lines = [label];
  for (let i = 0; i < childBlocks.length; i++) {
    const child = childBlocks[i];
    const isLast = i === childBlocks.length - 1;
    const connector = isLast ? "└─ " : "├─ ";
    const indent = isLast ? "   " : "│  ";

    for (let j = 0; j < child.length; j++) {
      if (j === 0) {
        lines.push(connector + child[j]);
      } else {
        lines.push(indent + child[j]);
      }
    }
  }
  return lines;
}

// ---------------------------------------------------------------------------
// Side-by-side rendering
// ---------------------------------------------------------------------------

function sideBySide(leftLines, rightLines, gap = 4) {
  const maxLeft = Math.max(...leftLines.map(l => l.length), 0);
  const height = Math.max(leftLines.length, rightLines.length);
  const pad = " ".repeat(gap);
  const result = [];

  for (let i = 0; i < height; i++) {
    const l = (leftLines[i] || "").padEnd(maxLeft);
    const r = rightLines[i] || "";
    result.push(l + pad + r);
  }
  return result;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export function expressionTree(fn) {
  const expr = extractExpression(fn);
  if (!expr) return null;
  return renderNode(expr);
}

export function formatTreeComparison(originalFn, refactoredFn) {
  const origTree = expressionTree(originalFn);
  const refTree = expressionTree(refactoredFn);

  if (!origTree && !refTree) return null;

  const leftHeader = ["original:", ""];
  const rightHeader = ["refactored:", ""];

  const leftLines = origTree ? [...leftHeader, ...origTree] : [...leftHeader, "(could not parse)"];
  const rightLines = refTree ? [...rightHeader, ...refTree] : [...rightHeader, "(could not parse)"];

  const combined = sideBySide(leftLines, rightLines);
  let output = "\n" + combined.map(l => "    " + l).join("\n") + "\n";

  // Compare the function source (stripped of whitespace and name) to detect
  // copy-paste. We strip the function name so `original` vs `refactored`
  // doesn't cause a false negative.
  const normalize = fn => fn.toString().replace(/\s+/g, " ").replace(/function \w+/, "function");
  if (normalize(originalFn) === normalize(refactoredFn)) {
    output += "\n    (the refactored source is identical to the original; try rewriting it)\n";
  }

  return output;
}
