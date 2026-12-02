
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  dailyFine: number = 10,
): number {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const overdueDays = Math.max(
    0,
    Math.ceil(
      (returnDate.getTime() - dueDate.getTime()) /
        millisecondsPerDay,
    ),
  );

  return overdueDays * dailyFine;
}
