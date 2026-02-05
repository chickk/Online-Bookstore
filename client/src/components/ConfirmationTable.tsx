// ConfirmationTable.tsx
import React from "react";
import { asDollarsAndCents } from "../utils";
import { LineItem, BookItem } from '../types';
import '../assets/css/global.css';
import '../assets/css/confirmation.css';

type ConfirmationTableProps = {
    lineItems: LineItem[];
    books: BookItem[];
    subtotal: number;
    surcharge: number;
    total: number;
}

function ConfirmationTable({ lineItems, books, subtotal, surcharge, total }: ConfirmationTableProps) {
    return (
        <table className="confirmation_table">
            <thead>
            <tr>
                <th className="confirmation_td">Title</th>
                <th className="confirmation_td">Quantity</th>
                <th className="confirmation_td">Price</th>
            </tr>
            </thead>
            <tbody>
            {lineItems.map((item, i) => {
                const book = books.find(b => b.bookId === item.bookId);
                const linePrice = book ? parseFloat(book.price.replace('$', '')) * item.quantity : 0;

                return (
                    <tr className="confirmation_tr" key={i}>
                        <td className="confirmation_td">{book?.title}</td>
                        <td className="confirmation_td">{item.quantity}</td>
                        <td className="confirmation_td">{asDollarsAndCents(linePrice * 100)}</td>
                    </tr>
                );
            })}

            <tr>
                <td className="confirmation_td"><b>Subtotal:</b></td>
                <td className="confirmation_td"></td>
                <td className="confirmation_td">{asDollarsAndCents(subtotal * 100)}</td>
            </tr>

            <tr>
                <td className="confirmation_td"><b>Surcharge/Tax:</b></td>
                <td className="confirmation_td"></td>
                <td className="confirmation_td">{asDollarsAndCents(surcharge * 100)}</td>
            </tr>

            <tr>
                <td className="confirmation_td total-price"><b>Total:</b></td>
                <td className="confirmation_td"></td>
                <td className="confirmation_td total-price"><b>{asDollarsAndCents(total * 100)}</b></td>
            </tr>
            </tbody>
        </table>
    )
}

export default ConfirmationTable;