import databasePool from '../db/pool.js';

export default class ProfileRepository {
  constructor() {
    this.pool = databasePool;
  }

  getProfileByUserId = async ({ userId }) => {
    const query = {
      text: 'SELECT id, name, email, role FROM users WHERE id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  };

  getProfileApplications = async ({ userId }) => {
    const query = {
      text: 'SELECT id, user_id, job_id, status, created_at, updated_at FROM applications WHERE user_id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };

  getProfileBookmarks = async ({ userId }) => {
    const query = {
      text: 'SELECT id, user_id, job_id, created_at FROM bookmarks WHERE user_id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  };
}
