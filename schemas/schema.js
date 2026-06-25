import { Company, User } from "../db/model.js";
import { userLoader, companyLoader } from "../loaders.js";
import { 
    GraphQLSchema, 
    GraphQLObjectType, 
    GraphQLList, 
    GraphQLString, 
    GraphQLInt, 
    GraphQLID,
    GraphQLBoolean
} from "graphql";

const UserType = new GraphQLObjectType({
    name: "User",
    fields: () => ({
        _id: { type: GraphQLID },
        name: { type: GraphQLString },
        email: { type: GraphQLString },
        age: { type: GraphQLInt },
        companies: {
            type: new GraphQLList(CompanyType),
            resolve: async (parent, args, context) => {
                if (!parent.companies || parent.companies.length === 0) return [];
        return context.companyLoader.loadMany(parent.companies);
            }
        }
    })
})

const CompanyType = new GraphQLObjectType({
    name: "Company",
    fields: () => ({
        _id: { type: GraphQLID },
        name: { type: GraphQLString },
        industry: { type: GraphQLString },
        location: { type: GraphQLString },
        users: {
            type: new GraphQLList(UserType),
            resolve: async (parent, args, context) => {
                if (!parent.users || parent.users.length === 0) return [];
                return context.userLoader.loadMany(parent.users);
            }
        }
    })
})

const MainQuery = new GraphQLObjectType({
    name: "Query",
    fields: () => ({
        users: {
            type: new GraphQLList(UserType),
            resolve: async () =>  await User.find()
        },
        user: {
            type: UserType,
            args: { id: { type: GraphQLID } },
            resolve: async (parent, args) => await User.findById(args.id)
        },
        companies: {
            type: new GraphQLList(CompanyType),
            resolve: async () =>  await Company.find()
        },
        company: {
            type: CompanyType,
            args: { id: { type: GraphQLID } },
            resolve: async (parent, args) => await Company.findById(args.id)
        }
    })
})

const Mutation = new GraphQLObjectType({
    name: "Mutation",
    fields: () => ({
        createUser: {
            type: UserType,
            args: {
                name: { type: GraphQLString },
                email: { type: GraphQLString },
                age: { type: GraphQLInt },
                companies: { type: new GraphQLList(GraphQLID) }
            },
            resolve: async (parent, args) => {
                const user = new User(args);
                const savedUser = await user.save();
                if (args.companies && args.companies.length > 0) {
                    await Company.updateMany(
                        { _id: { $in: args.companies } },
                        { $addToSet: { users: savedUser._id } }
                    );
                }
                return savedUser;
            }
        },
        createCompany: {
            type: CompanyType,
            args: {
                name: { type: GraphQLString },
                industry: { type: GraphQLString },
                location: { type: GraphQLString },
                users: { type: new GraphQLList(GraphQLID) }
            },
            resolve: async (parent, args) => {
                const company = new Company(args);
                const savedCompany = await company.save();
                if (args.users && args.users.length > 0) {
                    await User.updateMany(
                        { _id: { $in: args.users } },
                        { $addToSet: { companies: savedCompany._id } }
                    );
                }
                return savedCompany;
            }
        },
        updateUser: {
            type: UserType,
            args: {
                id: { type: GraphQLID },
                name: { type: GraphQLString },
                email: { type: GraphQLString },
                age: { type: GraphQLInt },
                companies: { type: new GraphQLList(GraphQLID) }
            },
            resolve: async (parent, args) => {
                const user = await User.findById(args.id);
                if (!user) return null;
                if (args.name !== undefined) user.name = args.name;
                if (args.email !== undefined) user.email = args.email;
                if (args.age !== undefined) user.age = args.age;
                if (args.companies !== undefined) {
                    await Company.updateMany(
                        { _id: { $in: user.companies || [] } },
                        { $pull: { users: user._id } }
                    );
                    await Company.updateMany(
                        { _id: { $in: args.companies } },
                        { $addToSet: { users: user._id } }
                    );
                    user.companies = args.companies;
                }
                return await user.save();
            }
        },
        updateCompany: {
            type: CompanyType,
            args: {
                id: { type: GraphQLID },
                name: { type: GraphQLString },
                industry: { type: GraphQLString },
                location: { type: GraphQLString },
                users: { type: new GraphQLList(GraphQLID) }
            },
            resolve: async (parent, args) => {
                const company = await Company.findById(args.id);
                if (!company) return null;
                if (args.name !== undefined) company.name = args.name;
                if (args.industry !== undefined) company.industry = args.industry;
                if (args.location !== undefined) company.location = args.location;
                if (args.users !== undefined) {
                    await User.updateMany(
                        { _id: { $in: company.users || [] } },
                        { $pull: { companies: company._id } }
                    );
                    await User.updateMany(
                        { _id: { $in: args.users } },
                        { $addToSet: { companies: company._id } }
                    );
                    company.users = args.users;
                }
                return await company.save();
            }
        },
        deleteUser: {
            type: UserType,
            args: { id: { type: GraphQLID } },
            resolve: async (parent, args) => {
                const user = await User.findById(args.id);
                if (user) {
                    await Company.updateMany(
                        { _id: { $in: user.companies || [] } },
                        { $pull: { users: user._id } }
                    );
                    return await user.remove();
                }
                return null;
            }
        },
        deleteAllUsers: {
            type: GraphQLBoolean,
            resolve: async () => {
                await User.deleteMany();
                await Company.updateMany({}, { $set: { users: [] } });
                return true;
            }
        },
        deleteCompany: {
            type: CompanyType,
            args: { id: { type: GraphQLID } },
            resolve: async (parent, args) => {
                const company = await Company.findById(args.id);
                if (company) {
                    await User.updateMany(
                        { _id: { $in: company.users || [] } },
                        { $pull: { companies: company._id } }
                    );
                    return await company.remove();
                }
                return null;
            }
        },
        deleteAllCompanies: {
            type: GraphQLBoolean,
            resolve: async () => {
                await Company.deleteMany();
                await User.updateMany({}, { $set: { companies: [] } });
                return true;
            }
        }
    })
})

export const schema = new GraphQLSchema({
    query: MainQuery,
    mutation: Mutation
})

export default schema