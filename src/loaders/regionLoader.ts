import type { LoaderFunctionArgs } from "react-router-dom";
import type { RegionData } from "../types";

export async function regionLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  let provinceId = url.searchParams.get("province");
  const regencyId = url.searchParams.get("regency");
  const districtId = url.searchParams.get("district");

  const response = await fetch("/data/indonesia_regions.json");
  const data = (await response.json()) as RegionData;

  const provinces = data.provinces;

  if (!provinceId && provinces.length > 0) {
    provinceId = provinces[0].id.toString();
  }

  const regencies = provinceId
    ? data.regencies.filter((r) => r.province_id === parseInt(provinceId))
    : [];
  const districts = regencyId
    ? data.districts.filter((d) => d.regency_id === parseInt(regencyId))
    : [];

  const selectedProvince = provinceId
    ? provinces.find((p) => p.id === parseInt(provinceId))
    : null;
  const selectedRegency = regencyId
    ? data.regencies.find((r) => r.id === parseInt(regencyId))
    : null;
  const selectedDistrict = districtId
    ? data.districts.find((d) => d.id === parseInt(districtId))
    : null;

  return {
    provinces,
    regencies,
    districts,
    selectedProvince,
    selectedRegency,
    selectedDistrict,
    filters: {
      province: provinceId,
      regency: regencyId,
      district: districtId,
    },
  };
}
