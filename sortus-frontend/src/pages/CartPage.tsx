import { useContext, useEffect, useState } from "react";
import { ShoppingCart, Trash2, Leaf, Plus, Minus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../store";
import {
  clearMessage,
  decrementItem,
  fetchCart,
  incrementItem,
  removeProductFromCart,
} from "../features/cart/cartSlice";
import toast from "react-hot-toast";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface UserPropsContext {
  user: UserProps | null;
}

interface UserProps {
  _id: string;
}

function CartPage() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext) as UserPropsContext;
  const dispatch = useDispatch<AppDispatch>();
  const [showContent, setShowContent] = useState(false);
  const { productCartList, loading, message, error } = useSelector(
    (state: RootState) => state.cart
  );

  useEffect(() => {
    if (user?._id) {
      dispatch(fetchCart({ userId: user._id }));
    }
  }, [user?._id, dispatch]);

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch(clearMessage());
    }
    if (error) {
      toast.error(error);
    }
  }, [message, error, dispatch]);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        setShowContent(true);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [loading]);

  if (!user) {
    return <p className="text-center mt-10">Loading user data...</p>;
  }

  {
    loading && (
      <p className="text-center text-sm text-gray-500">Updating cart...</p>
    );
  }

  const handleIncrement = async (_id: string) => {
    if (!user?._id) return;

    const item = productCartList.find((i) => i.product._id === _id);
    if (item && item.quantity < 5) {
      await dispatch(
        incrementItem({ productId: _id, userId: user?._id })
      ).unwrap();
      dispatch(fetchCart({ userId: user._id }));
    } else {
      toast.error("Maximum quantity reached (5)");
    }
  };

  const handleDecrement = async (_id: string) => {
    if (!user?._id) return;

    const item = productCartList.find((i) => i.product._id === _id);
    if (item && item.quantity > 1) {
      await dispatch(
        decrementItem({ productId: _id, userId: user._id })
      ).unwrap();
      dispatch(fetchCart({ userId: user._id }));
    } else {
      toast.error("Minimum quantity is 1");
    }
  };

  const handleRemove = async (_id: string) => {
    if (!user?._id) return;

    await dispatch(
      removeProductFromCart({ productId: _id, userId: user._id })
    ).unwrap();
    dispatch(fetchCart({ userId: user._id }));
  };

  const totalPrice = productCartList?.reduce(
    (sum, item) => sum + item.product.points * item.quantity,
    0
  );

  const QuantityControls = ({
    quantity,
    onIncrement,
    onDecrement,
  }: {
    quantity: number;
    onIncrement: () => void;
    onDecrement: () => void;
  }) => (
    <div className="flex items-center gap-2 mt-2">
      <button
        className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full"
        onClick={onDecrement}
        disabled={quantity <= 1}
      >
        <Minus className="w-3 h-3" />
      </button>
      <span className="w-8 text-center text-sm font-medium">{quantity}</span>
      <button
        className="w-7 h-7 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-full"
        onClick={onIncrement}
        disabled={quantity >= 5}
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );

  interface ImagesProps {
    name: string;
  }

  const CartItem = ({
    item,
  }: {
    item: {
      product: {
        _id: string;
        name: string;
        images: ImagesProps[];
        description: string;
        points: number;
      };
      quantity: number;
    };
  }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="w-full flex md:flex-row flex-col items-center gap-4">
        <div className="relative">
          <img
            onClick={() => navigate(`/product/view/${item.product._id}`)}
            src={item.product.images[0]?.name}
            alt={item.product.name}
            className="aspect-square cursor-pointer select-none md:w-48 md:h-40 object-cover rounded-md"
          />
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
            <Leaf className="w-3 h-3 text-green-600" />
          </div>
        </div>
        <div className="w-full h-full flex flex-col justify-between items-start">
          <div className="w-full">
            <h3 className="font-semibold text-gray-900 mb-1">
              {item.product.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              {item.product.description}
            </p>
            <div className="flex select-none items-center justify-between">
              <QuantityControls
                quantity={item.quantity}
                onIncrement={() => handleIncrement(item.product._id)}
                onDecrement={() => handleDecrement(item.product._id)}
              />
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                Eco-friendly
              </span>
            </div>
          </div>
          <div className="w-full md:text-right select-none flex flex-row mt-3 justify-between items-center">
            <p className="text-lg font-semibold text-gray-900 mb-2">
              {(item.product.points * item.quantity).toFixed(2)} pts
            </p>
            <button
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
              onClick={() => handleRemove(item.product._id)}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const CartHeader = () => (
    <div className="bg-white rounded-md border border-gray-300 p-6 select-none mb-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-green-100 rounded-lg">
          <ShoppingCart className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Your Cart</h1>
          <p className="text-sm text-gray-600">
            {productCartList.length} items selected
          </p>
        </div>
      </div>
    </div>
  );

  const handleCheckoutClick = () => {
    if (productCartList.length === 0) {
      toast("Cart is empty, please add products", {
        className: "text-red-600 font-medium",
      });
      return;
    }

    navigate("/checkout");
  };

  const CartSummary = () => (
    <div className="bg-white rounded-lg select-none border border-gray-200 p-6 top-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Order Summary
      </h2>
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({productCartList.length} items)</span>
          <span>{totalPrice.toFixed(2)} pts</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Delivery Fee</span>
          <span className="text-green-600">Free</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Processing Fee</span>
          <span>2.99 pts</span>
        </div>
        <div className="border-t pt-3">
          <div className="flex justify-between text-lg font-semibold text-gray-900">
            <span>Total</span>
            <span>
              {(productCartList.length !== 0 ? totalPrice + 2.99 : 0).toFixed(
                2
              )}{" "}
              pts
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={() => handleCheckoutClick()}
        className="w-full bg-emerald-600 text-white py-3 rounded-lg font-medium hover:bg-emerald-700 transition"
      >
        Proceed to Checkout
      </button>
    </div>
  );

  const EmptyCart = () => (
    <div className="bg-white rounded-lg select-none border border-gray-200 p-12 text-center">
      <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Your cart is empty
      </h3>
      <p className="text-gray-600 mb-6">
        Add some eco-friendly products to get started
      </p>
      <button
        onClick={() => navigate("/eco-store")}
        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
      >
        Continue Shopping
      </button>
    </div>
  );

  return (
    <div className="w-full min-h-screen">
      <div className="w-full mx-auto p-6">
        <div className="w-full h-full flex md:flex-row flex-col gap-4">
          <div className="w-full md:w-[70%]">
            <CartHeader />
            {loading || !showContent ? (
              <div className="w-full h-[300px] flex justify-center items-center">
                <p className="text-center text-lg text-gray-800">
                  Loading cart...
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {productCartList.length === 0 ? (
                  <EmptyCart />
                ) : (
                  productCartList.map((item) => (
                    <CartItem key={item.product._id} item={item} />
                  ))
                )}
              </div>
            )}
          </div>
          <div className="w-full md:w-[30%] flex flex-col gap-4">
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
