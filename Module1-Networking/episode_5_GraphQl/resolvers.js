const data = {
    authors: [
        {id: 1, name: "Geetika Sharma", bookIds:["102", "103"]},
        {id: 2, name: "Kushal Arora", bookIds:["104", "105"]},
        {id: 3, name: "Ankit Arora", bookIds:["106", "107"]}
    ],
    books: [
        {id: 102,title: "Book 1",publishedYear: 2020,authorId: 1},
        {id: 103,title: "Book 2",publishedYear: 2021,authorId: 1},
        {id: 104,title: "Book 3",publishedYear: 2022,authorId: 2},
        {id: 105,title: "Book 4",publishedYear: 2023,authorId: 2},
        {id: 106,title: "Book 5",publishedYear: 2024,authorId: 3},
        {id: 107,title: "Book 6",publishedYear: 2025,authorId: 3}
    ]
};

const resolvers = {
    Book: {
        author: (parent, args, context, info) => {
            return data.authors.find(authorDetails => authorDetails.id === parent.authorId)
        }
    },
    Author: {
        books: (parent, args, context, info) => {
            return data.books.filter(book => parent.bookIds.includes(book.id.toString()))
        }
    }, 
    Query: {
        authors: () => {
            return data.authors
        },
        books: () => {
            return data.books
        }
    },
    Mutation: {
        addBook: (parent, args, context, info) => {
            const author = data.authors.find(
                (a) => String(a.id) === String(args.authorId)
            );
            if (!author) {
                throw new Error(`Author with id ${args.authorId} not found`);
            }
            const duplicateTitle = data.books.some(
                (b) => b.title.trim().toLowerCase() === args.title.trim().toLowerCase()
            );
            if (duplicateTitle) {
                throw new Error(`A book with title "${args.title}" already exists`);
            }
            const maxId = data.books.reduce(
                (max, book) => Math.max(max, Number(book.id) || 0),
                100
            );
            const newBook = { id: maxId + 1, title: args.title, publishedYear: args.publishedYear, authorId: author.id };
            data.books.push(newBook);
            author.bookIds = [...(author.bookIds ?? []), String(newBook.id)];
            return newBook;
        }
    }
}

export { resolvers };