import gql from "graphql-tag";

export const typeDefs = gql`
  type Query {
    name: String
    hello: String
    strArr: [String]

    blog(id: String): Blog
    blogs(q: String): [Blog]
    currUser: User
    currUserBlog: [Blog]
  }

  type Mutation {
    createBlog(
      title: String!
      content: String!
      imageUrl: String
      userId: String
    ): Blog
    deleteBlog(id: String): Boolean
    editBlog(id: String, title: String, content: String, imageUrl: String): Blog
    signUpUser(name: String!, password: String!, email: String!): Boolean!
    loginUser(password: String!, email: String!): Boolean!
  }

  type Blog {
    id: String
    title: String
    content: String
    imageUrl: String
    userId: String
    user: User
  }

  type User {
    id: String
    name: String
    email: String
    blog: [Blog]
  }
`;
