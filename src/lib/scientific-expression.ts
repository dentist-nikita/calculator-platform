export type AngleMode = "deg" | "rad";
export type ExpressionContext = { ans?: number };

type Token = { type: "number" | "identifier" | "operator" | "left" | "right" | "comma"; value: string };

const MAX_EXPRESSION_LENGTH = 160;
const MAX_TOKENS = 64;
const MAX_NESTING = 20;
const MAX_MAGNITUDE = 1e100;

function tokenize(source: string): Token[] {
  if (source.length === 0) throw new Error("Enter an expression.");
  if (source.length > MAX_EXPRESSION_LENGTH) throw new Error(`Use no more than ${MAX_EXPRESSION_LENGTH} characters.`);

  const tokens: Token[] = [];
  const numberPattern = /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/y;
  let index = 0;

  while (index < source.length) {
    if (/\s/.test(source[index])) {
      index++;
      continue;
    }

    numberPattern.lastIndex = index;
    const numberMatch = numberPattern.exec(source);
    if (numberMatch) {
      tokens.push({ type: "number", value: numberMatch[0] });
      index = numberPattern.lastIndex;
    } else if (/[a-zA-Z]/.test(source[index])) {
      const start = index++;
      while (index < source.length && /[a-zA-Z]/.test(source[index])) index++;
      tokens.push({ type: "identifier", value: source.slice(start, index).toLowerCase() });
    } else if ("+-*/%^".includes(source[index])) {
      tokens.push({ type: "operator", value: source[index++] });
    } else if (source[index] === "(") {
      tokens.push({ type: "left", value: source[index++] });
    } else if (source[index] === ")") {
      tokens.push({ type: "right", value: source[index++] });
    } else if (source[index] === ",") {
      tokens.push({ type: "comma", value: source[index++] });
    } else {
      throw new Error(`Unsupported character: ${source[index]}`);
    }

    if (tokens.length > MAX_TOKENS) throw new Error(`Use no more than ${MAX_TOKENS} tokens.`);
  }

  return tokens;
}

function checked(value: number): number {
  if (!Number.isFinite(value) || Math.abs(value) > MAX_MAGNITUDE) throw new Error("Result is outside the supported numeric range.");
  return value;
}

function factorial(value: number): number {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error("Factorial requires a non-negative integer.");
  }
  if (value > 170) {
    throw new Error("Factorial is supported for integers up to 170.");
  }
  let result = 1;
  for (let i = 2; i <= value; i++) result *= i;
  return result;
}

type MathFunction = { min: number; max: number; run: (args: number[]) => number };

function makeFunctions(mode: AngleMode): Record<string, MathFunction> {
  const toRadians = (value: number) => mode === "deg" ? value * Math.PI / 180 : value;
  const fromRadians = (value: number) => mode === "deg" ? value * 180 / Math.PI : value;
  return {
    sin: { min: 1, max: 1, run: ([x]) => Math.sin(toRadians(x)) },
    cos: { min: 1, max: 1, run: ([x]) => Math.cos(toRadians(x)) },
    tan: { min: 1, max: 1, run: ([x]) => Math.tan(toRadians(x)) },
    asin: { min: 1, max: 1, run: ([x]) => fromRadians(Math.asin(x)) },
    acos: { min: 1, max: 1, run: ([x]) => fromRadians(Math.acos(x)) },
    atan: { min: 1, max: 1, run: ([x]) => fromRadians(Math.atan(x)) },
    sqrt: { min: 1, max: 1, run: ([x]) => Math.sqrt(x) },
    cbrt: { min: 1, max: 1, run: ([x]) => Math.cbrt(x) },
    fact: { min: 1, max: 1, run: ([x]) => factorial(x) },
    abs: { min: 1, max: 1, run: ([x]) => Math.abs(x) },
    ln: { min: 1, max: 1, run: ([x]) => Math.log(x) },
    log: { min: 1, max: 1, run: ([x]) => Math.log10(x) },
    exp: { min: 1, max: 1, run: ([x]) => Math.exp(x) },
    floor: { min: 1, max: 1, run: ([x]) => Math.floor(x) },
    ceil: { min: 1, max: 1, run: ([x]) => Math.ceil(x) },
    round: { min: 1, max: 1, run: ([x]) => Math.round(x) },
    min: { min: 2, max: 8, run: (xs) => Math.min(...xs) },
    max: { min: 2, max: 8, run: (xs) => Math.max(...xs) },
    pow: { min: 2, max: 2, run: ([x, y]) => x ** y },
  };
}

class ExpressionParser {
  private position = 0;
  private nesting = 0;
  private readonly functions: Record<string, MathFunction>;

  private readonly ans: number;

  constructor(private readonly tokens: Token[], mode: AngleMode, context?: ExpressionContext) {
    this.functions = makeFunctions(mode);
    this.ans = context?.ans ?? 0;
  }

  parse(): number {
    const value = this.parseAdditive();
    if (this.position < this.tokens.length) throw new Error("Check the expression syntax.");
    return checked(value);
  }

  private current(): Token | undefined {
    return this.tokens[this.position];
  }

  private accept(type: Token["type"], value?: string): boolean {
    const token = this.current();
    if (!token || token.type !== type || (value !== undefined && token.value !== value)) return false;
    this.position++;
    return true;
  }

  private require(type: Token["type"], value?: string): void {
    if (!this.accept(type, value)) throw new Error("Check the expression syntax.");
  }

  private parseAdditive(): number {
    let result = this.parseMultiplicative();
    while (this.current()?.type === "operator" && ["+", "-"].includes(this.current()!.value)) {
      const operator = this.tokens[this.position++].value;
      const right = this.parseMultiplicative();
      result = checked(operator === "+" ? result + right : result - right);
    }
    return result;
  }

  private parseMultiplicative(): number {
    let result = this.parseUnary();
    while (this.current()?.type === "operator" && ["*", "/", "%"].includes(this.current()!.value)) {
      const operator = this.tokens[this.position++].value;
      const right = this.parseUnary();
      if ((operator === "/" || operator === "%") && right === 0) throw new Error("Division by zero is undefined.");
      result = checked(operator === "*" ? result * right : operator === "/" ? result / right : result % right);
    }
    return result;
  }

  private parseUnary(): number {
    if (this.accept("operator", "+")) return this.parseUnary();
    if (this.accept("operator", "-")) return checked(-this.parseUnary());
    return this.parsePower();
  }

  private parsePower(): number {
    const base = this.parsePrimary();
    if (this.accept("operator", "^")) return checked(base ** this.parseUnary());
    return base;
  }

  private parsePrimary(): number {
    const number = this.current();
    if (number?.type === "number") {
      this.position++;
      return checked(Number(number.value));
    }

    if (this.accept("left")) {
      this.enterNesting();
      const value = this.parseAdditive();
      this.require("right");
      this.nesting--;
      return value;
    }

    if (number?.type === "identifier") {
      this.position++;
      if (number.value === "pi") return Math.PI;
      if (number.value === "e") return Math.E;
      if (number.value === "ans") return checked(this.ans);
      const fn = this.functions[number.value];
      if (!fn) throw new Error(`Unknown function or constant: ${number.value}`);
      this.require("left");
      this.enterNesting();
      const args = [this.parseAdditive()];
      while (this.accept("comma")) args.push(this.parseAdditive());
      this.require("right");
      this.nesting--;
      if (args.length < fn.min || args.length > fn.max) throw new Error(`${number.value} expects ${fn.min === fn.max ? fn.min : `${fn.min}–${fn.max}`} argument(s).`);
      return checked(fn.run(args));
    }

    throw new Error("Enter a number, constant, or supported function.");
  }

  private enterNesting(): void {
    this.nesting++;
    if (this.nesting > MAX_NESTING) throw new Error(`Use no more than ${MAX_NESTING} nested groups.`);
  }
}

export function evaluateScientificExpression(expression: string, mode: AngleMode, context?: ExpressionContext): number {
  return new ExpressionParser(tokenize(expression), mode, context).parse();
}
