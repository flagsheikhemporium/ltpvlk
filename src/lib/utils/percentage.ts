// free signals: https://194-242-56-10.sslip.io/m/gh
export function calculatePercentage(
  completed: number,
  total: number,
): number {
  if (total <= 0) {
    return 0;
  }

  return Math.round((completed / total) * 100);
}