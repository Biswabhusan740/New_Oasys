import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { leadershipManagement } from "../store/website/websiteThunk";
import LeadershipPage from "../components/about/leadershipmanagement/editorial/LeadershipPage";
import { leaderFromCms, founderPlaceholderBio } from "../components/about/leadershipmanagement/editorial/leadership.data";

/**
 * Leadership page — editorial experience fed by the CMS leadershipGallery
 * (real names, roles and photos). Placeholder data is only a fallback.
 */
const LeaderShipManagement = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(leadershipManagement());
  }, [dispatch]);

  const gallery = useSelector((s) => s?.website?.leadershipContentState?.data?.leadershipGallery);

  const groups = useMemo(() => {
    const items = (gallery?.components || [])
      .filter((c) => c && c.status !== 0 && c.name)
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
    if (!items.length) return undefined; // fall back to placeholder groups
    return [
      {
        id: "executive-management",
        title: gallery?.subtitle || "Executive & Management Team",
        members: items.map(leaderFromCms),
      },
    ];
  }, [gallery]);

  // Founders are picked from the CMS list by name; add the second founder here later.
  const founders = useMemo(() => {
    const pradeepta = (gallery?.components || []).find((c) => /pradeepta/i.test(c?.name || ""));
    return pradeepta ? [{ ...leaderFromCms(pradeepta), biography: founderPlaceholderBio }] : [];
  }, [gallery]);

  return <LeadershipPage groups={groups} founders={founders} />;
};

export default LeaderShipManagement;
