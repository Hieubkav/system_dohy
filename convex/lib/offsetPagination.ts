/**
 * SSOT cho phân trang offset của các trang public.
 *
 * Nguyên tắc: Convex không có native offset, nên mọi hàm
 * `listPublishedWithOffset` phải fetch TOÀN BỘ subset (theo category/
 * search/filter) trước khi sort tay trong JS, rồi mới slice theo offset.
 * Fetch thiếu rồi sort sau (kiểu `take(offset + limit + 10)`) sẽ khiến
 * trang 2, 3... trả về lại đúng item của trang 1.
 */
export const OFFSET_FULL_FETCH_CAP = 1000;

export function normalizeOffsetArgs(args: {
  limit?: number;
  offset?: number;
  maxLimit?: number;
}): { limit: number; offset: number } {
  const limit = Math.min(args.limit ?? 12, args.maxLimit ?? 50);
  const offset = Math.max(args.offset ?? 0, 0);
  return { limit, offset };
}

export function fullListFetchLimit(cap: number = OFFSET_FULL_FETCH_CAP): number {
  return cap;
}

/** Cắt đúng trang sau khi danh sách đã ở thứ tự hiển thị cuối cùng. */
export function slicePage<T>(items: T[], offset: number, limit: number): T[] {
  return items.slice(offset, offset + limit);
}
