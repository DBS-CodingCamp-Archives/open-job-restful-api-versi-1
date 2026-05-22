import databasePool from '../db/pool.js';

export default class BookmarksRepository {
  constructor() {
    this.pool = databasePool;
  }

  createBookmark = async ({ id, userId, jobId, createdAt }) => {
    const query = {
      text: 'INSERT INTO bookmarks (id, user_id, job_id, created_at) VALUES ($1, $2, $3, $4) RETURNING *',
      values: [id, userId, jobId, createdAt],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getBookmarksUser = async ({ userId }) => {
    const query = {
      text: 'SELECT id, user_id, job_id, created_at FROM bookmarks WHERE user_id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getBookmarkById = async ({ id, jobId }) => {
    const query = {
      text: 'SELECT id, user_id, job_id, created_at FROM bookmarks WHERE id = $1 AND job_id = $2',
      values: [id, jobId],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  deleteBookmarkUser = async ({ jobId }) => {
    const query = {
      text: 'DELETE FROM bookmarks WHERE job_id = $1',
      values: [jobId],
    };

    const result = await this.pool.query(query);

    return result.rowCount > 0;
  };
}
