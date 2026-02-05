

import  "../assets/css/checkout.css"



import { isCreditCard, isMobilePhone, isvalidEmail } from '../utils';
import {BookItem, CustomerForm, months, OrderDetails,  years} from "../types";
import {CartStore} from "../reducers/CartContext";
import {ChangeEvent, useContext, useState} from "react";
import { useNavigate} from "react-router-dom";
import {CartTypes} from "../reducers/CartReducer";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlusCircle} from "@fortawesome/free-solid-svg-icons/faPlusCircle";
import {faMinusCircle} from "@fortawesome/free-solid-svg-icons/faMinusCircle";
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { OrderDetailsStore } from "../contexts/OrderDetailContext";





function CheckoutPage()
{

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

    /*
     * This will be used by the month and year expiration of a credit card
     *  NOTE: For example yearFrom(0) == <current_year>
    */
    function yearFrom(index: number) {
        return new Date().getFullYear() + index;
    }

    let isPurchase = false;

    const {cart, dispatch} = useContext(CartStore);
    const { dispatch: orderDetailsDispatch } = useContext(OrderDetailsStore);
    const navigate = useNavigate();

    const cartTotalPrice = cart.reduce((total, item) => total + parseFloat(item.items.price.replace('$', '')) * item.quantity, 0).toFixed(2);
    const cartQuantity = cart.reduce((total, item) => total + item.quantity, 0);

    const [nameError, setNameError] = useState("");
    const [addrError, setAddressError] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [CcNumberError, setCcNumberError] = useState("");


    // TO DO error states for the rest of the input elements

    const [formData, setFormData] = useState({name: "",address:"", phone:"",email: "",ccNumber: "", ccExpiryMonth:1,ccExpiryYear:0});

    const [checkoutStatus, setCheckoutStatus] = useState("");

    const clearCart = () => {
        dispatch({ type: 'CLEAR' });
    };

    function isValidForm()
    {
        return !nameError && !addrError && !phoneError && !emailError && !CcNumberError &&
            formData.name && formData.address && formData.phone && formData.email && formData.ccNumber;
    }

    // TO DO placeOrder function comes here. Needed for project 9 (not 8)

    function handleInputChange(event:ChangeEvent<HTMLInputElement|HTMLSelectElement>) {

        const { name, value } = event.target;

        switch (name) {
            case 'name':
                setFormData((prevFormData) => ({...prevFormData, [name]: value}));
                if(value.length < 4 || value.length > 45) {
                    setNameError("Name must be at least 4 characters long!");
                }
                else {
                    setNameError("");
                }
                break;
            case 'address':
                setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
                if (value.length < 4 || value.length > 45) {
                    setAddressError("Address must be between 4 and 45 characters!");
                } else {
                    setAddressError("");
                }
                break;
            case 'phone':
                setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
                if (!isMobilePhone(value)) {
                    setPhoneError("Please enter a valid phone number!");
                } else {
                    setPhoneError("");
                }
                break;
            case 'email':
                setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
                if (!isvalidEmail(value)) {
                    setEmailError("Please enter a valid email address!");
                } else {
                    setEmailError("");
                }
                break;
            case 'ccNumber':    /*4388576018410707*/
                setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
                if (!isCreditCard(value)) {
                    setCcNumberError("Please enter a valid credit card number!");
                } else {
                    setCcNumberError("");
                }
                break;
            case 'ccExpiryMonth':
                setFormData((prevFormData) => ({...prevFormData, [name]:parseInt(value,10)}));
                break;
            case 'ccExpiryYear':
                setFormData((prevFormData) => ({...prevFormData, [name]: parseInt(value,10)}));
                break;
            default:
                break;
        }
    }

    const placeOrder =  async (customerForm: CustomerForm) =>  {

        const orderData = { customerForm: customerForm, cart:{itemArray:cart} };

        try {
            const response = await axios.post(
                'http://webdev.cs.vt.edu:8080/ChiaYuBookstoreReactTransact/api/orders',
                orderData,
                {
                    headers: { 'Content-Type': 'application/json', },
                    withCredentials: true
                }
            );

            if (response.data) {
                dispatch({type: CartTypes.CLEAR});
                orderDetailsDispatch({ type: "UPDATE", payload: response.data }); // update orderDetails
                return response.data;
            }
        } catch (error) {
            console.error("Order placement error:", error);
            return null;
        }
    }

    async function submitOrder(event: React.FormEvent) {
        event.preventDefault();
        console.log("Submit order");

        // 檢查表單是否正確
        const isFormCorrect = isValidForm();
        console.log(isFormCorrect);

        if (!isFormCorrect) {
            // 設定錯誤狀態
            setCheckoutStatus("ERROR");
        } else {
            // 設定處理中狀態
            setCheckoutStatus("PENDING");

            try {
                // 呼叫 placeOrder 方法並提交訂單
                const orders = await placeOrder({
                    name: formData.name,
                    address: formData.address,
                    phone: formData.phone,
                    email: formData.email,
                    ccNumber: formData.ccNumber,
                    ccExpiryMonth: formData.ccExpiryMonth,
                    ccExpiryYear: formData.ccExpiryYear,
                });

                if (orders) {
                    // 設定成功狀態並跳轉至確認頁面
                    setCheckoutStatus("OK");
                    navigate('/confirmation');
                } else {
                    // 訂單失敗時的錯誤處理
                    console.log("Error placing order");
                    setCheckoutStatus("ERROR");
                }
            } catch (error) {
                // 捕捉異常並進行錯誤處理
                console.error("Error during order submission:", error);
                setCheckoutStatus("ERROR");
            }
        }
    }


    const handleContinueShopping = () => {
        const lastCategory = localStorage.getItem('lastSelectedCategory') || 'default-category';
        navigate(`/categories/${lastCategory}`);
    };

    if (cartQuantity === 0 && checkoutStatus !== "OK") {
        return (
            <section className="checkout-cart-table-view">
                <div className="checkout-page-body-empty">
                    <div className="empty-cart-message">
                        <p>Your cart is empty. Please add items to your cart to proceed with checkout.</p>
                        <button className="continue-shopping-btn" onClick={handleContinueShopping}>Continue Shopping</button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="checkout-cart-table-view">
            <div className="checkout-page-body">
                <div>
                    <form
                        className="checkout-form checkout"
                        onSubmit={(event) => submitOrder(event)}
                        method="post"
                    >
                        <div>
                            <label htmlFor="fname">Name</label>
                            <input
                                type="text"
                                size={20}
                                name="name"
                                id="fname"
                                value={formData.name}
                                onChange={handleInputChange}
                                style={{borderRadius: '8px', backgroundColor: "whitesmoke"}}
                            />
                        </div>
                        <> {nameError && <div className="error"> {nameError}</div>}</>

                        {/* Address input */}
                        <div>
                            <label htmlFor="address">Address</label>
                            <input
                                type="text"
                                size={20}
                                name="address"
                                id="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                style={{borderRadius: '8px', backgroundColor: "whitesmoke"}}
                            />
                        </div>
                        <> {addrError && <div className="error">{addrError}</div>}</>


                        {/* Phone input */}
                        <div>
                            <label htmlFor="phone">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                id="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                style={{borderRadius: '8px', backgroundColor: "whitesmoke"}}
                            />
                        </div>
                        <> {phoneError && <div className="error">{phoneError}</div>}</>


                        {/* Email input */}
                        <div>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                style={{borderRadius: '8px', backgroundColor: "whitesmoke"}}
                            />
                        </div>
                        <> {emailError && <div className="error">{emailError}</div>}</>


                        {/* Credit Card Number input */}
                        <div>
                            <label htmlFor="ccNumber">Credit Card Number</label>
                            <input
                                type="text"
                                name="ccNumber"
                                id="ccNumber"
                                value={formData.ccNumber}
                                onChange={handleInputChange}
                                style={{borderRadius: '8px', backgroundColor: "whitesmoke"}}
                            />
                        </div>
                        <> {CcNumberError && <div className="error">{CcNumberError}</div>}</>


                        <div>
                            <label htmlFor="ccExpiryMonth">Exp Date&nbsp;</label>
                            <select style={{color: 'black', borderRadius: '8px', backgroundColor: "whitesmoke"}}
                                    name="ccExpiryMonth"
                                    value={formData.ccExpiryMonth}
                                    onChange={handleInputChange}>
                                {months.map((month, i) => (
                                    <option key={i} value={i + 1}>
                                        {month}
                                    </option>
                                ))}
                            </select>

                            <label htmlFor="ccExpiryYear">&nbsp;&nbsp;Exp Year</label>
                            <select
                                style={{color: 'black', borderRadius: '8px', backgroundColor: "whitesmoke"}}
                                name="ccExpiryYear"
                                value={formData.ccExpiryYear}
                                onChange={handleInputChange}
                            >
                                {/* Example of generating future years (e.g., 2024, 2025, etc.) */}
                                {Array.from({length: 16}, (_, i) => 2024 + i).map(year => (
                                    <option key={year} value={year}>
                                        {year}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button type="submit" disabled={!isValidForm()}
                                className="complete-purchase-button">
                            Complete Purchase
                        </button>
                    </form>
                </div>

                <div>
                    {/*The following code displays different string based on the */}
                    {/*value of the checkoutStatus*/}
                    {/*Note the ternary operator*/}
                    {
                        checkoutStatus !== '' ?
                            <>
                                <section className="checkoutStatusBox">
                                    {(checkoutStatus === 'ERROR') ?
                                        <div style={{color: "#c21111", fontStyle: "italic"}}>
                                            Error: Please fix the problems above and try again.
                                        </div> : (checkoutStatus === 'PENDING' ?
                                            <div>
                                                Processing...
                                            </div> : (checkoutStatus === 'OK' ?
                                                <div>
                                                    Order placed...
                                                </div> :
                                                <div style={{color: "#c21111", fontStyle: "italic"}}>
                                                    An unexpected error occurred, please try again.
                                                </div>))}
                                </section>
                            </>
                            : <></>}
                </div>

                <div className="checkout-view">
                    <p>Subtotal: &nbsp;${cartTotalPrice}</p>
                    <p>Tax: &nbsp;${(parseFloat(cartTotalPrice) * 0.06).toFixed(2)}</p> {/* Example 10% tax */}
                    <p>Total: &nbsp;${(parseFloat(cartTotalPrice) * 1.06).toFixed(2)}</p> {/* Total with tax */}
                </div>
            </div>

            <div>
                {/*This displays the information about the items in the cart*/}
                <ul className="checkout-cart-info">
                    {
                        cart?.map((item, i) => (
                            <div className="checkout-cart-book-item" key={item.items.bookId}>
                                <div className="checkout-cart-book-image">
                                    <img src={getBookImageUrl(item.items)} alt="title"
                                         className="checkout-cart-info-img"
                                         width="20%"
                                         height="20%"
                                    />
                                </div>
                                <div className="checkout-cart-book-info">
                                    <div className="checkout-cart-book-title">{item.items.title}</div>
                                    <div className="checkout-cart-book-quantity">
                                        <button className="checkout-icon-button inc-button" onClick={() => {
                                            dispatch({
                                                type: CartTypes.REMOVE,
                                                book: item.items,
                                                id: item.items.bookId
                                            });
                                        }}>
                                            <i className="fas fa-plus-circle"><FontAwesomeIcon icon={faChevronLeft} style={{background: "none"}}/></i>
                                        </button>
                                        <button className="checkout-num-button">{item.quantity}</button>
                                        <button className="checkout-icon-button dec-button"
                                                onClick={() => {
                                                    dispatch({type: CartTypes.ADD, book: item.items, id: item.items.bookId});
                                                }}
                                        >
                                            <i className="fas fa-minus-circle"><FontAwesomeIcon
                                                icon={faChevronRight} style={{background: "none"}}/></i>
                                        </button>
                                    </div>
                                    <div className="checkout-cart-book-subtotal">
                                        ${(parseFloat(item.items.price.replace('$', '')) * item.quantity).toFixed(2)}
                                    </div>
                                </div>

                            </div>
                        ))}
                </ul>
            </div>
        </section>
    )
}

export default CheckoutPage;