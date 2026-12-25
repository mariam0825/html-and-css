
import styles from "./BookList.module.css";
import mockData from "./mockData";
import { useState, useEffect } from "react";

const BookList = () => {

    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState("");
    const [search, setSearch] = useState("");

    const deleteBook = (id) => {
        const filteredBooks = books.filter((book) => book.id !== id);
        setBooks(filteredBooks);
    };

    
    const addBook = (event) => { event.preventDefault();
        const newBook = {id: Date.now(), title: title};
        setBooks([...books, newBook]);
        setTitle("");
    };


    const searchBook = books.filter((book) =>
        book.title.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await mockData();
                setBooks(response.books);
            } catch (error) {
                console.log(error);
            }
        };

        fetchBooks();
    }, []);

    return (
        <div className={styles.wrapper}>
            <header>
                <div className={styles.pageBanner}>
                    <h1 className={styles.title}>Book Collections</h1>
                    <p>Books</p>

                    <form onSubmit={(e) => e.preventDefault()} className="searchBooks">
                        <input type="text"name="search" placeholder="Search books..."value={search}
                            onChange={() => setSearch(title)}
                        />
                    </form>
                </div>
            </header>

            <div className={styles.bookList}>
                <h2 className={styles.title}>Books to Read</h2>

                <ul>
                    {
                        searchBook.map(({ id, title }) => (
                            <li key={id}>
                                <span className={styles.name}>{title}</span>

                                <span onClick={() => deleteBook(id)}className={styles.delete}>
                                    
                                </span>
                            </li>
                        ))
                    }
                </ul>
            </div>

            <form onSubmit={addBook} className={styles.addBook}>
                <input value={title}
                    onChange={() => setTitle(title)}
                    className={styles.bookName}
                    type="text"
                    placeholder="Add a book..."
                />

                <button type="submit">Add</button>
            </form>
        </div>
    );
};

export default BookList;
