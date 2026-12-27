export const typeDefs = `#graphql
    type Author {
        id: ID!
        name: String!
        books: [Book]
    }
    
    type Book{
        id: ID!
        title: String!
        publishedYear: Int
        author: Author
    }

    type Continent {
        id: ID!
        name: String!
        countries: [Country]!
    }
    
    type Country {
        id: ID!
        name: String!
        continent: Continent!
        languages: [Language]!
    }
    
    type Language{
        id: ID!
        name: String!
    }

    type Query {
        authors: [Author]
        books: [Book]
        continents: [Continent]
        countries: [Country]
        languages: [Language]
    }

    type Mutation {
        addBook(title: String!, publishedYear: Int, authorId: ID!): Book!
    }
`