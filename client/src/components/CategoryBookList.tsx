import '../assets/css/CategoryBookList.css';
import { useParams } from 'react-router-dom';
import { useEffect, useState, useContext } from 'react';
import CategoryBookListItem from './CategoryBookListItem';
import CategoryNav from './CategoryNav';
import axios from 'axios';
import { Category } from '../contexts/CategoryContext';
import { BookItem } from '../types'; // Import BookItem from types

function CategoryBookList() {
    const { name } = useParams<{ name: string }>();
    const [bookList, setBookList] = useState<BookItem[]>([]);
    const categories = useContext(Category);

    useEffect(() => {
        if (name) {
            axios
                .get(`http://webdev.cs.vt.edu:8080/ChiaYuBookstoreReactTransact/api/categories/name/${name}/books/`)
                .then((response) => {
                    console.log(response.data);
                    setBookList(response.data);
                })
                .catch((error) => {
                    console.error("Error fetching the books: ", error);
                });
        }
    }, [name]);

    return (
        <>
            <CategoryNav categories={categories} />
            <ul id="book-boxes">
                {bookList.map((book) => (
                    <CategoryBookListItem
                        key={book.bookId}
                        bookId={book.bookId}
                        isPublic={book.isPublic}
                        price={book.price}
                        title={book.title}
                        author={book.author}
                        categoryId={book.categoryId}
                    />
                ))}
            </ul>
        </>
    );
}

export default CategoryBookList;