import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ProductDetail = () => {
  const { product_id } = useParams();

  const [productDetail, setProductDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedNotification, setAddedNotification] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const fetchProductDataById = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`https://dummyjson.com/products/${product_id}`);
      if (!res.ok) {
        throw new Error(`Failed to load product (Status: ${res.status})`);
      }
      const data = await res.json();
      setProductDetail(data);
      if (data.images && data.images.length > 0) {
        setSelectedImage(data.images[0]);
      } else if (data.thumbnail) {
        setSelectedImage(data.thumbnail);
      }
      setQuantity(data.minimumOrderQuantity || 1);
    } catch (err) {
      console.error("Error fetching product:", err);
      setError(err.message || "Failed to fetch product details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (product_id) {
      fetchProductDataById();
    }
  }, [product_id]);

  const handleAddToCart = () => {
    setAddedNotification(true);
    setTimeout(() => setAddedNotification(false), 3000);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2500);
    }
  };

  const originalPrice =
    productDetail?.price && productDetail?.discountPercentage
      ? (
          productDetail.price /
          (1 - productDetail.discountPercentage / 100)
        ).toFixed(2)
      : null;

  const savingsAmount =
    originalPrice && productDetail?.price
      ? (Number(originalPrice) - productDetail.price).toFixed(2)
      : null;

  const renderStars = (rating = 0) => {
    const rounded = Math.round(rating * 2) / 2;
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-5 h-5 ${
              star <= rounded
                ? "text-yellow-400 fill-yellow-400"
                : star - 0.5 === rounded
                ? "text-yellow-400 fill-yellow-300"
                : "text-gray-300 dark:text-gray-600"
            }`}
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 22 20"
          >
            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
          </svg>
        ))}
      </div>
    );
  };

  // Loading skeleton state
  if (loading) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 py-10 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="max-w-7xl mx-auto animate-pulse">
          {/* Breadcrumb Skeleton */}
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-8"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Gallery Skeleton */}
            <div className="lg:col-span-6 space-y-4">
              <div className="h-96 sm:h-[480px] bg-gray-200 dark:bg-gray-700 rounded-2xl w-full"></div>
              <div className="flex gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-20 w-20 bg-gray-200 dark:bg-gray-700 rounded-xl"
                  ></div>
                ))}
              </div>
            </div>

            {/* Info Skeleton */}
            <div className="lg:col-span-6 space-y-6">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-28"></div>
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-48"></div>
              <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-40"></div>
              <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-14 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
                <div className="h-14 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
              </div>
              <div className="h-14 bg-gray-200 dark:bg-gray-700 rounded-xl w-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !productDetail) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 py-16 px-4 min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full text-center bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
            <svg
              className="w-10 h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Product Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {error || "We couldn't retrieve the details for this product ID."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={fetchProductDataById}
              className="px-5 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium text-sm transition shadow-sm"
            >
              Try Again
            </button>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-medium text-sm transition"
            >
              Back to Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const allImages =
    productDetail.images && productDetail.images.length > 0
      ? productDetail.images
      : productDetail.thumbnail
      ? [productDetail.thumbnail]
      : [];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-200">
      {/* Feedback Toasts */}
      {addedNotification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 text-white px-5 py-3.5 rounded-xl shadow-2xl animate-bounce">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <div>
            <p className="font-semibold text-sm">Added to Cart!</p>
            <p className="text-xs text-emerald-100">
              {quantity} item{quantity > 1 ? "s" : ""} added to your bag.
            </p>
          </div>
        </div>
      )}

      {copiedNotification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2.5 rounded-lg shadow-xl text-sm font-medium">
          <svg
            className="w-4 h-4 text-emerald-400 dark:text-emerald-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
          </svg>
          Link copied to clipboard!
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb Navigation */}
        <nav
          className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8"
          aria-label="Breadcrumb"
        >
          <Link
            to="/"
            className="inline-flex items-center hover:text-primary-600 dark:hover:text-primary-400 font-medium transition"
          >
            <svg
              className="w-4 h-4 mr-1.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            Home
          </Link>
          <span>/</span>
          <Link
            to="/"
            className="hover:text-primary-600 dark:hover:text-primary-400 capitalize transition"
          >
            {productDetail.category || "Products"}
          </Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-white font-semibold truncate max-w-xs sm:max-w-md">
            {productDetail.title}
          </span>
        </nav>

        {/* Product Showcase Section */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-200/80 dark:border-gray-700/80 p-6 sm:p-8 lg:p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column: Image Gallery */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              {/* Main Feature Image Container */}
              <div className="relative w-full aspect-square bg-gradient-to-b from-gray-100/80 to-gray-50 dark:from-gray-700/50 dark:to-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 flex items-center justify-center group">
                <img
                  src={selectedImage || productDetail.thumbnail}
                  alt={productDetail.title}
                  className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />

                {/* Floating Badges Top-Left */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {productDetail.discountPercentage && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-600 text-white shadow-md">
                      -{Math.round(productDetail.discountPercentage)}% OFF
                    </span>
                  )}
                  {productDetail.availabilityStatus && (
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-md ${
                        productDetail.stock > 10
                          ? "bg-emerald-500 text-white"
                          : productDetail.stock > 0
                          ? "bg-amber-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {productDetail.availabilityStatus}
                    </span>
                  )}
                </div>

                {/* Quick Actions Top-Right */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    title={
                      isWishlisted
                        ? "Remove from Wishlist"
                        : "Save to Wishlist"
                    }
                    className={`p-2.5 rounded-full backdrop-blur-md transition shadow-md ${
                      isWishlisted
                        ? "bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400"
                        : "bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:text-rose-600"
                    }`}
                  >
                    <svg
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>

                  <button
                    onClick={handleShare}
                    title="Share product"
                    className="p-2.5 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-md text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition shadow-md"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Thumbnails Gallery */}
              {allImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 bg-gray-100 dark:bg-gray-700/50 p-1.5 transition-all ${
                        selectedImage === img
                          ? "border-primary-600 dark:border-primary-500 shadow-md ring-2 ring-primary-500/20"
                          : "border-gray-200 dark:border-gray-700 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Product Info & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Brand & Tags Header */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {productDetail.brand && (
                    <span className="px-3 py-1 rounded-md text-xs font-semibold tracking-wider uppercase bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 border border-primary-200 dark:border-primary-800/50">
                      {productDetail.brand}
                    </span>
                  )}
                  <span className="px-3 py-1 rounded-md text-xs font-medium capitalize bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                    {productDetail.category}
                  </span>
                  {productDetail.sku && (
                    <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto font-mono">
                      SKU: {productDetail.sku}
                    </span>
                  )}
                </div>

                {/* Product Title */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-snug mb-3">
                  {productDetail.title}
                </h1>

                {/* Rating & Reviews Summary */}
                <div className="flex flex-wrap items-center gap-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700/60">
                  <div className="flex items-center gap-2">
                    {renderStars(productDetail.rating)}
                    <span className="font-bold text-gray-900 dark:text-white text-sm">
                      {productDetail.rating?.toFixed(2) || "4.5"}
                    </span>
                  </div>
                  <span className="text-gray-300 dark:text-gray-600">|</span>
                  <a
                    href="#reviews-section"
                    onClick={() => setActiveTab("reviews")}
                    className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
                  >
                    <span>
                      {productDetail.reviews?.length || 0} Customer Reviews
                    </span>
                  </a>
                  <span className="text-gray-300 dark:text-gray-600">|</span>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verified Genuine Product
                  </span>
                </div>

                {/* Pricing Box */}
                <div className="bg-gray-50/70 dark:bg-gray-900/50 p-5 rounded-2xl border border-gray-200/60 dark:border-gray-700/60 mb-6">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                      ${productDetail.price}
                    </span>
                    {originalPrice && (
                      <span className="text-lg text-gray-400 dark:text-gray-500 line-through">
                        ${originalPrice}
                      </span>
                    )}
                    {savingsAmount && (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                        Save ${savingsAmount} ({productDetail.discountPercentage}%)
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Taxes calculated at checkout • Fast & secure shipping
                  </p>
                </div>

                {/* Short Description */}
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                  {productDetail.description}
                </p>

                {/* Highlights Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 mb-6">
                  {productDetail.shippingInformation && (
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700/50">
                      <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
                          />
                        </svg>
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Shipping</p>
                        <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                          {productDetail.shippingInformation}
                        </p>
                      </div>
                    </div>
                  )}

                  {productDetail.warrantyInformation && (
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700/50">
                      <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          />
                        </svg>
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Warranty</p>
                        <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                          {productDetail.warrantyInformation}
                        </p>
                      </div>
                    </div>
                  )}

                  {productDetail.returnPolicy && (
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700/50">
                      <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Return Policy</p>
                        <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                          {productDetail.returnPolicy}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700/50">
                    <div className="w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                      </svg>
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Stock Availability</p>
                      <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                        {productDetail.stock > 0
                          ? `${productDetail.stock} units available`
                          : "Out of Stock"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantity & Interactive Buttons */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-700/60">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-700/50">
                    <button
                      type="button"
                      disabled={quantity <= (productDetail.minimumOrderQuantity || 1)}
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      className="px-3.5 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-sm font-bold text-gray-900 dark:text-white min-w-[2.5rem] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      disabled={quantity >= productDetail.stock}
                      onClick={() =>
                        setQuantity((prev) =>
                          Math.min(productDetail.stock || 99, prev + 1)
                        )
                      }
                      className="px-3.5 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {productDetail.minimumOrderQuantity > 1 && (
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    * Minimum order quantity is {productDetail.minimumOrderQuantity} units
                  </p>
                )}

                {/* Primary CTA Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-semibold text-white bg-primary-600 hover:bg-primary-700 active:scale-[0.99] transition shadow-lg shadow-primary-500/25 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-800"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl font-semibold text-gray-900 dark:text-white bg-amber-400 hover:bg-amber-500 active:scale-[0.99] transition shadow-lg shadow-amber-400/20"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs & Specification Section */}
        <div id="reviews-section" className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-200/80 dark:border-gray-700/80 p-6 sm:p-8 lg:p-10 mb-12">
          {/* Tabs Navigation */}
          <div className="flex border-b border-gray-200 dark:border-gray-700 overflow-x-auto gap-4 sm:gap-8 pb-1 scrollbar-thin">
            {[
              { id: "description", label: "Description" },
              { id: "specifications", label: "Specifications & Details" },
              {
                id: "reviews",
                label: `Reviews (${productDetail.reviews?.length || 0})`,
              },
              { id: "shipping", label: "Shipping & Support" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 px-2 font-bold text-sm sm:text-base whitespace-nowrap transition-all border-b-2 -mb-[2px] ${
                  activeTab === tab.id
                    ? "border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400"
                    : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          <div className="pt-8">
            {/* Tab 1: Description */}
            {activeTab === "description" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    Product Overview
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                    {productDetail.description}
                  </p>
                </div>

                {productDetail.tags && productDetail.tags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Tags & Categories:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {productDetail.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {productDetail.meta && (
                  <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex flex-wrap items-center gap-6 text-xs text-gray-500 dark:text-gray-400">
                    {productDetail.meta.barcode && (
                      <p>
                        <strong className="text-gray-700 dark:text-gray-300">
                          Barcode:
                        </strong>{" "}
                        {productDetail.meta.barcode}
                      </p>
                    )}
                    {productDetail.meta.createdAt && (
                      <p>
                        <strong className="text-gray-700 dark:text-gray-300">
                          Added:
                        </strong>{" "}
                        {new Date(productDetail.meta.createdAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Specifications */}
            {activeTab === "specifications" && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Technical Specifications
                </h3>
                <div className="overflow-hidden border border-gray-200 dark:border-gray-700 rounded-2xl">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      <tr className="bg-gray-50/50 dark:bg-gray-800">
                        <td className="px-6 py-3.5 font-medium text-gray-500 dark:text-gray-400 w-1/3">
                          Brand
                        </td>
                        <td className="px-6 py-3.5 font-semibold text-gray-900 dark:text-white">
                          {productDetail.brand || "Generic"}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-3.5 font-medium text-gray-500 dark:text-gray-400">
                          SKU
                        </td>
                        <td className="px-6 py-3.5 font-mono text-gray-900 dark:text-white">
                          {productDetail.sku || "N/A"}
                        </td>
                      </tr>
                      <tr className="bg-gray-50/50 dark:bg-gray-800">
                        <td className="px-6 py-3.5 font-medium text-gray-500 dark:text-gray-400">
                          Category
                        </td>
                        <td className="px-6 py-3.5 capitalize text-gray-900 dark:text-white">
                          {productDetail.category || "General"}
                        </td>
                      </tr>
                      {productDetail.weight !== undefined && (
                        <tr>
                          <td className="px-6 py-3.5 font-medium text-gray-500 dark:text-gray-400">
                            Weight
                          </td>
                          <td className="px-6 py-3.5 text-gray-900 dark:text-white">
                            {productDetail.weight} kg
                          </td>
                        </tr>
                      )}
                      {productDetail.dimensions && (
                        <tr className="bg-gray-50/50 dark:bg-gray-800">
                          <td className="px-6 py-3.5 font-medium text-gray-500 dark:text-gray-400">
                            Dimensions (W × H × D)
                          </td>
                          <td className="px-6 py-3.5 text-gray-900 dark:text-white">
                            {productDetail.dimensions.width} ×{" "}
                            {productDetail.dimensions.height} ×{" "}
                            {productDetail.dimensions.depth} cm
                          </td>
                        </tr>
                      )}
                      <tr>
                        <td className="px-6 py-3.5 font-medium text-gray-500 dark:text-gray-400">
                          Minimum Order Quantity
                        </td>
                        <td className="px-6 py-3.5 text-gray-900 dark:text-white">
                          {productDetail.minimumOrderQuantity || 1} units
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 3: Customer Reviews */}
            {activeTab === "reviews" && (
              <div className="space-y-8">
                {/* Review Overview Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 rounded-2xl bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-5">
                    <div className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white">
                      {productDetail.rating?.toFixed(1) || "5.0"}
                    </div>
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        {renderStars(productDetail.rating)}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                        Based on {productDetail.reviews?.length || 0} reviews
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert("Review submission opens soon!")}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition shadow-sm"
                  >
                    Write a Review
                  </button>
                </div>

                {/* Reviews List */}
                {productDetail.reviews && productDetail.reviews.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {productDetail.reviews.map((rev, index) => (
                      <div
                        key={index}
                        className="p-5 rounded-2xl border border-gray-100 dark:border-gray-700/70 bg-white dark:bg-gray-800/80 shadow-sm flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/60 text-primary-700 dark:text-primary-300 flex items-center justify-center font-bold text-sm">
                                {rev.reviewerName?.charAt(0) || "U"}
                              </div>
                              <div>
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                                  {rev.reviewerName}
                                </h4>
                                <div className="flex items-center gap-1">
                                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center">
                                    ✓ Verified Purchase
                                  </span>
                                </div>
                              </div>
                            </div>
                            <span className="text-xs text-gray-400 dark:text-gray-500">
                              {rev.date
                                ? new Date(rev.date).toLocaleDateString()
                                : "Recent"}
                            </span>
                          </div>

                          <div className="mb-2">
                            {renderStars(rev.rating)}
                          </div>

                          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic">
                            "{rev.comment}"
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                    <p className="text-base font-medium">
                      No customer reviews yet.
                    </p>
                    <p className="text-xs">Be the first to review this product!</p>
                  </div>
                )}
              </div>
            )}

            {/* Tab 4: Shipping & Support */}
            {activeTab === "shipping" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-700/30">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                      />
                    </svg>
                  </div>
                  <h4 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                    Shipping & Delivery
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    {productDetail.shippingInformation ||
                      "Standard shipping available worldwide."}
                  </p>
                  <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1.5 list-disc list-inside">
                    <li>Real-time package tracking provided on dispatch</li>
                    <li>Dispatched in protective eco-friendly packaging</li>
                    <li>Doorstep delivery with contact-free option</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-700/30">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <h4 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                    Warranty & Returns
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    {productDetail.returnPolicy || "Standard return policy."} -{" "}
                    {productDetail.warrantyInformation || "Standard warranty."}
                  </p>
                  <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1.5 list-disc list-inside">
                    <li>Hassle-free replacement for defective items</li>
                    <li>24/7 dedicated customer care assistance</li>
                    <li>100% money-back guarantee for eligible items</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Back to Products CTA Banner */}
        <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200/80 dark:border-gray-700/80">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 transition"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Explore More Products
          </Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
