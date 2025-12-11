1// 

export function multiplyTwoNumbers(a, b) {
  return a * b;
}

2//

export function getMaxNumber(a, b) {
  return a > b ? a : b;
}

3//

export function determineEntrance(num) {
  if (num >= 1 && num <= 20) {
    return 1;
  }
  if (num >= 21 && num <= 48) {
    return 2;
  }
  if (num >= 49 && num <= 90) {
    return 3;
  }

  return 0;
}

