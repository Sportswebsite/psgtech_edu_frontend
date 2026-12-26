// 
import React, { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe2,
  Link2,
  Search,
} from "lucide-react";

const UrlDirectory = ({ items = [] }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 15;

  // Support both single URL and multiple URL structures
  const getLinks = (item) => {
    if (Array.isArray(item.urls)) {
      return item.urls;
    }

    if (Array.isArray(item.url)) {
      return item.url.map((link) =>
        typeof link === "string"
          ? { label: "Visit", url: link }
          : link
      );
    }

    if (typeof item.url === "string" && item.url) {
      return [{ label: "Visit", url: item.url }];
    }

    return [];
  };

  const getTitle = (item) =>
    item.title ||
    getLinks(item)[0]?.url
      ?.replace(/^https?:\/\//i, "")
      .split(/[/?#]/)[0]
      .replace(/^www\./i, "") ||
    "Website resource";

  // Category list
  const categories = useMemo(
    () => [
      "All",
      ...new Set(items.map((item) => item.category).filter(Boolean)),
    ],
    [items]
  );

  // Search and category filtering
  const filteredItems = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return items.filter((item) => {
      const links = getLinks(item);

      const searchableContent = [
        item.title,
        item.description,
        item.category,
        ...links.flatMap((link) => [link.url, link.label]),
      ];

      const matchesSearch =
        !keyword ||
        searchableContent.some((value) =>
          String(value || "").toLowerCase().includes(keyword)
        );

      const matchesCategory =
        category === "All" || item.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [items, search, category]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / itemsPerPage)
  );

  const page = Math.min(currentPage, totalPages);
  const startIndex = (page - 1) * itemsPerPage;

  const currentItems = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const pageRange = (() => {
    const first = Math.max(1, Math.min(page - 2, totalPages - 4));

    return Array.from(
      { length: Math.min(5, totalPages) },
      (_, index) => first + index
    );
  })();

  return (
    <main className="min-h-screen bg-[#f4f7fa] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-[#d6e6f1] bg-gradient-to-br from-[#eaf4fa] via-white to-[#e4f0f7] px-6 py-8 text-[#103858] shadow-[0_12px_32px_rgba(16,56,88,0.08)] sm:px-9 sm:py-10">

          <div
            aria-hidden="true"
            className="absolute -right-10 -top-24 -z-10 h-72 w-72 rounded-full border border-[#287bb5]/10"
          />

          <div
            aria-hidden="true"
            className="absolute -right-2 -top-16 -z-10 h-56 w-56 rounded-full border border-[#287bb5]/10"
          />

          <div className="relative max-w-3xl">
            {/* <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#287bb5]">
              <Link2 size={15} />
              PSG Tech · Resource Centre
            </div> */}

            <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Website Directory
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Find college websites, academic portals and online services
              from one convenient location.
            </p>
          </div>

          <div className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-[#d6e6f1] bg-white/80 px-3.5 py-2 text-sm text-slate-600 shadow-sm">
            <Globe2 size={16} className="text-[#287bb5]" />

            <span>
              <strong className="font-semibold text-[#103858]">
                {filteredItems.length}
              </strong>{" "}
              {filteredItems.length === 1 ? "Resource" : "Resources"}
            </span>
          </div>
        </section>

        {/* Search and Filters */}
        <section aria-label="Filter directory" className="mt-6">

          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">

            <label className="relative block w-full sm:max-w-lg">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search websites, portals and services..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#287bb5] focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
            </label>

            <p className="text-sm text-slate-500" aria-live="polite">
              {filteredItems.length === 0
                ? "No matching resources"
                : `Showing ${startIndex + 1}–${Math.min(
                    startIndex + itemsPerPage,
                    filteredItems.length
                  )} of ${filteredItems.length}`}
            </p>
          </div>

          {/* Category Tabs */}
          <div
            className="mt-4 flex flex-wrap gap-2"
            aria-label="Filter by category"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setCurrentPage(1);
                }}
                aria-pressed={category === item}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  category === item
                    ? "bg-[#103858] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-[#103858]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Website Table */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-800">
                Available Websites
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                College websites, portals and online resources
              </p>
            </div>

            <Globe2 size={21} className="text-[#287bb5]" />
          </div>

          {currentItems.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left">

                <thead>
                  <tr className="bg-[#f1f6fa] text-xs font-bold uppercase tracking-wider text-slate-600">
                    <th className="w-16 px-5 py-4">S.No</th>
                    <th className="w-[22%] px-5 py-4">Website Name</th>
                    <th className="px-5 py-4">Description</th>
                    {/* <th className="w-[17%] px-5 py-4">Category</th> */}
                    <th className="w-[23%] px-5 py-4">Website Links</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {currentItems.map((item, index) => {
                    const links = getLinks(item);

                    return (
                      <tr
                        key={item.id ?? `${getTitle(item)}-${index}`}
                        className="transition-colors hover:bg-sky-50/60"
                      >
                        {/* Serial Number */}
                        <td className="px-5 py-4 text-sm font-medium text-slate-400">
                          {startIndex + index + 1}
                        </td>

                        {/* Website Name */}
                        <td className="px-5 py-4">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#17628f]">
                              <Globe2 size={17} />
                            </div>

                            <span className="text-sm font-semibold leading-5 text-slate-800">
                              {getTitle(item)}
                            </span>
                          </div>
                        </td>

                        {/* Description */}
                        <td className="px-5 py-4">
                          <p className="max-w-md text-sm leading-6 text-slate-500">
                            {item.description ||
                              "Visit this website for more information and services."}
                          </p>
                        </td>

                        {/* Category */}
                        {/* <td className="px-5 py-4">
                          <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-600">
                            {item.category || "General"}
                          </span>
                        </td> */}

                        {/* Website Links */}
                        <td className="px-5 py-4">
                          <div className="flex flex-col items-start gap-2">
                            {links.map((link, linkIndex) => (
                              <a
                                key={link.url || linkIndex}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex max-w-full items-center gap-1.5 text-sm font-semibold text-[#17628f] transition hover:text-[#103858] hover:underline"
                              >
                                <span className="break-all">
                                  {link.label || "Visit Website"}
                                </span>
                                <ExternalLink
                                  size={13}
                                  className="shrink-0"
                                />
                              </a>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <Globe2
                size={34}
                className="mx-auto mb-3 text-slate-300"
              />

              <h2 className="font-semibold text-slate-800">
                No websites found
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Try a different search term or category.
              </p>
            </div>
          )}
        </section>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Directory pages"
            className="mt-7 flex items-center justify-center gap-1.5 border-t border-slate-200 pt-5"
          >
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setCurrentPage(page - 1)}
              aria-label="Previous page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-200 hover:text-[#103858] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {pageRange.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setCurrentPage(pageNumber)}
                aria-current={page === pageNumber ? "page" : undefined}
                className={`h-9 min-w-9 rounded-lg px-2.5 text-sm font-semibold transition ${
                  page === pageNumber
                    ? "bg-[#103858] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-sky-200 hover:text-[#103858]"
                }`}
              >
                {pageNumber}
              </button>
            ))}

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setCurrentPage(page + 1)}
              aria-label="Next page"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-200 hover:text-[#103858] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>

            <span className="ml-2 hidden text-xs text-slate-500 sm:inline">
              Page {page} of {totalPages}
            </span>
          </nav>
        )}

      </div>
    </main>
  );
};

export default UrlDirectory;
