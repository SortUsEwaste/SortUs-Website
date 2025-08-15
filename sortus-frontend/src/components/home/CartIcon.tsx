import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import type { RootState, AppDispatch } from "../../store";
import { fetchCart } from "../../features/cart/cartSlice";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";

interface User {
     userId?: string;
     email?: string;
     role?: string; // This role is fetched from your database via the backend
     [key: string]: any;
}

interface AuthContextType {
     user: User | null;
     setUser: (user: User | null) => void;
     fetchUser: () => Promise<void>;
     setLoading: (loading: boolean) => void;
     loading: boolean;
     refreshLoginContext: () => Promise<void>;
}

interface UserPropsContext {
     user: UserProps | null;
}

interface UserProps {
     _id: string;
}

const CartIcon = () => {
     const navigate = useNavigate();
     const dispatch: AppDispatch = useDispatch();
     const { productCartList } = useSelector((state: RootState) => state.cart);
     const { user } = useContext(AuthContext) as UserPropsContext;

     useEffect(() => {
          if (user?._id) {
               dispatch(fetchCart({ userId: user._id }));
          }
     }, [dispatch, user]);

     const productCount = productCartList.length;

     return (
          <p
               onClick={() => navigate("/cart")}
               className="text-2xl cursor-pointer select-none hover:text-gray-700 text-emerald-700 relative"
          >
               <FiShoppingCart />
               {productCount > 0 && (
                    <span className="absolute -top-2 -right-2 text-[12px] h-[20px] w-[20px] flex justify-center items-center rounded-full bg-emerald-600 text-white">
                         {productCount}
                    </span>
               )}
          </p>
     );
};

export default CartIcon;