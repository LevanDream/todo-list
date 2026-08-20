import { createBrowserRouter } from "react-router-dom";
import { ROUTES } from "./routes";
import Layout from "../layout/layout";
import HomePage from "../pages/home/homepage";
import ProductsPage from "../pages/products/productspage";
import CartPage from "../pages/cart/cartpage";
import ContactsPage from "../pages/contacts/contactspage";

export const router = createBrowserRouter([
    {
        path: ROUTES.HOME,
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: ROUTES.PRODUCTS,
                element: <ProductsPage />
            },
            {
                path: ROUTES.CART,
                element: <CartPage />
            },
            {
                path: ROUTES.CONTACTS,
                element: <ContactsPage />
            }
        ]
    }
]); 