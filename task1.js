function power(num, deg) {
  if (deg === 0) {
    return 1;
  }
  if (typeof num !== "number" || typeof deg !== "number") {
    throw TypeError("Повинно передаватись число");
  }
  if (!Number.isInteger(num) || !Number.isInteger(deg) || deg < 0 || num < 0) {
    throw RangeError("Числа повинні бути цілими та додатнім");
  }

  return num * power(num, deg - 1);
}

try {
  let result = power(8, 5);
  console.log("result :>> ", result);
} catch (err) {
  console.log(err);
}
