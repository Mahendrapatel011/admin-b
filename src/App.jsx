import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Layout from './layouts/Layout';
import Login from './pages/auth/Login';
import EmployeeList from './pages/employee/EmployeeList';
import LocationList from './pages/master/LocationList';
import FarmerList from './pages/farmer/FarmerList';
import FarmerTypeList from './pages/farmer/FarmerTypeList';
import FarmerProfile from './pages/farmer/FarmerProfile';
import MasterList from './pages/master/MasterList';
import ProductList from './pages/product/ProductList';
import ProductMetaList from './pages/product/ProductMetaList';
import ProductDashboard from './pages/product/ProductDashboard';
import VisitList from './pages/work/VisitList';
import VisitManager from './pages/work/VisitManager';
import DemoList from './pages/work/DemoList';
import DemoManager from './pages/work/DemoManager';
import RouteViewer from './pages/work/RouteViewer';
import DesignationList from './pages/employee/DesignationList';
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import FarmerOrderList from './pages/order/FarmerOrderList';
import SalesOrderList from './pages/order/SalesOrderList';
import AreaOrderList from './pages/order/AreaOrderList';
import OrderDashboard from './pages/order/OrderDashboard';
import ComplaintList from './pages/complaint/ComplaintList';
import ComplaintTypeList from './pages/complaint/ComplaintTypeList';
import IndividualEmployeeDashboard from './pages/employee/IndividualEmployeeDashboard';
import BrowseLeaves from './pages/employee/BrowseLeaves';
import EmployeeStockView from './pages/employee/EmployeeStockView';
import CreateOrder from './pages/order/CreateOrder';
import PaymentQRSettings from './pages/settings/PaymentQRSettings';
import PayrollSettings from './pages/settings/PayrollSettings';
import GodownList from './pages/godown/GodownList';
import IndividualGodownDashboard from './pages/godown/IndividualGodownDashboard';
import StockHistory from './pages/godown/StockHistory';
import ActivityLogs from './pages/godown/ActivityLogs';
import MainDashboard from './pages/dashboard/MainDashboard';
import GeneralSettings from './pages/settings/GeneralSettings';
import BannerSettings from './pages/settings/BannerSettings';
import NotificationSettings from './pages/settings/NotificationSettings';
import TeamSettings from './pages/settings/TeamSettings';
import TeamDetails from './pages/settings/TeamDetails';
import { useParams } from 'react-router-dom';

const FarmerProfileRoute = () => {
  const { id } = useParams();
  return <FarmerProfile key={id} />;
};

const IndividualEmployeeProfileRoute = () => {
  const { id } = useParams();
  return <IndividualEmployeeDashboard key={id} />;
};

import { LocationProvider } from './context/LocationContext';

function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={<MainDashboard />} />

          {/* Location */}
          <Route path="/location/state" element={<LocationList key="state" level="state" />} />
          <Route path="/location/district" element={<LocationList key="district" level="district" />} />
          <Route path="/location/tehsil" element={<LocationList key="tehsil" level="tehsil" />} />
          <Route path="/location/village" element={<LocationList key="village" level="village" />} />

          {/* Farmer Management */}
          <Route path="/farmer/list" element={<FarmerList />} />
          <Route path="/farmer/profile/:id" element={<FarmerProfileRoute />} />
          <Route path="/farmer/type" element={<FarmerTypeList />} />

          {/* Other Sections */}
          <Route path="/sales-officer" element={<EmployeeList role="Sales Officer" />} />
          <Route path="/area-manager" element={<EmployeeList role="Area Manager" />} />
          <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
          <Route path="/employee/profile" element={<IndividualEmployeeProfileRoute />} />
          <Route path="/employee/profile/:id" element={<IndividualEmployeeProfileRoute />} />
          <Route path="/employee/:id/stock" element={<EmployeeStockView />} />

          {/* Managers */}
          <Route path="/managers/list" element={<EmployeeList role="Manager" />} />
          <Route path="/managers/designation" element={<DesignationList />} />
          <Route path="/employee/leaves" element={<BrowseLeaves />} />

          <Route path="/sub-admin" element={<EmployeeList role="Sub-Admin" />} />

          {/* Products */}
          <Route path="/product/list" element={<ProductList />} />
          <Route path="/product/category" element={<ProductMetaList key="category" type="category" />} />
          <Route path="/product/sub-category" element={<ProductMetaList key="sub-category" type="sub-category" />} />
          <Route path="/product/sku" element={<ProductMetaList key="sku" type="sku" />} />
          <Route path="/product/schemas" element={<ProductMetaList key="schemas" type="schemas" />} />


          {/* Orders */}
          <Route path="/order/dashboard" element={<OrderDashboard />} />
          <Route path="/order/farmer" element={<FarmerOrderList />} />
          <Route path="/order/sales" element={<SalesOrderList />} />
          <Route path="/order/area" element={<AreaOrderList />} />
          <Route path="/order/create" element={<CreateOrder />} />

          {/* Complaints */}
          <Route path="/complaint/list" element={<ComplaintList />} />
          <Route path="/complaint/type" element={<ComplaintTypeList />} />

          {/* Master Data */}
          <Route path="/master/crop" element={<MasterList key="crop" type="crop" />} />
          <Route path="/master/technical" element={<MasterList key="technical" type="technical" />} />
          <Route path="/master/fungas" element={<MasterList key="fungas" type="fungas" />} />
          <Route path="/master/weeds" element={<MasterList key="weeds" type="weeds" />} />
          <Route path="/master/insect" element={<MasterList key="insect" type="insect" />} />

          {/* Work Management */}
          <Route path="/work/visit" element={<VisitList />} />
          <Route path="/work/visit/new" element={<VisitManager />} />
          <Route path="/work/demo" element={<DemoList />} />
          <Route path="/work/demo/new" element={<DemoManager />} />
          <Route path="/work/route-view" element={<RouteViewer />} />

          {/* Godown */}
          <Route path="/godown/list" element={<GodownList />} />
          <Route path="/godown/:id" element={<IndividualGodownDashboard />} />
          <Route path="/godown/:id/stock/:stockId" element={<StockHistory />} />
          <Route path="/godown/:id/activity" element={<ActivityLogs />} />
          <Route path="/godown/managers" element={<EmployeeList role="Godown Managers" />} />




          {/* Settings */}
          <Route path="/settings/general" element={<GeneralSettings />} />
          <Route path="/settings/banner" element={<BannerSettings />} />
          <Route path="/settings/notifications" element={<NotificationSettings />} />
          <Route path="/settings/payment-qr" element={<PaymentQRSettings />} />
          <Route path="/settings/policy" element={<PayrollSettings />} />
                    <Route path="/settings/team" element={<TeamSettings />} />
                    <Route path="/settings/team/:id" element={<TeamDetails />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </LocationProvider>
    </AuthProvider>
  );
}

export default App;
