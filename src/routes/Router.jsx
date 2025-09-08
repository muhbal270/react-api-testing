import { Route, Routes } from "react-router-dom";
import ProductPage from "../pages/ProductPage";
import UserPage from "../pages/UserPage";

const Router = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<ProductPage/>} />
                <Route path="/user" element={<UserPage/>} />
            </Routes>
        </>
    )
}

export default Router;