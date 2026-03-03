import { useLoaderData, useNavigate, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { FaGlobeAsia, FaMap, FaBuilding, FaMapMarkerAlt } from "react-icons/fa";
import { IoChevronForward } from "react-icons/io5";
import { TbFilterX } from "react-icons/tb";
import type { LoaderData } from "./types";
import { FilterSelect } from "./components/FilterSelect";
import { RegionSection } from "./components/RegionSection";

function App() {
  const data = useLoaderData() as LoaderData;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (!searchParams.get("province") && data.provinces.length > 0) {
      const params = new URLSearchParams();
      params.set("province", data.provinces[0].id.toString());
      navigate(`/?${params.toString()}`, { replace: true });
    }
  }, [searchParams, data.provinces, navigate]);

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams();
    if (value) {
      params.set("province", value);
    }
    navigate(`/?${params.toString()}`, { replace: true });
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("regency", value);
      params.delete("district");
    } else {
      params.delete("regency");
      params.delete("district");
    }
    navigate(`/?${params.toString()}`, { replace: true });
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("district", value);
    } else {
      params.delete("district");
    }
    navigate(`/?${params.toString()}`, { replace: true });
  };

  const handleReset = () => {
    if (data.provinces.length > 0) {
      const params = new URLSearchParams();
      params.set("province", data.provinces[0].id.toString());
      navigate(`/?${params.toString()}`, { replace: true });
    }
  };

  const breadcrumbItems = ["Indonesia"];
  if (data.selectedProvince) {
    breadcrumbItems.push(data.selectedProvince.name);
  }
  if (data.selectedRegency) {
    breadcrumbItems.push(data.selectedRegency.name);
  }
  if (data.selectedDistrict) {
    breadcrumbItems.push(data.selectedDistrict.name);
  }

  return (
    <div className="min-h-screen bg-white flex">
      <aside className="w-72 border-r border-gray-200 min-h-screen p-6 shrink-0">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
            <FaGlobeAsia className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-lg font-semibold text-gray-900">
            Frontend Assessment
          </h1>
        </div>

        <div className="space-y-6">
          <h2 className="text-xs font-medium text-gray-400 uppercase tracking-wide">
            Filter Wilayah
          </h2>

          <FilterSelect
            label="Provinsi"
            name="province"
            value={data.filters.province || ""}
            onChange={handleProvinceChange}
            options={data.provinces}
            icon={FaMap}
          />

          <FilterSelect
            label="Kota/Kabupaten"
            name="regency"
            value={data.filters.regency || ""}
            onChange={handleRegencyChange}
            options={data.regencies}
            icon={FaBuilding}
            disabled={!data.filters.province}
            placeholder="Pilih Kota/Kabupaten"
          />

          <FilterSelect
            label="Kecamatan"
            name="district"
            value={data.filters.district || ""}
            onChange={handleDistrictChange}
            options={data.districts}
            icon={FaMapMarkerAlt}
            disabled={!data.filters.regency}
            placeholder="Pilih Kecamatan"
          />

          <button
            onClick={handleReset}
            className="w-full px-4 py-2.5 border border-blue-500 text-blue-500 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
          >
            <TbFilterX className="w-4 h-4" />
            RESET
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="border-b border-gray-200">
          <div className="px-12 py-4">
            <nav className="breadcrumb">
              <ol className="flex items-center gap-2 text-sm">
                {breadcrumbItems.map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    {index > 0 && (
                      <IoChevronForward className="w-3 h-3 text-gray-400" />
                    )}
                    <span
                      className={`${index === breadcrumbItems.length - 1 ? "text-blue-500 font-normal" : "text-gray-400 font-normal"}`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </header>

        <main className="flex-1 px-12 py-12">
          <div className="text-center space-y-16">
            {data.selectedProvince && (
              <RegionSection
                label="Provinsi"
                name={data.selectedProvince.name}
                size="large"
              />
            )}

            {data.selectedRegency && (
              <RegionSection
                label="Kota / Kabupaten"
                name={data.selectedRegency.name}
                size="medium"
              />
            )}

            {data.selectedDistrict && (
              <RegionSection
                label="Kecamatan"
                name={data.selectedDistrict.name}
                size="small"
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
