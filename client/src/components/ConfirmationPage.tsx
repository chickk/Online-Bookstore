// ConfirmationPage.tsx
import { useContext } from "react";
import { OrderDetailsStore } from "../contexts/OrderDetailContext";
import ConfirmationTable from "./ConfirmationTable";
import '../assets/css/global.css';
import '../assets/css/confirmation.css';
import { Link } from 'react-router-dom';

function ConfirmationPage() {
    const { orderDetails } = useContext(OrderDetailsStore);

    if (!orderDetails) {
        return <div>Loading...</div>;
    }

    const orderDate = () => {
        let date = new Date(orderDetails.order.dateCreated);
        return date.toLocaleString();
    };

    const ccExpDateStr = () => {
        let expDate = new Date(orderDetails.customer.ccExpDate);
        const month = (expDate.getMonth() + 1).toString().padStart(2, '0');
        const year = expDate.getFullYear();
        return `${month}-${year}`;
    };

    const lastFourDigits = () => {
        const ccNumber = orderDetails.customer.ccNumber;
        return ccNumber.slice(-4);
    }

    const subtotal = orderDetails.lineItems.reduce((sum: number, item) => {
        const book = orderDetails.books.find(b => b.bookId === item.bookId);
        if (book) {
            const price = parseFloat(book.price.replace('$', ''));
            return sum + price * item.quantity;
        }
        return sum;
    }, 0);

    const surcharge = subtotal * 0.06;
    const total = subtotal + surcharge;

    return (
        <div className="home-page">
            <div className="confirmationView">
                <div className="data-container">
                    <ul style={{ textAlign: 'center' }}>
                        <li><b className="confirmation-num">Confirmation #:</b> {orderDetails.order.confirmationNumber}
                        </li>
                        <li>{orderDate()}</li>
                    </ul>
                    <ul className="customer-info">
                        <li><b>Name:</b> {orderDetails.customer.customerName}</li>
                        <li><b>Address:</b> {orderDetails.customer.address}</li>
                        <li><b>Email:</b> {orderDetails.customer.email}</li>
                        <li><b>Phone:</b> {orderDetails.customer.phone}</li>
                        <li><b>Credit Card:</b> **** **** **** {lastFourDigits()} ({ccExpDateStr()})</li>
                    </ul>
                </div>
                <div className="table-container">
                    <ConfirmationTable
                        lineItems={orderDetails.lineItems}
                        books={orderDetails.books}
                        subtotal={subtotal}
                        surcharge={surcharge}
                        total={total}
                    />
                    <div className="back-to-home-container">
                        <Link to="/">
                            <button className="home-button">Back to Home</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ConfirmationPage;