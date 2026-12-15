import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

import ProtectedRoutes from "./protectedRoute";
import NotFound from "../../shared/components/notFound";
import PageLoader from "../../shared/components/pageLoader";
const ShopLayout = lazy(() => import("../../features/shop/layouts/shopLayout"));
const SellerLayout = lazy(
  () => import("../../features/seller/layouts/sellerLayout"),
);
const AdminLayout = lazy(() => import("../../features/admin/layout/layout"));
const MyOrders = lazy(() => import("../../features/orders/pages/myOrders"));
const SellerOrders = lazy(
  () => import("../../features/seller/pages/sellerOrders"),
);
const PaymentSuccess = lazy(
  () => import("../../features/orders/pages/paymentSuccess"),
);
const PaymentCancelled = lazy(
  () => import("../../features/orders/pages/paymentCancelled"),
);
const Audit = lazy(() => import("../../features/admin/pages/audit"));
const CustomerProfile = lazy(() => import("../../features/shop/pages/profile"));
const AdminProfile = lazy(() => import("../../features/admin/pages/profile"));
const Chat = lazy(() => import("../../features/chat/pages/chat"));
const Activity = lazy(() => import("../../features/admin/pages/activity"));
const profile = lazy(() => import("../../features/seller/pages/profile"));
const CustomerManagement = lazy(
  () => import("../../features/admin/pages/customer"),
);
const SellerDetail = lazy(
  () => import("../../features/admin/pages/sellerDetail"),
);
const SellerManagement = lazy(
  () => import("../../features/admin/pages/seller"),
);
const OrderDetail = lazy(
  () => import("../../features/admin/pages/orderDetails"),
);
const OrdersFulfillment = lazy(
  () => import("../../features/admin/pages/orders"),
);
const ProductCatalog = lazy(() => import("../../features/admin/pages/product"));
const UpdateAdminProduct = lazy(
  () => import("../../features/admin/pages/updateProduct"),
);
const Login = lazy(() => import("../../features/auth/pages/login"));
const Register = lazy(() => import("../../features/auth/pages/register"));
const Verification = lazy(
  () => import("../../features/auth/pages/verification"),
);

const AdminDashboard = lazy(
  () => import("../../features/admin/pages/dashboard"),
);
const SellerDashboard = lazy(
  () => import("../../features/seller/pages/dashboard"),
);
const LandingPage = lazy(() => import("../../features/shop/pages/landingPage"));
const SellerProducts = lazy(
  () => import("../../features/seller/pages/products"),
);
const AddProduct = lazy(() => import("../../features/seller/pages/addProduct"));
const EditProduct = lazy(
  () => import("../../features/seller/pages/editProduct"),
);

const ProductDetail = lazy(
  () => import("../../features/shop/pages/productDetails"),
);
const ExplorePage = lazy(() => import("../../features/shop/pages/explorePage"));
const CartPage = lazy(() => import("../../features/cart/pages/cart"));
const NewOrder = lazy(() => import("../../features/orders/pages/newOrder"));

const renderPage = (Component) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);
const chatRoutes = [
  { path: "chat", element: renderPage(Chat) },
  { path: "chat/:id", element: renderPage(Chat) },
];

export const router = createBrowserRouter([
  {
    path: "/auth/login",
    element: renderPage(Login),
  },
  {
    path: "/auth/register",
    element: renderPage(Register),
  },
  {
    path: "/auth/verify-otp",
    element: renderPage(Verification),
  },
  {
    path: "/",
    element: renderPage(ShopLayout),
    children: [
      { index: true, element: renderPage(LandingPage) },
      { path: "cart", element: renderPage(CartPage) },
      { path: "shop", element: renderPage(ExplorePage) },
      { path: "shop/:id", element: renderPage(ProductDetail) },
      {
        path: "orders",
        element: <ProtectedRoutes allowedRoles={["customer"]} />,
        children: [
          { path: "new", element: renderPage(NewOrder) },
          { path: "myorders", element: renderPage(MyOrders) },
        ],
      },
      {
        path: "payment",
        element: <ProtectedRoutes allowedRoles={["customer"]} />,
        children: [
          { path: "success", element: renderPage(PaymentSuccess) },
          { path: "cancelled", element: renderPage(PaymentCancelled) },
        ],
      },
      {
        path: "profile",
        element: <ProtectedRoutes allowedRoles={["customer"]} />,
        children: [{ index: true, element: renderPage(CustomerProfile) }],
      },
      {
        path: "chat",
        element: (
          <ProtectedRoutes allowedRoles={["admin", "seller", "customer"]} />
        ),
        children: [
          { index: true, element: renderPage(Chat) },
          { path: ":id", element: renderPage(Chat) },
        ],
      },
    ],
  },
  {
    path: "/seller",
    element: (
      <ProtectedRoutes allowedRoles={["seller"]}>
        {renderPage(SellerLayout)}
      </ProtectedRoutes>
    ),
    children: [
      {
        path: "dashboard",
        element: renderPage(SellerDashboard),
      },
      {
        path: "products",
        element: renderPage(SellerProducts),
      },
      {
        path: "products/new",
        element: renderPage(AddProduct),
      },
      {
        path: "products/edit/:productId",
        element: renderPage(EditProduct),
      },
      {
        path: "activity",
        element: renderPage(Activity),
      },
      {
        path: "orders",
        element: renderPage(SellerOrders),
      },
      {
        path: "profile",
        element: renderPage(profile),
      },
      ...chatRoutes,
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoutes allowedRoles={["admin"]}>
        {renderPage(AdminLayout)}
      </ProtectedRoutes>
    ),
    children: [
      {
        path: "dashboard",
        element: renderPage(AdminDashboard),
      },
      {
        path: "products",
        element: renderPage(ProductCatalog),
      },
      {
        path: "products/:productId/edit",
        element: renderPage(UpdateAdminProduct),
      },
      {
        path: "orders",
        element: renderPage(OrdersFulfillment),
      },
      {
        path: "orders/:orderId",
        element: renderPage(OrderDetail),
      },
      {
        path: "sellers",
        element: renderPage(SellerManagement),
      },
      {
        path: "sellers/:id",
        element: renderPage(SellerDetail),
      },
      {
        path: "customers",
        element: renderPage(CustomerManagement),
      },
      {
        path: "profile",
        element: renderPage(AdminProfile),
      },
      {
        path: "audit",
        element: renderPage(Audit),
      },
      {
        path: "activity",
        element: renderPage(Activity),
      },
      ...chatRoutes,
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

router.subscribe(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});
