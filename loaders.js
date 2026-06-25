import { User, Company } from "./db/model.js";
import DataLoader from 'dataloader';

const userLoader = new DataLoader(async (ids) => {
    const users = await User.find({ _id: { $in: ids } });
    return ids.map(id => users.find(user => user._id.toString() === id.toString()));
});

const companyLoader = new DataLoader(async (ids) => {
    const companies = await Company.find({ _id: { $in: ids } });
    return ids.map(id => companies.find(company => company._id.toString() === id.toString()));
});

export { userLoader, companyLoader };