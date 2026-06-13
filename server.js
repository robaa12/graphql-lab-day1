import express from "express";
import { graphql } from "graphql";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { typeDefs, resolvers } from "./schema.js";
import * as data from "./data.js";

const schema = makeExecutableSchema({ typeDefs, resolvers });
const app = express();

app.use(express.json());

app.post("/graphql", async (req, res) => {
  const { query, variables } = req.body;
  const result = await graphql({
    schema,
    source: query,
    variableValues: variables,
    contextValue: { data },
  });
  res.json(result);
});

app.get("/graphql", (_, res) => {
  res.send(`<!DOCTYPE html>
<html><body><h2>GraphQL Server</h2>
<p>Send POST requests to /graphql with JSON body: <code>{"query": "..."}</code></p>
<pre>
Example:
curl -X POST http://localhost:4000/graphql \\
  -H "Content-Type: application/json" \\
  -d '{"query":"{ getAllUsers { id name email } }"}'
</pre></body></html>`);
});

app.listen(4000, () => {
  console.log("GraphQL API running at http://localhost:4000/graphql");
});
