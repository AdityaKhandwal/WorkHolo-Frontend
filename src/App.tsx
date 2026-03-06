import AdminDashBoard from "./pages/featuresPages/AdminDashBoard";
import AuditLogs from "./pages/featuresPages/AuditLogs";
import BPOServicePage from "./pages/featuresPages/BPOServicePage";
import BlogApp from "./pages/Resources/Blog";
import Channels from "./pages/featuresPages/Channels";
import CreateOrganization from "./pages/featuresPages/CreateOrganization";
import CustomerService from "./pages/Resources/CustomerStories";
import CustomerServicePage from "./pages/solutionPages/CustomerServices";
import DataEncryption from "./pages/featuresPages/DataEncryption";
import DirectMessaging from "./pages/featuresPages/Messaging";
import DragAndDrop from "./pages/featuresPages/DragAndDrop";
import FileSharing from "./pages/featuresPages/FileSharing";
import FinancialServices from "./pages/solutionPages/FinancialServices";
import Footer from "./components/Footer";
import HealthAndLifeSciences from "./pages/solutionPages/HealthAndLifeSciences";
import Home from "./pages/Home";
import MakeResponsive from "./pages/featuresPages/Responsive";
import Manufacturing from "./pages/solutionPages/Manufacturing&AutoEnergy";
import MediaPreview from "./pages/featuresPages/MediaPreview";
import Mentions from "./pages/featuresPages/Mentions";
import MessageHistory from "./pages/featuresPages/MessageHistory";
import Navbar from "./components/Navbar";
import OrganizedTeam from "./pages/featuresPages/OrganizedTeam";
import RealTimeMessaging from "./pages/featuresPages/RealTimeMessaging";
import RecruitmentCalling from "./pages/solutionPages/HumanResources";
import ResourcesLibrary  from "./pages/Resources/ResourceLibrary";
import RetailPage from "./pages/solutionPages/Retail";
import RoleBasedAccess from "./pages/featuresPages/RoleBasedAccess";
import SSO from "./pages/featuresPages/SSO";
import Sales from "./pages/solutionPages/Sales";
import SmallBussinesses from "./pages/solutionPages/SmallBussinesses";
import TechnologyPage from "./pages/solutionPages/Technology";
import TwoFactorAuthPage from "./pages/featuresPages/TwoFactorAuth";
import UserManagemenet from "./pages/featuresPages/User-Management";
import WhatsNew from "./pages/Resources/WhatsNew";
import WorkHoloCertified from "./pages/Resources/WorkHoloCertified";
import WorkHoloMarketplace from "./pages/Resources/WorkHoloMarketPlace";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  useParams,
} from "react-router-dom";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Placeholder components for other pages
const PlaceholderPage = ({ title }: { title?: string }) => {
  const params = useParams();
  const displayTitle =
    title ||
    (params.page ? params.page.replace(/-/g, " ") : params.category || "Page");

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <h1 className="text-4xl font-bold text-gray-800 capitalize">
        {displayTitle}
      </h1>
    </div>
  );
};

export default function () {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/features"
              element={<PlaceholderPage title="Features" />}
            />
            <Route
              path="/solutions"
              element={<PlaceholderPage title="Solutions" />}
            />
            <Route
              path="/enterprise"
              element={<PlaceholderPage title="Enterprise" />}
            />
            <Route
              path="/resources"
              element={<PlaceholderPage title="Resources" />}
            />
            <Route
              path="/pricing"
              element={<PlaceholderPage title="Pricing" />}
            />
            <Route
              path="/signin"
              element={<PlaceholderPage title="Sign In" />}
            />
            <Route
              path="/demo"
              element={<PlaceholderPage title="Request a Demo" />}
            />
            <Route
              path="/signup"
              element={<PlaceholderPage title="Get Started" />}
            />
            <Route
              path="/bpo/industries/:industryId"
              element={<BPOServicePage />}
            />
            <Route path="/bpo/:serviceId" element={<BPOServicePage />} />
            <Route path="/:category/:page" element={<PlaceholderPage />} />
            <Route path="/features/channels" element={<Channels />} />
            <Route path="/features/messaging" element={<DirectMessaging />} />
            <Route path="/features/history" element={<MessageHistory />} />
            <Route path="/features/mentions" element={<Mentions />} />
            <Route
              path="/features/user-management"
              element={<UserManagemenet />}
            />
            <Route path="/features/rbac" element={<RoleBasedAccess />} />
            <Route path="/features/admin" element={<AdminDashBoard />} />
            <Route path="/features/file-sharing" element={<FileSharing />} />
            <Route path="/features/media-preview" element={<MediaPreview />} />
            <Route path="/features/drag-drop" element={<DragAndDrop />} />
            <Route
              path="/features/structured-comm"
              element={<OrganizedTeam />}
            />
            <Route
              path="/features/centralized"
              element={<CreateOrganization />}
            />
            <Route path="/features/mobile" element={<MakeResponsive />} />
            <Route path="/features/sso" element={<SSO />} />
            <Route path="/features/2fa" element={<TwoFactorAuthPage />} />
            <Route path="/features/encryption" element={<DataEncryption />} />
            <Route path="/features/audit-logs" element={<AuditLogs />} />
            <Route path="/features/real-time" element={<RealTimeMessaging />} />

            <Route
              path="/solutions/customer-service"
              element={<CustomerServicePage />}
            />
            <Route path="/solutions/sales" element={<Sales />} />
            <Route path="/solutions/hr" element={<RecruitmentCalling />} />
            <Route
              path="/solutions/manufacturing"
              element={<Manufacturing />}
            />
            <Route path="/solutions/technology" element={<TechnologyPage />} />
            <Route
              path="/solutions/small-business"
              element={<SmallBussinesses />}
            />
            <Route
              path="/solutions/financial-services"
              element={<FinancialServices />}
            />
            <Route path="/solutions/retail" element={<RetailPage />} />
            <Route
              path="/solutions/health"
              element={<HealthAndLifeSciences />}
            />

            <Route path="/resources/library" element={<ResourcesLibrary />} />
            <Route path="/resources/stories" element={<CustomerService />} />
            <Route path="/resources/blog" element={<BlogApp />} />
            <Route path="/resources/whats-new" element={<WhatsNew />} />
            <Route path="/resources/marketplace" element={<WorkHoloMarketplace />} />
            <Route path="/resources/certified" element={<WorkHoloCertified />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
