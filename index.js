import mongoose from "mongoose";
import { ApolloServer } from "apollo-server";
import typeDefs from "./schema.js";
import resolvers from "./resolvers.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/graphql-lab";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    const server = new ApolloServer({ typeDefs, resolvers });
    return server.listen();
  })
  .then(({ url }) => {
    console.log(`Server ready at ${url}`);
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
  });
