import { useEffect, useState } from "react";
import { Star, ShoppingCart, Heart, Share2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getProductById } from "../features/product/productSlice";
import { useParams } from "react-router-dom";
import { type AppDispatch, type RootState } from "../../src/store";

const CATEGORY_VALUES = [
  "Office Supplies",
  "Electronics",
  "Gifts",
  "Drinkware",
  "Stationery",
  "Bags",
  "Other",
] as const;

type Category = typeof CATEGORY_VALUES[number];

interface Features {
  name: string;
}
interface Images {
  name: string;
}
interface Tag {
  name: string;
}
interface Product {
  _id: string;
  name: string;
  description: string;
  images: Images[];
  price: number;
  points: number;
  stock: number;
  tags: Tag[];
  features: Features[];
  isHighlighted: boolean;
  category: Category | string;
}

function isValidCategory(value: unknown): value is Category {
  return typeof value === "string" && CATEGORY_VALUES.includes(value as Category);
}

function RatingStars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
      ))}
    </div>
  );
}

function TagList({ tags }: { tags: Tag[] }) {
  return (
    <div className="w-full flex flex-wrap justify-start items-center gap-2">
      {tags.map((tag, index) => (
        <p key={`${tag.name}-${index}`} className="bg-emerald-300 w-fit px-4 select-none text-gray-800 py-1 rounded-full">
          #{tag.name}
        </p>
      ))}
    </div>
  );
}

function QuantityPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center space-x-2">
      <label className="text-sm font-medium text-gray-700">Quantity:</label>
      <div className="flex items-center border border-gray-300 rounded-lg">
        <button onClick={() => onChange(Math.max(1, value - 1))} className="px-3 py-2 text-gray-600 hover:bg-gray-50">
          -
        </button>
        <span className="px-4 py-2 border-x border-gray-300">{value}</span>
        <button onClick={() => onChange(value + 1)} className="px-3 py-2 text-gray-600 hover:bg-gray-50">
          +
        </button>
      </div>
    </div>
  );
}

function ImageGallery({
  images,
  productName,
  selectedIndex,
  onSelect,
  isFavorited,
  onToggleFavorite,
}: {
  images: Images[];
  productName: string;
  selectedIndex: number;
  onSelect: (index: number) => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}) {
  const selected = images[selectedIndex]?.name ?? "";
  return (
    <>
      <div className="relative overflow-hidden rounded-md select-none">
        <img src={selected} alt={productName} className="w-full h-96 object-cover transition-transform duration-500 hover:scale-105" />
        <button
          onClick={onToggleFavorite}
          className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${isFavorited ? "bg-red-500 text-white" : "bg-white/80 text-gray-600 hover:bg-red-50 hover:text-red-500"
            }`}
        >
          <Heart className={`w-5 h-5 ${isFavorited ? "fill-current" : ""}`} />
        </button>
      </div>
      <div className="flex space-x-2 overflow-x-auto pb-2 select-none">
        {images.map((img, index) => (
          <button
            key={`${img.name}-${index}`}
            onClick={() => onSelect(index)}
            className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all duration-300 ${selectedIndex === index ? "border-blue-500 shadow-lg" : "border-gray-200 hover:border-gray-300"
              }`}
          >
            <img src={img.name} alt={`${productName} view ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </>
  );
}

function ProductDetail({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);
  const safeCategory: Category = isValidCategory(product.category) ? product.category : "Other";

  return (
    <div className="max-w-full mx-auto bg-transparent overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-8 md:p-8 p-3">
        <div className="space-y-4">
          <ImageGallery
            images={product.images}
            productName={product.name}
            selectedIndex={selectedImage}
            onSelect={(i) => setSelectedImage(Math.min(Math.max(i, 0), product.images.length - 1))}
            isFavorited={isFavorited}
            onToggleFavorite={() => setIsFavorited((v) => !v)}
          />
          <TagList tags={product.tags} />
        </div>

        <div className="space-y-6 select-none">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">Eco-Friendly</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">Best Seller</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full">{safeCategory}</span>
            </div>
            <h1 className="text-3xl font-semibold text-gray-800">{product.name}</h1>
            <div className="flex items-center space-x-2">
              <RatingStars />
              <span className="text-gray-600">(4.8) • 1,234 reviews</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-3 justify-start">
              <span className=" bg-emerald-500 px-2 py-1 rounded-lg text-white">Points</span>
              <span className="text-4xl font-bold text-gray-900">{product.points}</span>
            </div>
            <p className="text-green-600 font-medium">✓ In stock ({product.stock} available)</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">Key Features</h3>
            <div className="grid grid-cols-2 gap-2">
              {product.features.map((feature, index) => (
                <div key={`${feature.name}-${index}`} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">{feature.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <QuantityPicker value={quantity} onChange={setQuantity} />
            </div>

            <div className="flex md:flex-row flex-col space-x-2 justify-center items-center gap-2">
              <button className="md:w-1/2 w-full bg-emerald-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-emerald-600 transition-colors duration-300">
                Buy Now
              </button>
              <div className="w-full flex justify-start items-center gap-2">
                <button className="w-full flex border-2 border-emerald-600 text-gray-800 py-3 px-6 rounded-lg font-medium hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-colors duration-300 items-center justify-center space-x-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
                <button className="px-4 py-3 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors duration-300">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingView() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
        <p className="text-lg text-gray-600">Loading product details...</p>
      </div>
    </div>
  );
}

function ErrorView({ message }: { message: string }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="text-center text-red-600 text-lg">{message}</div>
    </div>
  );
}

function NotFoundView() {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-4">🔍</div>
      <h2 className="text-2xl font-semibold text-gray-800">Product Not Found</h2>
      <p className="text-gray-600">The product you're looking for doesn't exist.</p>
    </div>
  );
}

function ProductView() {
  const params = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { selectedProduct, loading, error } = useSelector((state: RootState) => state.product);
  const product = selectedProduct?.product as Product | undefined;

  useEffect(() => {
    if (params?.id) {
      dispatch(getProductById(params.id));
    }
  }, [params?.id, dispatch]);

  if (loading) return <LoadingView />;
  if (error) return <ErrorView message={error} />;

  return (
    <div className="min-h-screen w-full md:w-[90%] flex justify-center items-center md:py-4 md:px-4">
      <div className="md:container md:mx-auto">
        {product ? (
          <ProductDetail
            product={{
              ...product,
              category: isValidCategory(product.category) ? (product.category as Category) : "Other",
            }}
          />
        ) : (
          <NotFoundView />
        )}
      </div>
    </div>
  );
}

export default ProductView;
