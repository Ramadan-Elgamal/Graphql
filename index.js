import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import mongoose from 'mongoose';
import schema from './schemas/schema.js';
import { userLoader, companyLoader } from "./loaders.js";

const app = express();

app.use('/graphql', graphqlHTTP((req) => ({
    schema,
    graphiql: true,
    context: {
        userLoader: userLoader,
        companyLoader: companyLoader
    }
})));

mongoose.connect('mongodb://127.0.0.1:27017/graphlab')
    .then(() => {
        app.listen(4000, () => {
            console.log('Server running on http://localhost:4000/graphql');
        });
    })
    .catch(console.error);