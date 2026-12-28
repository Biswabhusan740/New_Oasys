import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { leadershipManagement, aboutPage } from "../store/website/websiteThunk";
import LeadershipPage from "../components/about/leadershipmanagement/editorial/LeadershipPage";
import { leaderFromCms, buildContent } from "../components/about/leadershipmanagement/editorial/leadership.data";

/**
 * Leadership — "The Human Architecture". Fed by the CMS leadershipGallery
 * (real names, designations and photographs). Categories come from
 * leadership.data.js (founders by name, executive/management by designation,
 * or a `category` field when the CMS provides one).
 */
const LeaderShipManagement = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(leadershipManagement());
    dispatch(aboutPage());
  }, [dispatch]);

  const gallery = useSelector((s) => s?.website?.leadershipContentState?.data?.leadershipGallery);

  const lead = useSelector((s) => s?.website?.leadershipContentState?.data);
  const about = useSelector((s) => s?.website?.aboutContentState?.data);
  const content = useMemo(() => buildContent(about, lead), [about, lead]);

  const leaders = useMemo(
    () =>
      (gallery?.components || [])
        .filter((c) => c && c.status !== 0 && c.name)
        .map((c, i) => leaderFromCms(c, i)),
    [gallery]
  );

  return <LeadershipPage leaders={leaders} loaded={Boolean(gallery)} content={content} />;
};

export default LeaderShipManagement;
