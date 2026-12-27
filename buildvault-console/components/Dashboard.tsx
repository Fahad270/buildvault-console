
"use client";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  Database,
  Search,
  Moon,
  Sun,
  Layers,
  Cpu,
  Package,
  Clock,
  GitBranch,
  Download,
  RefreshCw,
  Calendar,
  ArrowUpDown,
  ChevronDown,
  Copy,
} from "lucide-react";

const builds = [
  { app: "EC200", version: "1.2.0", branch: "main", date: "2026-12-27", time: "11:42 AM", user: "Om Thakur", size: "48.6 MB", initials: "OT", color: "bg-indigo-600" },
  { app: "EG800", version: "2.1.0", branch: "main", date: "2026-12-26", time: "06:20 PM", user: "Shivendra", size: "54.1 MB", initials: "SH", color: "bg-emerald-600" },
  { app: "Tracker", version: "3.0.4", branch: "release/v1.2", date: "2026-12-26", time: "02:15 PM", user: "Rohan Kulkarni", size: "29.8 MB", initials: "RK", color: "bg-blue-600" },
  { app: "EC200", version: "1.1.4", branch: "hotfix/auth-fix", date: "2026-12-25", time: "09:50 PM", user: "Ananya Desai", size: "48.2 MB", initials: "AD", color: "bg-purple-600" },
  { app: "EC200", version: "1.0.1", branch: "main", date: "2026-12-24", time: "05:30 PM", user: "Om Thakur", size: "47.9 MB", initials: "OT", color: "bg-indigo-600" },
  { app: "EG800", version: "2.0.5", branch: "staging", date: "2026-12-23", time: "04:12 PM", user: "Rohan Kulkarni", size: "53.4 MB", initials: "RK", color: "bg-blue-600" },
];

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [appFilter, setAppFilter] = useState("All Apps");
  const [dark, setDark] = useState(false);
  const [sortNewest, setSortNewest] = useState(true);
  const [refreshCount, setRefreshCount] = useState(0);

  const filteredBuilds = useMemo(() => {
    const result = builds.filter((build) => {
      const matchesApp =
        appFilter === "All Apps" || build.app === appFilter;

      const matchesSearch = [
        build.app,
        build.version,
        build.branch,
        build.user,
      ].some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      );

      return matchesApp && matchesSearch;
    });

    return sortNewest ? result : [...result].reverse();
  }, [search, appFilter, sortNewest]);

  const latest = builds[0];

  const cardClass = dark
    ? "border-gray-700 bg-gray-900 text-white"
    : "border-gray-200 bg-white text-gray-900";

  return (
    <main className={`min-h-screen ${dark ? "bg-gray-950 text-white" : "bg-slate-50 text-gray-900"}`}>

      {/* NAVBAR */}
      <header className={`border-b ${dark ? "border-gray-800 bg-gray-900" : "border-gray-200 bg-white"}`}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600 p-2 text-white">
              <Database size={22} />
            </div>

            <div>
              <h1 className="text-sm font-bold">BuildVault</h1>
              <p className="text-[10px] text-gray-500">Multi-App Build Portal</p>
            </div>

            <span className="rounded bg-amber-100 px-2 py-1 text-[9px] font-bold text-amber-700">
              DEV MODE
            </span>
          </div>

          <div className="hidden items-center gap-2 rounded-md border px-3 py-2 text-xs text-gray-500 md:flex">
            <span className="text-emerald-500">●</span>
            s3://prod-app-builds-ap-south-1
            <Copy size={13} />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              className="rounded-lg border p-2"
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div className="flex items-center gap-2 rounded-full border px-3 py-2 text-xs">
              <span className="rounded-full bg-amber-600 p-1 text-white">DA</span>
              Dev Admin
              <ChevronDown size={14} />
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-7xl px-5 py-8">

        <div className="mb-6">
          <h2 className="text-xl font-bold">Application Builds</h2>
          <p className="mt-1 text-xs text-gray-500">
            Manage, filter, and download builds for EC200, EG800, and Tracker from Amazon S3.
          </p>
        </div>

        {/* SUMMARY CARDS */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <SummaryCard
            title="TOTAL BUILDS"
            icon={<Layers size={18} />}
            value="14"
            description="of 14 shown"
            cardClass={cardClass}
          />

          <SummaryCard
            title="ACTIVE APPLICATIONS"
            icon={<Cpu size={18} />}
            value="3"
            description="EC200  EG800  Tracker"
            cardClass={cardClass}
          />

          <SummaryCard
            title="LATEST VERSION"
            icon={<Package size={18} />}
            value={`${latest.app} ${latest.version}`}
            description="LATEST"
            cardClass={cardClass}
          />

          <SummaryCard
            title="LAST PUSHED"
            icon={<Clock size={18} />}
            value={latest.date}
            description={`${latest.app} (${latest.branch})`}
            cardClass={cardClass}
          />

        </div>

        {/* FILTER BAR */}
        <div className={`mb-6 flex flex-wrap items-center gap-3 rounded-xl border p-4 ${cardClass}`}>

          <div className="flex flex-wrap gap-1">
            {["All Apps", "EC200", "EG800", "Tracker"].map((app) => (
              <button
                key={app}
                onClick={() => setAppFilter(app)}
                className={`rounded-lg px-3 py-2 text-xs ${
                  appFilter === app
                    ? "bg-indigo-600 text-white"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {app}
              </button>
            ))}
          </div>

          <select className="rounded-lg border bg-transparent px-3 py-2 text-xs">
            <option>All Branches</option>
            <option>main</option>
            <option>staging</option>
          </select>

          <div className="relative min-w-40 flex-1">
            <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search app, version, branch, or pushed by..."
              className="w-full rounded-lg border bg-transparent py-2 pl-9 pr-3 text-xs outline-none focus:border-indigo-500"
            />
          </div>

          <button
            onClick={() => setSortNewest(!sortNewest)}
            className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
          >
            <ArrowUpDown size={14} />
            {sortNewest ? "Newest First" : "Oldest First"}
          </button>

          <button
            onClick={() => {
              setSearch("");
              setAppFilter("All Apps");
              setRefreshCount((n) => n + 1);
            }}
            className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
          >
            <RefreshCw size={14} />
            Refresh
          </button>

        </div>

        {/* BUILD TABLE */}
        <div className={`overflow-x-auto rounded-xl border ${cardClass}`}>
          <table className="w-full min-w-[850px] text-left text-xs">

            <thead className={dark ? "bg-gray-800 text-gray-300" : "bg-slate-50 text-gray-500"}>
              <tr>
                {["APPLICATION NAME", "VERSION", "BRANCH", "DATE", "TIME", "PUSHED BY", "ACTION"].map((heading) => (
                  <th key={heading} className="px-5 py-4 font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredBuilds.map((build, index) => (
                <tr key={`${build.app}-${build.version}`} className="border-t border-gray-200 hover:bg-indigo-50/30">

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                        <Cpu size={17} />
                      </span>
                      <div>
                        <p className="font-semibold">{build.app}</p>
                        <p className="mt-1 text-[10px] text-gray-500">{build.size}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-md border bg-gray-50 px-2 py-1 font-mono">
                      {build.version}
                    </span>
                    {index === 0 && (
                      <span className="ml-2 rounded-full bg-emerald-50 px-2 py-1 text-[9px] text-emerald-700">
                        Latest
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <span className="flex w-fit items-center gap-1 rounded-full bg-slate-100 px-3 py-2 font-mono text-[10px] text-gray-600">
                      <GitBranch size={12} />
                      {build.branch}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-mono text-gray-500">{build.date}</td>
                  <td className="px-5 py-4 font-mono text-gray-500">{build.time} IST</td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2 py-2 text-[10px] text-white ${build.color}`}>
                        {build.initials}
                      </span>
                      <span className="font-semibold">{build.user}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      title="Demo download"
                      onClick={() => alert("Demo only: S3 download is not connected.")}
                      className="rounded-lg border p-2 hover:bg-gray-100"
                    >
                      <Download size={16} />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

          {filteredBuilds.length === 0 && (
            <p className="p-8 text-center text-sm text-gray-500">
              No matching builds found.
            </p>
          )}

        </div>

        <p className="mt-4 text-xs text-gray-500">
          Showing {filteredBuilds.length} of {builds.length} sample records. Refresh actions: {refreshCount}
        </p>

      </section>
    </main>
  );
}

function SummaryCard({
  title,
  icon,
  value,
  description,
  cardClass,
}: {
  title: string;
  icon: ReactNode;
  value: string;
  description: string;
  cardClass: string;
}) {
  return (
    <div className={`rounded-xl border p-5 shadow-sm ${cardClass}`}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[10px] font-semibold tracking-wider text-gray-500">
          {title}
        </p>
        <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
          {icon}
        </span>
      </div>

      <p className="text-xl font-bold">{value}</p>
      <p className="mt-1 text-[10px] text-gray-500">{description}</p>
    </div>
  );
}
