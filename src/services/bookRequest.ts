import { desc, eq, ilike, sql } from "drizzle-orm";
import { db } from "../db";
import { bookRequests } from "../db/schema/bookRequest";
import { GetAllInput, PaginatedResult, UpdateBookRequestResponse } from "../types/interface";
import { getErrorCode } from "../utils/getErrorCode";
import { ErrorName } from "../constants/response";
import { REQUEST_STATUS } from "../constants/constant";
import { BookRequest, RequestStatus } from "../types/type";
import { paginateWithCount } from "../helper/helper";

export const getAllBookRequests = async ({
  page,
  limit,
  search,
}: GetAllInput) :Promise<PaginatedResult<BookRequest>>=> {
  let condition;

  if (search) {
    const lowerSearch = search.toLowerCase();
    if (Object.values(REQUEST_STATUS).includes(lowerSearch as RequestStatus)) {
      condition = eq(bookRequests.status, lowerSearch as RequestStatus);
    } else {
      condition = ilike(bookRequests.title, `%${search}%`);
    }
  }

  return paginateWithCount(
    bookRequests,
    {
      id: bookRequests.id,
      title: bookRequests.title,
      status: bookRequests.status,
      createdAt: bookRequests.createdAt,
      updatedAt: bookRequests.updatedAt,
    },
    {
      page,
      limit,
      condition,
      orderBy: desc(bookRequests.createdAt),
    }
  );
};

export const updateBookRequest = async (
  id: number,
  status: RequestStatus
): Promise<UpdateBookRequestResponse> => {
  const bookRequestRecord = await db
    .select()
    .from(bookRequests)
    .where(eq(bookRequests.id, id))
    .limit(1);

  const bookRequest = bookRequestRecord[0];
  if (!bookRequest) {
    throw getErrorCode(ErrorName.BOOKREQUESTNOTFOUND);
  }

  const [updated] = await db
    .update(bookRequests)
    .set({
      status: status,
      updatedAt: new Date(),
    })
    .where(eq(bookRequests.id, id))
    .returning({
      id: bookRequests.id,
      title: bookRequests.title,
      status: bookRequests.status,
      updated_at: bookRequests.updatedAt,
    });

  return updated;
};

export const getBookRequestById = async (id: number): Promise<BookRequest> => {
  const bookRequestRecord = await db
    .select()
    .from(bookRequests)
    .where(eq(bookRequests.id, id))
    .limit(1);

  if (!bookRequestRecord.length)
    throw getErrorCode(ErrorName.BOOKREQUESTNOTFOUND);
  return bookRequestRecord[0];
};
