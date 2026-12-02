
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('should return zero when returned on time', () => {
    const dueDate = new Date('2026-12-01');
    const returnDate = new Date('2026-12-01');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('should calculate overdue fines correctly', () => {
    const dueDate = new Date('2026-12-01');
    const returnDate = new Date('2026-12-04');

    expect(calculateFine(dueDate, returnDate)).toBe(30);
  });
});
