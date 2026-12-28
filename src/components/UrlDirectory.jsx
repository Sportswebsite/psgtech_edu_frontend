
import React from "react";
import { ExternalLink, Globe2 } from "lucide-react";

const UrlDirectory = ({ items = [] }) => {

  const getLinks = (item) => {
    if (Array.isArray(item.urls)) return item.urls;

    if (Array.isArray(item.url)) {
      return item.url.map((link) =>
        typeof link === "string" ? { url: link } : link
      );
    }

    if (typeof item.url === "string" && item.url) {
      return [{ url: item.url }];
    }

    return [];
  };

  const categoryGroups = items.reduce((groups, item) => {
    const category = item.category || "";
    let group = groups.find((entry) => entry.category === category);

    if (!group) {
      group = { category, items: [] };
      groups.push(group);
    }

    group.items.push(item);
    return groups;
  }, []);

  return (
    <main className="min-h-screen bg-white px-5 py-10 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <header className="mb-10 mt-8 text-center">

          <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#287C9E]">
            <span className="h-[2px] w-8 bg-[#287C9E]" />
            Our Institution
            <span className="h-[2px] w-8 bg-[#287C9E]" />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-4xl">
            Web URLs and{" "}
            <span className="text-[#2563EB]">
              Online Portals
            </span>
          </h1>

          {/* <p className="mt-3 text-sm text-slate-500">
            Access institutional websites and online resources.
          </p> */}

        </header>

        {/* Directory Tables */}
        {items.length > 0 ? (
          <div className="space-y-8">
            {categoryGroups.map((group) => (
              <section
                key={group.category}
                aria-labelledby={`category-${group.category}`}
              >
                <h2
                  id={`category-${group.category}`}
                  className="mb-3 text-lg font-bold text-[#123B70]"
                >
                  {group.category}
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full min-w-[760px] border-collapse text-left">
                    <caption className="sr-only">
                      {group.category} website descriptions and URLs
                    </caption>
                    <thead>
                      <tr className="bg-[#123B70] text-xs font-bold uppercase tracking-wider text-white">
                        <th scope="col" className="w-[55%] px-5 py-4">Description</th>
                        <th scope="col" className="w-[45%] px-5 py-4">Website URL</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {group.items.map((item, index) => {
                        const links = getLinks(item);

                        return (
                          <tr
                            key={`${item.id ?? "resource"}-${index}`}
                            className="align-top transition-colors hover:bg-sky-50/60"
                          >
                            <td className="px-5 py-4 text-sm leading-6 text-slate-600">
                              {item.description ||
                                "Visit this website for more information and services."}
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex flex-col items-start gap-2">
                                {links.map((link, linkIndex) =>
                                  link.url ? (
                                    <a
                                      key={`${link.url}-${linkIndex}`}
                                      href={link.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Visit ${link.label || link.url}`}
                                      className="inline-flex max-w-full items-start gap-1.5 break-all text-sm font-medium leading-5 text-[#17628f] hover:text-[#123B70] hover:underline"
                                    >
                                      <span>{link.url}</span>
                                      <ExternalLink
                                        size={14}
                                        className="mt-0.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  ) : null
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <Globe2 size={32} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">
              No website resources available.
            </p>
          </div>
        )}

      </div>
    </main>
  );
};

export default UrlDirectory;
