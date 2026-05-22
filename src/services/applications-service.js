import { v4 as uuidv4 } from 'uuid';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import ApplicationsRepository from '../repositories/applications-repository.js';
import { checkFormatUuid } from '../utils/check-format-uuid.js';

export default class ApplicationsService {
  constructor() {
    this.applicationsRepository = new ApplicationsRepository();
  }

  getApplicationsByValidUuid = async (id, fetcher) => {
    if (!checkFormatUuid(id)) {
      return [];
    }

    return fetcher(id);
  };

  applyForJob = async ({ userId, jobId, status }) => {
    const id = uuidv4();
    const createdAt = new Date();
    const updatedAt = createdAt;

    const application = await this.applicationsRepository.createApplication({
      id,
      userId,
      jobId,
      status,
      createdAt,
      updatedAt,
    });

    if (!application) {
      throw new InvariantError('Failed to apply for job');
    }

    return application;
  };

  getAllApplications = async () => {
    return this.applicationsRepository.getApplications();
  };

  getApplicationById = async (id) => {
    const application =
      await this.applicationsRepository.getApplicationById(id);

    if (!application) {
      throw new NotFoundError('Application not found');
    }

    return application;
  };

  getApplicationsByUserId = async (userId) => {
    return this.getApplicationsByValidUuid(
      userId,
      this.applicationsRepository.getApplicationsByUserId,
    );
  };

  getApplicationsByJobId = async (jobId) => {
    return this.getApplicationsByValidUuid(
      jobId,
      this.applicationsRepository.getApplicationsByJobId,
    );
  };

  updateStatusApplication = async ({ id, status }) => {
    const updatedAt = new Date();

    const application =
      await this.applicationsRepository.updateStatusApplication({
        id,
        status,
        updatedAt,
      });

    if (!application) {
      throw new InvariantError('Failed to update application status');
    }

    return application;
  };

  deleteApplication = async (id) => {
    const application = await this.applicationsRepository.deleteApplication(id);

    if (!application) {
      throw new NotFoundError('Application not found');
    }

    return application;
  };
}
