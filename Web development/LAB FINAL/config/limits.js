// Personal numbers, worked out from the roll number FA24-BCS-152.
const N = 52; // last two digits of the roll number

module.exports = {
  N,
  P: (N % 5) + 8, // 10 products are seeded
  S: (N % 4) + 4, // 4 products on one page
  L: (N % 6) + 2, // stock below 6 (but above 0) is "Low stock"
};
