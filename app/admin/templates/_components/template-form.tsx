"use client";

import { useEffect, useRef, useState } from "react";
import { useFormState as useActionState } from "react-dom";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { slugify } from "@/lib/slug";
import type { TemplateFormState } from "@/lib/validators/templates";

export type TemplateFormValues = {
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  thumbnailUrl: string;
  previewImages: string;
  demoUrl: string;
  liveUrl: string;
  features: string;
  techStack: string;
  priceFrom: string;
  currency: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: string;
};

type Props = {
  mode: "create" | "edit";
  initialValues?: Partial<TemplateFormValues>;
  action: (
    prevState: TemplateFormState,
    formData: FormData,
  ) => Promise<TemplateFormState> | TemplateFormState;
};

const initialState: TemplateFormState = { status: "idle" };

export function TemplateForm({ mode, initialValues, action }: Props) {
  const router = useRouter();
  const { toast } = useToast();

  const [values, setValues] = useState<TemplateFormValues>(() => ({
    title: initialValues?.title ?? "",
    slug: initialValues?.slug ?? "",
    category: initialValues?.category ?? "",
    summary: initialValues?.summary ?? "",
    description: initialValues?.description ?? "",
    thumbnailUrl: initialValues?.thumbnailUrl ?? "",
    previewImages: initialValues?.previewImages ?? "",
    demoUrl: initialValues?.demoUrl ?? "",
    liveUrl: initialValues?.liveUrl ?? "",
    features: initialValues?.features ?? "",
    techStack: initialValues?.techStack ?? "",
    priceFrom: initialValues?.priceFrom ?? "",
    currency: initialValues?.currency ?? "EUR",
    isFeatured: initialValues?.isFeatured ?? false,
    isPublished: initialValues?.isPublished ?? false,
    sortOrder: initialValues?.sortOrder ?? "",
  }));

  const [state, formAction, pending] = useActionState(action, initialState);
  const slugEditedRef = useRef(Boolean(initialValues?.slug));
  const lastStatusRef = useRef<TemplateFormState["status"]>("idle");

  useEffect(() => {
    if (slugEditedRef.current) return;
    const nextSlug = slugify(values.title || "");
    if (nextSlug && nextSlug !== values.slug) {
      setValues((prev) => ({ ...prev, slug: nextSlug }));
    }
  }, [values.title, values.slug]);

  useEffect(() => {
    if (state.status === lastStatusRef.current) return;
    lastStatusRef.current = state.status;

    if (state.status === "success") {
      toast({
        title: mode === "create" ? "Template created" : "Template updated",
        description: mode === "create" ? "Opening the template…" : undefined,
      });
      if (mode === "create") {
        router.push("/admin/templates");
        router.refresh();
      }
    }
  }, [mode, router, state.status, toast]);

  const update = <K extends keyof TemplateFormValues>(key: K, value: TemplateFormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const fieldError = (key: string) => state.fieldErrors?.[key];

  return (
    <form action={formAction} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Basics</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              value={values.title}
              onChange={(event) => update("title", event.target.value)}
              placeholder="Glow — Salon & Spa"
            />
            {fieldError("title") ? (
              <p className="text-sm text-destructive">{fieldError("title")}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              name="slug"
              value={values.slug}
              onChange={(event) => {
                slugEditedRef.current = true;
                update("slug", event.target.value);
              }}
              placeholder="glow-salon-spa"
            />
            {fieldError("slug") ? (
              <p className="text-sm text-destructive">{fieldError("slug")}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              name="category"
              value={values.category}
              onChange={(event) => update("category", event.target.value)}
              placeholder="Salon & Spa"
            />
            {fieldError("category") ? (
              <p className="text-sm text-destructive">{fieldError("category")}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="priceFrom">Price from (EUR)</Label>
            <Input
              id="priceFrom"
              name="priceFrom"
              inputMode="numeric"
              value={values.priceFrom}
              onChange={(event) => update("priceFrom", event.target.value)}
              placeholder="699"
            />
            {fieldError("priceFrom") ? (
              <p className="text-sm text-destructive">{fieldError("priceFrom")}</p>
            ) : null}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="summary">Summary</Label>
            <Textarea
              id="summary"
              name="summary"
              rows={2}
              value={values.summary}
              onChange={(event) => update("summary", event.target.value)}
              placeholder="One sentence shown on cards and in search results."
            />
            {fieldError("summary") ? (
              <p className="text-sm text-destructive">{fieldError("summary")}</p>
            ) : null}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="description">Full description</Label>
            <Textarea
              id="description"
              name="description"
              rows={5}
              value={values.description}
              onChange={(event) => update("description", event.target.value)}
              placeholder="What the template is for, who it suits and how we customise it."
            />
            {fieldError("description") ? (
              <p className="text-sm text-destructive">{fieldError("description")}</p>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Media & links</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="thumbnailUrl">Thumbnail URL</Label>
            <Input
              id="thumbnailUrl"
              name="thumbnailUrl"
              value={values.thumbnailUrl}
              onChange={(event) => update("thumbnailUrl", event.target.value)}
              placeholder="https://…/glow-cover.jpg"
            />
            {fieldError("thumbnailUrl") ? (
              <p className="text-sm text-destructive">{fieldError("thumbnailUrl")}</p>
            ) : null}
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="previewImages">Preview image URLs (one per line)</Label>
            <Textarea
              id="previewImages"
              name="previewImages"
              rows={4}
              value={values.previewImages}
              onChange={(event) => update("previewImages", event.target.value)}
              placeholder={"https://…/glow-1.jpg\nhttps://…/glow-2.jpg"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="demoUrl">Demo URL</Label>
            <Input
              id="demoUrl"
              name="demoUrl"
              value={values.demoUrl}
              onChange={(event) => update("demoUrl", event.target.value)}
              placeholder="https://demo.anamsoft.com/glow"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="liveUrl">Live URL</Label>
            <Input
              id="liveUrl"
              name="liveUrl"
              value={values.liveUrl}
              onChange={(event) => update("liveUrl", event.target.value)}
              placeholder="https://glow.example.com"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="features">Features (one per line)</Label>
            <Textarea
              id="features"
              name="features"
              rows={6}
              value={values.features}
              onChange={(event) => update("features", event.target.value)}
              placeholder={"Services & price list pages\nBooking integration"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="techStack">Tech stack (one per line)</Label>
            <Textarea
              id="techStack"
              name="techStack"
              rows={6}
              value={values.techStack}
              onChange={(event) => update("techStack", event.target.value)}
              placeholder={"Next.js\nTailwind CSS"}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Input
              id="currency"
              name="currency"
              value={values.currency}
              onChange={(event) => update("currency", event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="sortOrder">Sort order</Label>
            <Input
              id="sortOrder"
              name="sortOrder"
              inputMode="numeric"
              value={values.sortOrder}
              onChange={(event) => update("sortOrder", event.target.value)}
              placeholder="0"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <Label htmlFor="isPublished">Published</Label>
              <p className="text-xs text-muted-foreground">Visible on the public templates page.</p>
            </div>
            <Switch
              id="isPublished"
              name="isPublished"
              checked={values.isPublished}
              onCheckedChange={(checked) => update("isPublished", checked)}
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <Label htmlFor="isFeatured">Featured</Label>
              <p className="text-xs text-muted-foreground">Pinned to the top of the gallery.</p>
            </div>
            <Switch
              id="isFeatured"
              name="isFeatured"
              checked={values.isFeatured}
              onCheckedChange={(checked) => update("isFeatured", checked)}
            />
          </div>
        </CardContent>
      </Card>

      {state.status === "error" && state.message ? (
        <p className="text-sm text-destructive">{state.message}</p>
      ) : null}

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : mode === "create" ? "Create template" : "Save changes"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
