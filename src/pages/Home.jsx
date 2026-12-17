// Homepage container page combining all landing sections with unique page title and description.
import React from "react";
import PageHead from "../components/PageHead";
import HomeSections from "../components/Pages/Homepage/Home";
import { SITE } from "../content/site";

const HomePage = ({ onOpenBooking }) => {
  return (
    <>
      <PageHead
        title={`${SITE.hospitalName} | ${SITE.city} — Advanced Tertiary Care`}
        description={SITE.ui.footerSummary}
      />
      <HomeSections onOpenBooking={onOpenBooking} />
    </>
  );
};

export default HomePage;
