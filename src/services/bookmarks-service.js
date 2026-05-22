import { v4 as uuidv4 } from 'uuid';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import BookmarksRepository from '../repositories/bookmarks-repository.js';

export default class BookmarksService {
  constructor() {
    this.bookmarksRepository = new BookmarksRepository();
  }

  createBookmark = async ({ userId, jobId }) => {
    const id = uuidv4();
    const createdAt = new Date();

    const bookmark = await this.bookmarksRepository.createBookmark({
      id,
      userId,
      jobId,
      createdAt,
    });

    if (!bookmark) {
      throw new InvariantError('Bookmark is failed to create');
    }

    return bookmark;
  };

  getAllBookmarksUser = async ({ userId }) => {
    const bookmarks = await this.bookmarksRepository.getBookmarksUser({
      userId,
    });

    if (!bookmarks) {
      throw new NotFoundError('Bookmarks is not found');
    }

    return bookmarks;
  };

  getBookmarkById = async ({ id, jobId }) => {
    const bookmark = await this.bookmarksRepository.getBookmarkById({
      id,
      jobId,
    });

    if (!bookmark) {
      throw new NotFoundError('Bookmark is not found');
    }

    return bookmark;
  };

  deleteBookmarkUser = async ({ jobId }) => {
    const isDeleted = await this.bookmarksRepository.deleteBookmarkUser({
      jobId,
    });

    if (!isDeleted) {
      throw new InvariantError('Bookmark is failed to delete');
    }

    return isDeleted;
  };
}
