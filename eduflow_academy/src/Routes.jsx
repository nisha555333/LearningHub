import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
// Add your imports here
import HomepageLearningPlatformHub from "pages/homepage-learning-platform-hub";
import CommunityCampusSocialLearningHub from "pages/community-campus-social-learning-hub";
import PersonalDashboardLearningCommandCenter from "pages/personal-dashboard-learning-command-center";
import CourseCatalogDiscoveryEngine from "pages/course-catalog-discovery-engine";
import InteractiveClassroomLearningStudio from "pages/interactive-classroom-learning-studio";
import NotFound from "pages/NotFound";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your routes here */}
        <Route path="/" element={<HomepageLearningPlatformHub />} />
        <Route path="/homepage-learning-platform-hub" element={<HomepageLearningPlatformHub />} />
        <Route path="/community-campus-social-learning-hub" element={<CommunityCampusSocialLearningHub />} />
        <Route path="/personal-dashboard-learning-command-center" element={<PersonalDashboardLearningCommandCenter />} />
        <Route path="/course-catalog-discovery-engine" element={<CourseCatalogDiscoveryEngine />} />
        <Route path="/interactive-classroom-learning-studio" element={<InteractiveClassroomLearningStudio />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;