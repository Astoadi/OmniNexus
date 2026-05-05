import { lazy } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import MyCartPage from "./pages/Cart/myCart";
import MallManagementPage from "./pages/Mall/MallManagementPage";
import MyOrdersPage from "./pages/Order/MyOrders";
const CreateMallPage = lazy(() => import("./pages/Mall/CreateMall"));
const CustomerShopPage = lazy(() => import("./pages/Shop/CustomerShopPage"));
const MallLayout = lazy(() => import("./layout/MallOwnerLayout/MallLayout"));
const MyMalls = lazy(() => import("./pages/Mall/MyMalls"));
const MallDashboard = lazy(() => import("./pages/Mall/MallDashboard"));
const ShopShowcasePage = lazy(() => import("./pages/Shop/ShopShowCase"));
const RoleGuard = lazy(() => import("./components/AuthGuard/RoleGuard"));
const VisitProduct = lazy(() => import("./pages/product/VisitProduct"));
const CustomerLayout = lazy(
  () => import("./layout/CustomerLayout/CustomerLayout"),
);
const ShopLayout = lazy(() => import("./layout/ShopOwnerLayout/ShopLayout"));
const AllMalls = lazy(() => import("./pages/Mall/AllMalls"));
const MyShops = lazy(() => import("./pages/Shop/MyShops"));
const ShopDashboard = lazy(() => import("./pages/Shop/ShopDashboard"));
const VisitMall = lazy(() => import("./pages/Mall/VisitMall"));
const CreateShopPage = lazy(() => import("./pages/Shop/CreateShop"));
const ProfilePage = lazy(() => import("./pages/Profile/Profile"));

const Auth = lazy(() => import("./pages/Auth/auth"));
const AllProducts = lazy(() => import("./pages/product/AllProducts"));
const LandingPage = lazy(() => import("./pages/landing/LandingPage"));

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Customer Routes */}
          <Route
            element={<RoleGuard allowedRoles={["customer", "shop_owner"]} />}
          >
            {/* Setting customer layout */}
          </Route>
          <Route element={<CustomerLayout />}>
            <Route path="/product/all" element={<AllProducts />} />
            <Route path="/malls" element={<AllMalls />} />
            <Route path="/customer/:shopId" element={<CustomerShopPage />} />
            <Route path="/myCart" element={<MyCartPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
          </Route>

          {/* Shop Owner routes */}
          <Route element={<RoleGuard allowedRoles={["admin", "shop_owner"]} />}>
            <Route element={<ShopLayout />}>
              <Route path="/shop/myShops" element={<MyShops />} />
              <Route path="/shop/create" element={<CreateShopPage />} />
              <Route path="/shop/dashboard" element={<ShopDashboard />} />
              <Route
                path="/shop/myShops/:shopId"
                element={<ShopShowcasePage />}
              />
            </Route>
          </Route>

          {/* Mall owner routes */}
          <Route element={<RoleGuard allowedRoles={["admin", "mall_owner"]} />}>
            <Route element={<MallLayout />}>
              <Route path="/mall/dashboard" element={<MallDashboard />} />
              <Route path="/mall/myMalls" element={<MyMalls />} />
              <Route path="/mall/create" element={<CreateMallPage />} />
              <Route path="/mall/pendingRequest/:mallId" element={<MallManagementPage/>}/>
            </Route>
          </Route>

          <Route
            element={
              <RoleGuard
                allowedRoles={["admin", "shop_owner", "customer", "mall_owner"]}
              />
            }
          >
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/malls/:mallId" element={<VisitMall />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/product/:productId" element={<VisitProduct />} />
          {/* <Route /> */}
        </Routes>
      </Router>
    </>
  );
}

export default App;
