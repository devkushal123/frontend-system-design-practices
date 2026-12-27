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
    ],
    continents: [
        { "id": "AS", "name": "Asia", "countryIds": ["IN", "JP", "CN", "AE"] },
        { "id": "EU", "name": "Europe", "countryIds": ["FR", "DE", "IT", "ES", "GB"] },
        { "id": "NA", "name": "North America", "countryIds": ["US", "CA", "MX"] },
        { "id": "SA", "name": "South America", "countryIds": ["BR", "AR"] },
        { "id": "AF", "name": "Africa", "countryIds": ["ZA", "EG", "NG"] },
        { "id": "OC", "name": "Oceania", "countryIds": ["AU", "NZ"] },
        { "id": "AN", "name": "Antarctica", "countryIds": [] }
    ],
    countries: [
    { "id": "IN", "name": "India", "capital": "New Delhi", "continentId": "AS", "languageIds": ["hi", "en"] },
    { "id": "JP", "name": "Japan", "capital": "Tokyo", "continentId": "AS", "languageIds": ["ja"] },
    { "id": "CN", "name": "China", "capital": "Beijing", "continentId": "AS", "languageIds": ["zh"] },
    { "id": "AE", "name": "United Arab Emirates", "capital": "Abu Dhabi", "continentId": "AS", "languageIds": ["ar"] },
    { "id": "FR", "name": "France", "capital": "Paris", "continentId": "EU", "languageIds": ["fr"] },
    { "id": "DE", "name": "Germany", "capital": "Berlin", "continentId": "EU", "languageIds": ["de"] },
    { "id": "IT", "name": "Italy", "capital": "Rome", "continentId": "EU", "languageIds": ["it"] },
    { "id": "ES", "name": "Spain", "capital": "Madrid", "continentId": "EU", "languageIds": ["es"] },
    { "id": "GB", "name": "United Kingdom", "capital": "London", "continentId": "EU", "languageIds": ["en"] },
    { "id": "US", "name": "United States", "capital": "Washington, D.C.", "continentId": "NA", "languageIds": ["en"] },
    { "id": "CA", "name": "Canada", "capital": "Ottawa", "continentId": "NA", "languageIds": ["en", "fr"] },
    { "id": "MX", "name": "Mexico", "capital": "Mexico City", "continentId": "NA", "languageIds": ["es"] },
    { "id": "BR", "name": "Brazil", "capital": "Brasília", "continentId": "SA", "languageIds": ["pt"] },
    { "id": "AR", "name": "Argentina", "capital": "Buenos Aires", "continentId": "SA", "languageIds": ["es"] },
    { "id": "ZA", "name": "South Africa", "capital": "Pretoria", "continentId": "AF", "languageIds": ["en", "af", "zu"] },
    { "id": "EG", "name": "Egypt", "capital": "Cairo", "continentId": "AF", "languageIds": ["ar"] },
    { "id": "NG", "name": "Nigeria", "capital": "Abuja", "continentId": "AF", "languageIds": ["en"] },
    { "id": "AU", "name": "Australia", "capital": "Canberra", "continentId": "OC", "languageIds": ["en"] },
    { "id": "NZ", "name": "New Zealand", "capital": "Wellington", "continentId": "OC", "languageIds": ["en", "mi"] }
  ],
  languages: [
    { "id": "hi", "name": "Hindi", "nativeName": "हिन्दी" },
    { "id": "en", "name": "English", "nativeName": "English" },
    { "id": "ja", "name": "Japanese", "nativeName": "日本語" },
    { "id": "zh", "name": "Mandarin Chinese", "nativeName": "中文" },
    { "id": "ar", "name": "Arabic", "nativeName": "العربية" },
    { "id": "fr", "name": "French", "nativeName": "Français" },
    { "id": "de", "name": "German", "nativeName": "Deutsch" },
    { "id": "it", "name": "Italian", "nativeName": "Italiano" },
    { "id": "es", "name": "Spanish", "nativeName": "Español" },
    { "id": "pt", "name": "Portuguese", "nativeName": "Português" },
    { "id": "af", "name": "Afrikaans", "nativeName": "Afrikaans" },
    { "id": "zu", "name": "Zulu", "nativeName": "isiZulu" },
    { "id": "mi", "name": "Māori", "nativeName": "Te Reo Māori" }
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
    Continent : {
        countries: (parent, args, context, info) => {
            return data.countries.filter(country => parent.countryIds.includes(country.id))
        }
    },
    Country: {
        continent: (parent, args, context, info) => {
            return data.continents.find(continent => continent.id === parent.continentId)
        },
        languages: (parent, args, context, info) => {
            return data.languages.filter(language => parent.languageIds.includes(language.id))
        }
    },
    Query: {
        authors: () => {
            return data.authors
        },
        books: () => {
            return data.books
        },
        continents: () => {
            return data.continents
        },
        countries: () => {
            return data.countries
        },
        languages: () => {
            return data.languages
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