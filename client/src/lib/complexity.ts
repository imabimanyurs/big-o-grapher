import type { ComplexityFunction, DataPoint } from "@shared/schema";

function factorial(n: number): number {
  if (n <= 1) return 1;
  if (n > 20) return Infinity;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

function log10Factorial(n: number): number {
  if (n <= 1) return 0;
  if (n <= 20) {
    return Math.log10(factorial(n));
  }
  const lnFactorial = n * Math.log(n) - n + 0.5 * Math.log(2 * Math.PI * n);
  return lnFactorial / Math.LN10;
}

export const complexityFunctions: ComplexityFunction[] = [
  {
    id: "constant",
    label: "Constant",
    notation: "O(1)",
    description: "Always takes the same time, regardless of input size",
    color: "hsl(var(--complexity-constant))",
    calculate: () => 1,
  },
  {
    id: "logarithmic",
    label: "Logarithmic",
    notation: "O(log n)",
    description: "Grows very slowly as input increases",
    color: "hsl(var(--complexity-logarithmic))",
    calculate: (n) => Math.log2(n),
  },
  {
    id: "sqrt",
    label: "Square Root",
    notation: "O(√n)",
    description: "Grows slower than linear time",
    color: "hsl(var(--complexity-sqrt))",
    calculate: (n) => Math.sqrt(n),
  },
  {
    id: "linear",
    label: "Linear",
    notation: "O(n)",
    description: "Time grows proportionally with input size",
    color: "hsl(var(--complexity-linear))",
    calculate: (n) => n,
  },
  {
    id: "linearithmic",
    label: "Linearithmic",
    notation: "O(n log n)",
    description: "Common in efficient sorting algorithms",
    color: "hsl(var(--complexity-linearithmic))",
    calculate: (n) => n * Math.log2(n),
  },
  {
    id: "quadratic",
    label: "Quadratic",
    notation: "O(n²)",
    description: "Time grows with the square of input size",
    color: "hsl(var(--complexity-quadratic))",
    calculate: (n) => n * n,
  },
  {
    id: "cubic",
    label: "Cubic",
    notation: "O(n³)",
    description: "Time grows with the cube of input size",
    color: "hsl(var(--complexity-cubic))",
    calculate: (n) => n * n * n,
  },
  {
    id: "exponential",
    label: "Exponential",
    notation: "O(2ⁿ)",
    description: "Doubles with each additional input",
    color: "hsl(var(--complexity-exponential))",
    calculate: (n) => Math.pow(2, n),
  },
  {
    id: "factorial",
    label: "Factorial",
    notation: "O(n!)",
    description: "Extremely rapid growth, practically unusable for large n",
    color: "hsl(var(--complexity-factorial))",
    calculate: (n) => factorial(n),
  },
];

export function generateDataPoints(maxN: number, useLogScale: boolean = false): DataPoint[] {
  const data: DataPoint[] = [];
  
  for (let n = 1; n <= maxN; n++) {
    const point: DataPoint = { n };
    
    complexityFunctions.forEach((func) => {
      const value = func.calculate(n);
      
      if (useLogScale) {
        if (func.id === "factorial") {
          point[func.id] = log10Factorial(n);
        } else if (func.id === "exponential") {
          point[func.id] = n * Math.log10(2);
        } else if (value === Infinity || value > 1e100) {
          point[func.id] = 100;
        } else if (value < 1) {
          point[func.id] = 0;
        } else {
          point[func.id] = Math.log10(value);
        }
      } else {
        point[func.id] = value;
      }
    });
    
    data.push(point);
  }
  
  return data;
}

export function formatComplexityValue(value: number | null): string {
  if (value === null || !isFinite(value)) return "∞";
  
  if (value >= 1e15) return "∞";
  if (value >= 1e12) return `${(value / 1e12).toFixed(1)}T`;
  if (value >= 1e9) return `${(value / 1e9).toFixed(1)}B`;
  if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
  if (value >= 100) return value.toFixed(0);
  if (value >= 10) return value.toFixed(1);
  if (value >= 1) return value.toFixed(2);
  return value.toFixed(3);
}
