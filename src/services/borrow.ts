import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "../db";
import { borrows } from "../db/schema/borrow";
import { GetAllInput, PaginatedResult } from "../types/interface";
import { getErrorCode } from "../utils/getErrorCode";
import { ErrorName } from "../constants/response";
import { finePerDay, msPerDay, ReturnDays } from "../constants/constant";
import { fines } from "../db/schema/fine";
import { books } from "../db/schema/book";
import { bookRequests } from "../db/schema/bookRequest";
import { Borrow, BorrowBookResponse } from "../types/type";
import { paginateWithCount } from "../helper/helper";

export const borrowBook = async (
  userId: number,
  bookId: number
): Promise<BorrowBookResponse> => {
  return await db.transaction(async (tx) => {
    const bookRow = await tx
      .select()
      .from(books)
      .where(eq(books.id, bookId))
      .limit(1);

    if (!bookRow.length || !bookRow[0].isActive) {
      throw getErrorCode(ErrorName.BOOKNOTFOUND);
    }
    const existingBook = bookRow[0];

    if ((existingBook.stock ?? 0) > 0) {
      const borrowDate = new Date();
      const dueDate = new Date(borrowDate);
      dueDate.setDate(dueDate.getDate() + ReturnDays);

      const [borrowedBook] = await tx
        .insert(borrows)
        .values({
          userId: userId,
          bookId: bookId,
          dueDate: dueDate.toISOString(),
        })
        .returning();

      await tx
        .update(books)
        .set({ stock: (existingBook.stock ?? 0) - 1 })
        .where(eq(books.id, bookId));

      return { type: "borrowed", borrowedBook };
    } else {
      await tx.insert(bookRequests).values({
        userId,
        bookId,
        title: existingBook.title,
      });

      return { type: "requested" };
    }
  });
};

export const returnBorrowBook = async (
  userId: number,
  bookId: number
): Promise<Borrow> => {
  return await db.transaction(async (tx) => {
    const borrowRecord = await tx
      .select()
      .from(borrows)
      .where(
        and(
          eq(borrows.bookId, bookId),
          eq(borrows.userId, userId),
          eq(borrows.status, "borrowed")
        )
      )
      .limit(1);

    if (!borrowRecord.length) {
      throw getErrorCode(ErrorName.BORROWRECORDNOTFOUND);
    }
    const record = borrowRecord[0];

    const returnDate = new Date();
    let newStatus: "returned" | "late" = "returned";

    const dueDate = new Date(record.dueDate);
    if (returnDate > dueDate) {
      newStatus = "late";

      const daysLate = Math.ceil(
        (returnDate.getTime() - dueDate.getTime()) / msPerDay
      );
      const fineAmount = daysLate * finePerDay;

      await tx.insert(fines).values({
        borrowId: record.id,
        amount: fineAmount.toString(),
        status: "unpaid",
        createdAt: new Date(),
      });
    }

    await tx
      .update(borrows)
      .set({
        returnDate: returnDate.toISOString(),
        status: newStatus,
      })
      .where(eq(borrows.id, record.id));

    const bookRow = await tx
      .select()
      .from(books)
      .where(eq(books.id, bookId))
      .limit(1);

    if (!bookRow.length) throw getErrorCode(ErrorName.BOOKNOTFOUND);
    const book = bookRow[0];
    await tx
      .update(books)
      .set({ stock: (book.stock ?? 0) + 1 })
      .where(eq(books.id, bookId));

    return record;
  });
};

export const getAllBorrows = async ({
  page,
  limit,
  search,
}: GetAllInput): Promise<PaginatedResult<Borrow>> => {
  let condition;

  if (search) {
    condition = ilike(borrows.status, `%${search}%`);
  }

  return paginateWithCount(
    borrows,
    {
      id: borrows.id,
      userId: borrows.userId,
      bookId: borrows.bookId,
      status: borrows.status,
      createdAt: borrows.createdAt,
      updatedAt: borrows.updatedAt,
    },
    {
      page,
      limit,
      condition,
      orderBy: desc(borrows.createdAt),
    }
  );
};

export const getBorrowById = async (borrowId: number): Promise<Borrow> => {
  const borrowRecord = await db
    .select()
    .from(borrows)
    .where(eq(borrows.id, borrowId))
    .limit(1);
  const borrow = borrowRecord[0];
  if (!borrow) throw getErrorCode(ErrorName.BORROWRECORDNOTFOUND);
  return borrow;
};
