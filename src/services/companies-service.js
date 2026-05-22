import { v4 as uuidv4 } from 'uuid';
import InvariantError from '../errors/invariant-error.js';
import NotFoundError from '../errors/not-found-error.js';
import CompaniesRepository from '../repositories/companies-repository.js';

export default class CompaniesService {
  constructor() {
    this.companiesRepository = new CompaniesRepository();
  }

  createCompany = async ({ name, description, location, createdBy }) => {
    const id = uuidv4();

    const company = await this.companiesRepository.createCompany({
      id,
      name,
      description,
      createdBy,
      location,
    });

    if (!company) {
      throw new InvariantError('Failed to create company');
    }

    return company;
  };

  findAllCompanies = async () => {
    const result = await this.companiesRepository.getAllCompanies();

    return result;
  };

  findCompanyById = async (id) => {
    const company = await this.companiesRepository.getCompanyById(id);

    if (!company) {
      throw new NotFoundError('Company not found');
    }
    return company;
  };

  updateCompany = async ({ id, name, description, location, createdBy }) => {
    const updatedAt = new Date();

    const checkIsOwner = await this.companiesRepository.isOwnerCompany({
      companyId: id,
      createdBy,
    });

    if (!checkIsOwner) {
      throw new InvariantError('You are not the owner of this company');
    }

    const company = await this.companiesRepository.updateCompany({
      id,
      name,
      description,
      location,
      updatedAt,
    });

    if (!company) {
      throw new InvariantError('Failed to update company');
    }

    return company;
  };

  deleteCompany = async ({ id, createdBy }) => {
    const checkIsOwner = await this.companiesRepository.isOwnerCompany({
      companyId: id,
      createdBy,
    });

    if (!checkIsOwner) {
      throw new InvariantError('You are not the owner of this company');
    }

    const company = await this.companiesRepository.deleteCompany(id);

    if (!company) {
      throw new InvariantError('Failed to delete company');
    }

    return company;
  };
}
