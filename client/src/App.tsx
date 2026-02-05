import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
import Home from './components/Home'
import CategoryBookList from './components/CategoryBookList';
import { CategoryContext } from './contexts/CategoryContext';  // 引入 CategoryProvider
import Cart from './components/Cart';  // 導入 Cart 頁面
import {
    BrowserRouter as Router,
    Routes,
    Route,
} from "react-router-dom";
import CheckoutPage from "./components/CheckoutPage";
import ConfirmationPage from "./components/ConfirmationPage"
import { OrderDetailsProvider } from './contexts/OrderDetailContext';

function App() {

    return (
        <OrderDetailsProvider>
            <Router basename={"ChiaYuBookstoreReactTransact"}>
                <CategoryContext>  {/* 包裝 App，使所有子組件能夠訪問分類數據 */}
                    <AppHeader />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/categories" element={<CategoryBookList />}>
                            <Route path=":name" element={<CategoryBookList />} />
                        </Route>
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<CheckoutPage />} />
                        <Route path="/confirmation" element={<ConfirmationPage />} />
                        <Route path="*" element={<div>Page Not Found</div>} />
                    </Routes>
                    <AppFooter />
                </CategoryContext>
            </Router>
        </OrderDetailsProvider>
    );
}

export default App;