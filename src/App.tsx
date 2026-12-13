import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { readinessTracks } from "./content/tracks";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { QuickCheckPage } from "./pages/QuickCheckPage";
import { TrackOverviewPage } from "./pages/TrackOverviewPage";
import { TrackStepPage } from "./pages/TrackStepPage";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="quick-check" element={<QuickCheckPage />} />
        {readinessTracks.flatMap((track) => [
          <Route key={track.id} path={track.id} element={<TrackOverviewPage track={track} />} />,
          <Route
            key={`${track.id}-step`}
            path={`${track.id}/:stepId`}
            element={<TrackStepPage track={track} />}
          />,
        ])}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
