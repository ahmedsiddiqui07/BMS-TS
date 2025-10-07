import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "../db";
import { books } from "../db/schema/book";
import {
  CreateBookInput,
  DeleteBookResponse,
  GetAllInput,
  PaginatedResult,
  UpdateBookInput,
} from "../types/interface";
import { getErrorCode } from "../utils/getErrorCode";
import { ErrorName } from "../constants/response";
import { ROLES } from "../constants/constant";
import { Book } from "../types/type";
import { paginateWithCount } from "../helper/helper";

export const createBook = async ({
  title,
  author,
  stock,
}: CreateBookInput): Promise<Book> => {
  const result = await db
    .select()
    .from(books)
    .where(and(eq(books.title, title), eq(books.author, author)))
    .limit(1);

  const existingBook = result[0];
  if (existingBook) {
    throw getErrorCode(ErrorName.BOOKALREADYEXISTS);
  }

  const [book] = await db
    .insert(books)
    .values({
      title,
      author,
      stock,
      isAvailable: true,
    })
    .returning();

  return book;
};

export const updateBook = async ({
  id,
  body,
  role,
}: UpdateBookInput): Promise<Book> => {
  const { title, author, stock, is_available, is_active } = body;
  const result = await db.select().from(books).where(eq(books.id, id)).limit(1);
  const book = result[0];
  if (!book) throw getErrorCode(ErrorName.BOOKNOTFOUND);

  if (role === ROLES.LIBRARIAN) {
    if (
      title !== undefined ||
      author !== undefined ||
      is_active !== undefined
    ) {
      throw getErrorCode(ErrorName.FORBIDDEN);
    }

    await db
      .update(books)
      .set({
        stock: stock ?? book.stock,
        isAvailable: is_available ?? book.isAvailable,
      })
      .where(eq(books.id, id));
  } else if ([ROLES.ADMIN, ROLES.SUPER_ADMIN].includes(role)) {
    await db
      .update(books)
      .set({
        title: title ?? book.title,
        author: author ?? book.author,
        stock: stock ?? book.stock,
        isAvailable: is_available ?? book.isAvailable,
        isActive: is_active ?? book.isActive,
      })
      .where(eq(books.id, id));
  } else {
    throw getErrorCode(ErrorName.FORBIDDEN);
  }

  return book;
};

export const deleteBook = async (id: number): Promise<DeleteBookResponse> => {
  const result = await db.select().from(books).where(eq(books.id, id)).limit(1);
  const book = result[0];
  if (!book) throw getErrorCode(ErrorName.BOOKNOTFOUND);

  if (!book.isActive) throw getErrorCode(ErrorName.BOOKALREADYDELETED);
  await db
    .update(books)
    .set({ isActive: false, deletedAt: new Date(), isAvailable: false });

  return { id: book.id, title: book.title };
};

export const getAllBooks = async ({ page, limit, search }: GetAllInput) : Promise<PaginatedResult<Book>>  => {
  const condition = search
    ? or(ilike(books.title, `%${search}%`), ilike(books.author, `%${search}%`))
    : undefined;

  return paginateWithCount(
    books,
    {
    id: books.id,
    title: books.title,
    author: books.author,
    createdAt: books.createdAt,
  },
    { page, limit, condition, orderBy: desc(books.createdAt) }
  );
};

export const getBookById = async (id: number): Promise<Book> => {
  const result = await db.select().from(books).where(eq(books.id, id)).limit(1);
  const book = result[0];
  if (!book) throw getErrorCode(ErrorName.BOOKNOTFOUND);
  return book;
};
