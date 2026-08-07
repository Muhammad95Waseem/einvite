"use client";

import { Plus, Trash2 } from "lucide-react";
import type { AnimationType, InvitationBlock } from "@/types/invitation";
import { BLOCK_REGISTRY } from "@/lib/block-registry";
import { generateId } from "@/lib/utils";
import {
  DateTimeLocalField,
  ImageUploadField,
  SelectField,
  TextAreaField,
  TextField,
  ToggleField,
} from "./fields";

const ANIMATION_OPTIONS: Array<{ value: AnimationType; label: string }> = [
  { value: "fade", label: "Fade" },
  { value: "slide-up", label: "Slide Up" },
  { value: "zoom", label: "Zoom" },
  { value: "none", label: "None" },
];

const FRAME_OPTIONS = [
  { value: "classic", label: "Classic" },
  { value: "rounded", label: "Rounded" },
  { value: "arch", label: "Arch" },
  { value: "polaroid", label: "Polaroid" },
] as const;

const GALLERY_LAYOUT_OPTIONS = [
  { value: "grid", label: "Grid" },
  { value: "masonry", label: "Masonry" },
  { value: "scroll", label: "Horizontal Scroll" },
] as const;

type ContentChangeHandler = (id: string, content: InvitationBlock["content"]) => void;

export function BlockEditor({
  block,
  onChangeContent,
  onChangeAnimation,
}: {
  block: InvitationBlock | null;
  onChangeContent: ContentChangeHandler;
  onChangeAnimation: (id: string, animation: AnimationType) => void;
}) {
  if (!block) {
    return (
      <div className="flex h-full min-h-[220px] flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-chrome-300 px-6 py-12 text-center">
        <p className="font-display text-base italic text-chrome-500">
          Select a section to customize it.
        </p>
      </div>
    );
  }

  const definition = BLOCK_REGISTRY[block.type];
  const Icon = definition.icon;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2.5 border-b border-chrome-200 pb-4">
        <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-rosewood text-white">
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <p className="truncate font-ui text-sm font-semibold text-ink">{definition.name}</p>
          <p className="truncate font-body text-[11px] text-chrome-500">{definition.description}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">{renderFields(block, onChangeContent)}</div>

      <div className="border-t border-chrome-200 pt-4">
        <SelectField
          label="Animation"
          value={block.settings.animation}
          options={ANIMATION_OPTIONS}
          onChange={(animation) => onChangeAnimation(block.id, animation)}
        />
      </div>
    </div>
  );
}

function renderFields(block: InvitationBlock, onChangeContent: ContentChangeHandler) {
  switch (block.type) {
    case "hero": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Small Heading" value={c.eyebrow} onChange={(v) => update({ eyebrow: v })} />
          <TextField label="Main Title" value={c.title} onChange={(v) => update({ title: v })} />
          <TextAreaField
            label="Subtitle"
            rows={2}
            value={c.subtitle}
            onChange={(v) => update({ subtitle: v })}
          />
          <TextField label="Date" value={c.date} onChange={(v) => update({ date: v })} />
          <ImageUploadField
            label="Background Image"
            value={c.backgroundImage}
            maxDimension={480}
            quality={0.45}
            onChange={(v) => update({ backgroundImage: v })}
          />
        </>
      );
    }

    case "main-invitation": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Heading" value={c.heading} onChange={(v) => update({ heading: v })} />
          <TextAreaField
            label="Invitation Text"
            rows={4}
            value={c.message}
            onChange={(v) => update({ message: v })}
          />
          <TextField label="Names" value={c.names} onChange={(v) => update({ names: v })} />
          <ToggleField
            label="Decorative Divider"
            checked={c.showDecoration}
            onChange={(v) => update({ showDecoration: v })}
          />
        </>
      );
    }

    case "photo-frame": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <ImageUploadField
            label="Image"
            value={c.image}
            maxDimension={320}
            quality={0.5}
            onChange={(v) => update({ image: v })}
          />
          <TextField label="Caption" value={c.caption} onChange={(v) => update({ caption: v })} />
          <SelectField
            label="Frame Style"
            value={c.frameStyle}
            options={[...FRAME_OPTIONS]}
            onChange={(v) => update({ frameStyle: v })}
          />
        </>
      );
    }

    case "event-details": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Heading" value={c.heading} onChange={(v) => update({ heading: v })} />
          <div className="flex flex-col gap-3">
            {c.events.map((event, index) => (
              <div key={event.id} className="rounded-xl border border-chrome-200 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-ui text-[11px] uppercase tracking-wide text-chrome-500">
                    Event {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => update({ events: c.events.filter((e) => e.id !== event.id) })}
                    aria-label="Remove event"
                    className="rounded-md p-1 text-chrome-500 hover:bg-rosewood-50 hover:text-rosewood"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex flex-col gap-2.5">
                  <TextField
                    label="Name"
                    value={event.name}
                    onChange={(v) =>
                      update({
                        events: c.events.map((e) => (e.id === event.id ? { ...e, name: v } : e)),
                      })
                    }
                  />
                  <TextField
                    label="Date"
                    value={event.date}
                    onChange={(v) =>
                      update({
                        events: c.events.map((e) => (e.id === event.id ? { ...e, date: v } : e)),
                      })
                    }
                  />
                  <TextField
                    label="Time"
                    value={event.time}
                    onChange={(v) =>
                      update({
                        events: c.events.map((e) => (e.id === event.id ? { ...e, time: v } : e)),
                      })
                    }
                  />
                  <TextAreaField
                    label="Description"
                    rows={2}
                    value={event.description}
                    onChange={(v) =>
                      update({
                        events: c.events.map((e) => (e.id === event.id ? { ...e, description: v } : e)),
                      })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              update({
                events: [
                  ...c.events,
                  { id: generateId("evt"), name: "", date: "", time: "", description: "" },
                ],
              })
            }
            className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-chrome-300 py-2 font-ui text-xs font-medium text-chrome-700 hover:border-rosewood hover:text-rosewood"
          >
            <Plus className="h-3.5 w-3.5" /> Add Event
          </button>
        </>
      );
    }

    case "date-time": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Heading" value={c.heading} onChange={(v) => update({ heading: v })} />
          <TextField label="Day of Week" value={c.day} onChange={(v) => update({ day: v })} />
          <TextField
            label="Day Number"
            value={c.dayNumber}
            onChange={(v) => update({ dayNumber: v })}
          />
          <TextField label="Month & Year" value={c.month} onChange={(v) => update({ month: v })} />
          <TextField label="Time" value={c.time} onChange={(v) => update({ time: v })} />
        </>
      );
    }

    case "countdown": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Heading" value={c.heading} onChange={(v) => update({ heading: v })} />
          <DateTimeLocalField
            label="Target Date & Time"
            value={c.targetDate}
            onChange={(v) => update({ targetDate: v })}
          />
        </>
      );
    }

    case "gallery": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <SelectField
            label="Layout"
            value={c.layout}
            options={[...GALLERY_LAYOUT_OPTIONS]}
            onChange={(v) => update({ layout: v })}
          />
          <div className="flex flex-col gap-3">
            {c.images.map((image, index) => (
              <div key={image.id} className="rounded-xl border border-chrome-200 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-ui text-[11px] uppercase tracking-wide text-chrome-500">
                    Photo {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => update({ images: c.images.filter((i) => i.id !== image.id) })}
                    aria-label="Remove photo"
                    className="rounded-md p-1 text-chrome-500 hover:bg-rosewood-50 hover:text-rosewood"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex flex-col gap-2.5">
                  <ImageUploadField
                    label="Photo"
                    value={image.url}
                    maxDimension={240}
                    quality={0.5}
                    onChange={(v) =>
                      update({
                        images: c.images.map((i) => (i.id === image.id ? { ...i, url: v } : i)),
                      })
                    }
                  />
                  <TextField
                    label="Caption"
                    value={image.caption}
                    onChange={(v) =>
                      update({
                        images: c.images.map((i) => (i.id === image.id ? { ...i, caption: v } : i)),
                      })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              update({ images: [...c.images, { id: generateId("img"), url: "", caption: "" }] })
            }
            className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-chrome-300 py-2 font-ui text-xs font-medium text-chrome-700 hover:border-rosewood hover:text-rosewood"
          >
            <Plus className="h-3.5 w-3.5" /> Add Photo
          </button>
        </>
      );
    }

    case "venue": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Venue Name" value={c.name} onChange={(v) => update({ name: v })} />
          <TextField label="Address" value={c.address} onChange={(v) => update({ address: v })} />
          <TextAreaField
            label="Description"
            rows={3}
            value={c.description}
            onChange={(v) => update({ description: v })}
          />
          <TextField
            label="Google Maps URL"
            value={c.mapUrl}
            onChange={(v) => update({ mapUrl: v })}
            placeholder="https://maps.google.com/..."
          />
        </>
      );
    }

    case "quote": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextAreaField label="Message" rows={3} value={c.message} onChange={(v) => update({ message: v })} />
          <TextField label="Author" value={c.author} onChange={(v) => update({ author: v })} />
        </>
      );
    }

    case "closing": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextAreaField label="Heading" rows={2} value={c.heading} onChange={(v) => update({ heading: v })} />
          <TextAreaField label="Message" rows={3} value={c.message} onChange={(v) => update({ message: v })} />
          <TextField label="Names" value={c.names} onChange={(v) => update({ names: v })} />
          <ImageUploadField
            label="Background Image"
            value={c.image}
            maxDimension={400}
            quality={0.45}
            onChange={(v) => update({ image: v })}
          />
        </>
      );
    }

    case "envelope": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Card Heading" value={c.cardHeading} onChange={(v) => update({ cardHeading: v })} />
          <TextAreaField label="Message" rows={4} value={c.message} onChange={(v) => update({ message: v })} />
          <TextField label="Signature" value={c.signature} onChange={(v) => update({ signature: v })} />
          <ImageUploadField
            label="Image (optional)"
            value={c.image}
            maxDimension={120}
            quality={0.5}
            onChange={(v) => update({ image: v })}
          />
        </>
      );
    }

    case "scratch-card": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField
            label="Hidden Heading"
            value={c.hiddenHeading}
            onChange={(v) => update({ hiddenHeading: v })}
          />
          <TextAreaField
            label="Hidden Message"
            rows={3}
            value={c.hiddenMessage}
            onChange={(v) => update({ hiddenMessage: v })}
          />
          <ImageUploadField
            label="Image (optional)"
            value={c.image}
            maxDimension={120}
            quality={0.5}
            onChange={(v) => update({ image: v })}
          />
        </>
      );
    }

    case "gift-reveal": {
      const c = block.content;
      const update = (patch: Partial<typeof c>) => onChangeContent(block.id, { ...c, ...patch });
      return (
        <>
          <TextField label="Heading" value={c.heading} onChange={(v) => update({ heading: v })} />
          <TextAreaField label="Message" rows={3} value={c.message} onChange={(v) => update({ message: v })} />
          <ImageUploadField
            label="Image (optional)"
            value={c.image}
            maxDimension={120}
            quality={0.5}
            onChange={(v) => update({ image: v })}
          />
        </>
      );
    }

    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}
