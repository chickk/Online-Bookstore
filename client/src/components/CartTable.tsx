import "../assets/css/CartTable.css";
import { BookItem, ShoppingCartItem } from "../types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons/faChevronLeft';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight';

interface CartTableProps {
    items: ShoppingCartItem[];
    onQuantityChange: (id: number, quantity: number) => void;  // 用於更新數量的回調函數
}

const getBookImageUrl = function (book: BookItem): string {
    let name = book.title.toLowerCase();
    name = name.replace(/,/g, "");
    name = name.replace(/-/g, "");
    name = name.replace(/:/g, "");
    name = name.replace(/ /g, "_");
    name = name + '.jpg'
    try {
        return require('../assets/images/books/' + name);
    } catch (_) {
        return require('../assets/images/categories/kafka.jpg');
    }
};

const CartTable: React.FC<CartTableProps> = ({ items, onQuantityChange }) => {
    return (
        <div className="cart-table">
            <ul className="cart2">
                <li className="table-heading">
                    <div className="heading-book" style={{ marginLeft: "30px" }}>Book</div>
                    <div className="heading-price" style={{ marginLeft: "23em" }}>Price</div>
                    <div className="heading-quantity" >Quantity</div>
                    <div className="heading-subtotal" style={{ marginRight: "0.5em" }}>Amount</div>
                </li>
                {/* 遍歷 cart 項目並顯示每本書 */}
                {items.map((item) => {

                    if (!item.items) {
                        console.warn('Cart item missing items:', item);
                        return null; // 跳過渲染這個不完整的項目
                    }
                    // 轉換價格字符串為數字
                    const price = parseFloat(item.items.price.replace('$', ''));
                    const subtotal = price * item.quantity;

                    return (
                        <li key={item.id}>
                            <div className="cart-book-image">
                                <img
                                    src={getBookImageUrl(item.items)}
                                    alt={item.items.title}
                                    className="cart2"
                                />
                            </div>
                            <div className="cart-book-title">{item.items.title}</div>
                            <div className="cart-book-price" style={{marginRight: "1.8em"}}>${price.toFixed(2)}</div>
                            <div className="cart-book-quantity" style={{marginRight: "5.8em"}}>
                                {/* 增減數量按鈕 */}
                                <button
                                    className="icon-button inc-button"
                                    onClick={() => {
                                        if (item.quantity >= 1) {
                                            onQuantityChange(item.id, item.quantity - 1);
                                        }
                                    }}
                                >
                                    <FontAwesomeIcon icon={faChevronLeft} />
                                </button>
                                <span className="quantity">{item.quantity}</span>&nbsp;
                                <button
                                    className="icon-button dec-button"
                                    onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                                >
                                    <FontAwesomeIcon icon={faChevronRight} />
                                </button>
                            </div>
                            <div className="cart-book-subtotal" style={{marginRight: "-3.6em"}}>${subtotal.toFixed(2)}</div>
                        </li>
                    );
                })}
                <li className="line-sep"></li>
            </ul>
        </div>
    );
};

export default CartTable;
