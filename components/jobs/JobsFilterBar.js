"use client";

import { useCallback, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

function buildJobsListPath(pathname, { search, status, sort }) {
  const params = new URLSearchParams();
  const trimmed = search.trim();
  if (trimmed) params.set("search", trimmed);
  if (status && status !== "ALL") params.set("status", status);
  if (sort && sort !== "newest") params.set("sort", sort);
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

export default function JobsFilterBar({ initialSearch = "", initialStatus = "ALL", initialSort = "newest" }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [sort, setSort] = useState(initialSort);

  const navigate = useCallback(
    (next) => {
      const path = buildJobsListPath(pathname, next);
      startTransition(() => {
        router.push(path);
      });
    },
    [pathname, router]
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate({ search, status, sort });
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;
    setStatus(value);
    navigate({ search, status: value, sort });
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSort(value);
    navigate({ search, status, sort: value });
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1 space-y-1.5">
          <label htmlFor="jobs-search" className="block text-xs font-medium uppercase tracking-wide text-slate-500">
            Search
          </label>
          <Input
            id="jobs-search"
            name="search"
            type="search"
            placeholder="Company or role…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoComplete="off"
            disabled={isPending}
            aria-busy={isPending}
          />
        </div>
        <Button type="submit" disabled={isPending} className="w-full shrink-0 sm:w-auto">
          Search
        </Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="jobs-filter-status"
            className="block text-xs font-medium uppercase tracking-wide text-slate-500"
          >
            Status
          </label>
          <Select
            id="jobs-filter-status"
            value={status}
            onChange={handleStatusChange}
            disabled={isPending}
            aria-busy={isPending}
          >
            <option value="ALL">All statuses</option>
            <option value="APPLIED">Applied</option>
            <option value="INTERVIEW">Interview</option>
            <option value="REJECTED">Rejected</option>
            <option value="OFFER">Offer</option>
          </Select>
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="jobs-filter-sort"
            className="block text-xs font-medium uppercase tracking-wide text-slate-500"
          >
            Sort
          </label>
          <Select
            id="jobs-filter-sort"
            value={sort}
            onChange={handleSortChange}
            disabled={isPending}
            aria-busy={isPending}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="company-az">Company A–Z</option>
          </Select>
        </div>
      </div>
    </div>
  );
}
