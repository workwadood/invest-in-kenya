import React from "react";
import { useParams } from "react-router-dom";
import { RegionsCardData } from "../../utils/Data";
import CountyHero from "../../components/user/county/CountyHero";
import CountySectionList from "../../components/user/county/CountySectionList";
import CountyLayout from "../../components/user/county/CountyLayout";

const CountyInfoPage = () => {
  const { regionId, countyName } = useParams();

  const region = RegionsCardData.find((r) => r.id === regionId);
  if (!region) {
    return <div className="p-8 text-center text-red-600">Region not found</div>;
  }

  const county = region.counties.find(
    (c) => c.name.toLowerCase() === countyName.toLowerCase()
  );
  if (!county) {
    return <div className="p-8 text-center text-red-600">County not found</div>;
  }

  return (
    <CountyLayout>
      <CountyHero county={county} />
      <CountySectionList sections={county.sections} />
    </CountyLayout>
  );
};

export default CountyInfoPage;
