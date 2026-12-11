"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import { ArrowDown, ArrowUp, Pencil, Sparkles, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";
import {
  deleteTemplate,
  moveTemplate,
  toggleTemplateFeatured,
  toggleTemplatePublished,
} from "../_actions/templates";

export type TemplateRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  priceFrom: number | null;
  currency: string;
  techStack: string[];
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
};

type Props = {
  rows: TemplateRow[];
  total: number;
  page: number;
  pageSize: number;
  query: string;
  status: string;
  category: string;
  categories: string[];
};

export function TemplatesTable({
  rows,
  total,
  page,
  pageSize,
  query,
  status,
  category,
  categories,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [pending, startTransition] = useTransition();
  const [search, setSearch] = useState(query);

  useEffect(() => {
    setSearch(query);
  }, [query]);

  const setParam = useCallback(
    (key: string, value?: string, keepPage = false) => {
      const params = new URLSearchParams(searchParams?.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      if (!keepPage) params.set("page", "1");
      router.replace(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams],
  );

  const totalPages = Math.max(Math.ceil(total / pageSize), 1);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") setParam("q", search);
          }}
          onBlur={() => setParam("q", search)}
          placeholder="Search templates…"
          className="w-full sm:max-w-xs"
        />

        <Select value={category} onValueChange={(value) => setParam("category", value)}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {categories.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={(value) => setParam("status", value)}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="draft">Drafts</SelectItem>
          </SelectContent>
        </Select>

        <p className="text-sm text-muted-foreground sm:ml-auto">
          {total} template{total === 1 ? "" : "s"}
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table className="min-w-[720px]">
            <TableHeader>
              <TableRow>
                <TableHead>Template</TableHead>
                <TableHead>Price from</TableHead>
                <TableHead>Stack</TableHead>
                <TableHead>Published</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                    No templates match these filters.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <Link
                        href={`/admin/templates/${row.id}`}
                        className="font-medium text-foreground hover:text-blush-600"
                      >
                        {row.title}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {row.category} · /{row.slug}
                      </p>
                    </TableCell>
                    <TableCell className="text-sm">
                      {row.priceFrom != null
                        ? `${row.priceFrom} ${row.currency}`
                        : "—"}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {row.techStack.slice(0, 2).map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                        {row.techStack.length > 2 ? (
                          <Badge variant="outline">+{row.techStack.length - 2}</Badge>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={row.isPublished}
                        disabled={pending}
                        onCheckedChange={(checked) =>
                          startTransition(() => toggleTemplatePublished(row.id, checked))
                        }
                        aria-label={`Toggle published for ${row.title}`}
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="icon"
                        variant="ghost"
                        disabled={pending}
                        aria-label={`Toggle featured for ${row.title}`}
                        onClick={() =>
                          startTransition(() => toggleTemplateFeatured(row.id, !row.isFeatured))
                        }
                        className={row.isFeatured ? "text-blush-600" : "text-muted-foreground"}
                      >
                        <Sparkles className="h-4 w-4" />
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          disabled={pending}
                          aria-label={`Move ${row.title} up`}
                          onClick={() => startTransition(() => moveTemplate(row.id, "up"))}
                        >
                          <ArrowUp className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          disabled={pending}
                          aria-label={`Move ${row.title} down`}
                          onClick={() => startTransition(() => moveTemplate(row.id, "down"))}
                        >
                          <ArrowDown className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button size="icon" variant="ghost" asChild>
                          <Link href={`/admin/templates/${row.id}`} aria-label={`Edit ${row.title}`}>
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          disabled={pending}
                          aria-label={`Delete ${row.title}`}
                          onClick={() => {
                            if (!window.confirm(`Delete "${row.title}"?`)) return;
                            startTransition(async () => {
                              await deleteTemplate(row.id);
                              toast({ title: "Template deleted" });
                            });
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {totalPages > 1 ? (
        <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setParam("page", String(page - 1), true)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setParam("page", String(page + 1), true)}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
