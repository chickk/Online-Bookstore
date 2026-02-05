import '../assets/css/CategoryBookListItem.css';
import { useContext } from 'react';
import { CartStore } from '../reducers/CartContext';
import { CartTypes } from '../reducers/CartReducer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { BookItem } from '../types'; // Import BookItem from types

const bookImageFileName = (title: string) => {
    let name = title.toLowerCase();
    name = name.replace(/,/g, "");
    name = name.replace(/-/g, "");
    name = name.replace(/:/g, "");
    name = name.replace(/ /g, "_");
    return `${name}.jpg`;
};

function CategoryBookListItem(props: BookItem) {
    const { dispatch } = useContext(CartStore);

    const addBookToCart = () => {
        dispatch({
            type: CartTypes.ADD,
            item: {
                bookId: props.bookId,
                isPublic: props.isPublic,
                price: props.price,
                title: props.title,
                author: props.author,
                categoryId: props.categoryId
            },
            id: props.bookId
        });
    };

    return (
        <li className="book-box">
            <div className="book-image">
                <a href="#">
                    <img
                        src={require(`../assets/images/books/${bookImageFileName(props.title)}`)}
                        alt={props.title}
                    />
                </a>
            </div>
            <div className="book-title">{props.title}</div>
            <div className="book-author">{props.author}</div>
            <div className="book-price">{props.price}</div>
            <button className="button-add-now" onClick={addBookToCart}>Add to Cart</button>
            {props.isPublic && (
                <button className="button-read-now">
                    <FontAwesomeIcon icon={faEye} />
                </button>
            )}
        </li>
    );
}

export default CategoryBookListItem;