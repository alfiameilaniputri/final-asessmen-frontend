import { useState } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";
import {
  Map,
  Building2,
  MapPin,
  ChevronDown,
  RotateCcw,
  LayoutDashboard,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";

type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};

type RegionData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

type Option = {
  id: number;
  name: string;
};

type DropdownProps = {
  label: string;
  icon: LucideIcon;
  name: "province" | "regency" | "district";
  value: number;
  options: Option[];
  disabled?: boolean;
  onChange: (value: string) => void;
};

export default function FilterPage() {
  const data = useLoaderData() as RegionData;
  const [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const selectedProvinceId = Number(searchParams.get("province")) || 0;
  const selectedRegencyId = Number(searchParams.get("regency")) || 0;
  const selectedDistrictId = Number(searchParams.get("district")) || 0;

  const filteredRegencies = data.regencies.filter(
    (r) => r.province_id === selectedProvinceId,
  );

  const filteredDistricts = data.districts.filter(
    (d) => d.regency_id === selectedRegencyId,
  );

  const selectedProvince = data.provinces.find(
    (p) => p.id === selectedProvinceId,
  );
  const selectedRegency = data.regencies.find(
    (r) => r.id === selectedRegencyId,
  );
  const selectedDistrict = data.districts.find(
    (d) => d.id === selectedDistrictId,
  );

  return (
    <div className="min-h-screen flex bg-[#f3f5f9]">
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/*sidebargit*/}
      <aside
        className={`
    fixed lg:static top-0 left-0 z-40
    h-screen lg:h-auto
    w-[85%] sm:w-[320px] lg:w-70px
    bg-white border-r border-gray-100
    p-5 sm:p-6 lg:p-8
    flex flex-col
    transition-transform duration-300
    ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
  `}
      >
        {/*responsive sidebar untuk mobile*/}
        <div className="flex justify-between items-center mb-10 lg:hidden">
          <h2 className="font-semibold text-gray-800">Filter</h2>
          <button onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-2xl bg-linear-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-semibold text-gray-800 tracking-tight">
            Frontend Assessment
          </h1>
        </div>

        <div className="space-y-6">
          <Dropdown
            label="PROVINSI"
            icon={Map}
            name="province"
            value={selectedProvinceId}
            options={data.provinces}
            onChange={(val) => {
              setSearchParams({ province: val });
              setIsOpen(false);
            }}
          />

          <Dropdown
            label="KOTA / KABUPATEN"
            icon={Building2}
            name="regency"
            value={selectedRegencyId}
            options={filteredRegencies}
            disabled={!selectedProvinceId}
            onChange={(val) => {
              setSearchParams({
                province: String(selectedProvinceId),
                regency: val,
              });
              setIsOpen(false);
            }}
          />

          <Dropdown
            label="KECAMATAN"
            icon={MapPin}
            name="district"
            value={selectedDistrictId}
            options={filteredDistricts}
            disabled={!selectedRegencyId}
            onChange={(val) => {
              setSearchParams({
                province: String(selectedProvinceId),
                regency: String(selectedRegencyId),
                district: val,
              });
              setIsOpen(false);
            }}
          />

          <button
            onClick={() => {
              setSearchParams({});
              setIsOpen(false);
            }}
            className="mt-6 w-full flex items-center justify-center gap-2 rounded-2xl border border-blue-500 py-3 text-sm font-medium text-blue-500 hover:bg-blue-50 transition"
          >
            <RotateCcw size={16} />
            RESET
          </button>
        </div>
      </aside>

      {/*right side bagian konten utama*/}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="sticky top-0 h-14 bg-white/80 backdrop-blur border-b border-gray-100 flex items-center px-4 sm:px-8 lg:px-12 z-20">
          <button className="lg:hidden mr-4" onClick={() => setIsOpen(true)}>
            <Menu size={20} />
          </button>

          <nav className="breadcrumb text-xs tracking-wide flex items-center gap-2 font-medium">
            <button
              onClick={() => setSearchParams({})}
              className={`transition-colors ${
                !selectedProvince
                  ? "text-blue-500"
                  : "text-gray-400 hover:text-blue-500"
              }`}
            >
              Indonesia
            </button>

            {selectedProvince && (
              <>
                <span className="text-gray-300">›</span>
                <button
                  onClick={() =>
                    setSearchParams({ province: String(selectedProvinceId) })
                  }
                  className={`transition-colors ${
                    !selectedRegency
                      ? "text-blue-500"
                      : "text-gray-400 hover:text-blue-500"
                  }`}
                >
                  {selectedProvince.name}
                </button>
              </>
            )}

            {selectedRegency && (
              <>
                <span className="text-gray-300">›</span>
                <button
                  onClick={() =>
                    setSearchParams({
                      province: String(selectedProvinceId),
                      regency: String(selectedRegencyId),
                    })
                  }
                  className={`transition-colors ${
                    !selectedDistrict
                      ? "text-blue-500"
                      : "text-gray-400 hover:text-blue-500"
                  }`}
                >
                  {selectedRegency.name}
                </button>
              </>
            )}

            {selectedDistrict && (
              <>
                <span className="text-gray-300">›</span>
                <span className="text-blue-500 font-medium">
                  {selectedDistrict.name}
                </span>
              </>
            )}
          </nav>
        </header>

        {/*content*/}
        <main className="flex-1 flex items-center justify-center px-6 sm:px-12 py-12 bg-linear-to-b from-[#f3f5f9] to-white">
          <div className="text-center space-y-8">
            {selectedProvince && (
              <SectionTitle
                label="PROVINSI"
                title={selectedProvince.name}
                size="text-4xl sm:text-5xl lg:text-6xl"
              />
            )}

            {selectedRegency && <ArrowDivider />}

            {selectedRegency && (
              <SectionTitle
                label="KOTA / KABUPATEN"
                title={selectedRegency.name}
                size="text-3xl sm:text-4xl lg:text-5xl"
              />
            )}

            {selectedDistrict && <ArrowDivider />}

            {selectedDistrict && (
              <SectionTitle
                label="KECAMATAN"
                title={selectedDistrict.name}
                size="text-2xl sm:text-3xl lg:text-4xl"
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

/* Component */

function Dropdown({
  label,
  icon: Icon,
  name,
  value,
  options,
  disabled,
  onChange,
}: DropdownProps) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] tracking-[0.3em] text-gray-400 font-semibold">
        {label}
      </p>

      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />

        <select
          name={name}
          value={value || ""}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none w-full rounded-2xl border border-gray-200 bg-gray-50 pl-10 pr-8 py-3 text-sm text-gray-700 shadow-sm hover:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-400 focus:outline-none transition-all duration-200 disabled:bg-gray-100"
        >
          <option value="">Pilih</option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.name}
            </option>
          ))}
        </select>

        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
      </div>
    </div>
  );
}

function SectionTitle({
  label,
  title,
  size,
}: {
  label: string;
  title: string;
  size: string;
}) {
  return (
    <div>
      <p className="text-[11px] tracking-[0.35em] text-blue-400 mb-4 font-semibold">
        {label}
      </p>
      <h1 className={`${size} font-extrabold text-gray-900 tracking-tight`}>
        {title}
      </h1>
    </div>
  );
}

function ArrowDivider() {
  return <div className="text-gray-300 text-2xl animate-pulse">↓</div>;
}
