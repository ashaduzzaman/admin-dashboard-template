"use client";

import { CameraIcon, SendIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { type KeyboardEvent, useId, useState } from "react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentGroup,
  AttachmentMedia,
} from "@/components/ui/attachment";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";

export interface ReplyDraft {
  text: string;
  photos: { id: string; url: string; name: string }[];
}

/** The reply box. Photos stay in the browser: nothing is uploaded. */
export function Composer({ onSend }: { onSend: (draft: ReplyDraft) => void }) {
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState<ReplyDraft["photos"]>([]);
  const fileId = useId();
  const ready = text.trim() !== "" || photos.length > 0;

  function add(list: FileList | null) {
    const added = Array.from(list ?? [], (file) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    setPhotos((current) => [...current, ...added]);
  }

  function remove(id: string, url: string) {
    URL.revokeObjectURL(url);
    setPhotos((current) => current.filter((photo) => photo.id !== id));
  }

  function send() {
    if (!ready) return;
    onSend({ text: text.trim(), photos });
    setText("");
    setPhotos([]);
  }

  function onKeyDown(event: KeyboardEvent) {
    // On a phone keyboard Enter is for new lines; the button sends.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (event.key !== "Enter" || event.shiftKey || touch || event.nativeEvent.isComposing) return;
    event.preventDefault();
    send();
  }

  return (
    <div className="flex flex-col gap-2">
      {photos.length > 0 && (
        <AttachmentGroup>
          {photos.map((photo) => (
            <Attachment key={photo.id} size="sm" orientation="vertical">
              <AttachmentMedia variant="image">
                <Image src={photo.url} alt={photo.name} width={96} height={96} unoptimized />
              </AttachmentMedia>
              <AttachmentActions>
                <AttachmentAction
                  variant="secondary"
                  aria-label={`Remove ${photo.name}`}
                  onClick={() => remove(photo.id, photo.url)}
                >
                  <XIcon />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          ))}
        </AttachmentGroup>
      )}
      <InputGroup>
        <InputGroupTextarea
          aria-label="Reply"
          placeholder="Write a reply"
          rows={1}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={onKeyDown}
          className="max-h-32 min-h-10"
        />
        <InputGroupAddon align="block-end" className="justify-between">
          <label
            htmlFor={fileId}
            className="flex size-9 cursor-pointer items-center justify-center rounded-md hover:bg-muted has-focus-visible:outline-2 has-focus-visible:outline-ring"
          >
            <CameraIcon className="size-5" aria-hidden="true" />
            <span className="sr-only">Add photos</span>
            <input
              id={fileId}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(event) => {
                add(event.target.files);
                event.target.value = "";
              }}
            />
          </label>
          {/* Not `disabled`: that would grey out the whole reply box. */}
          <InputGroupButton
            variant="default"
            size="sm"
            aria-disabled={!ready}
            className="aria-disabled:opacity-50"
            onClick={send}
          >
            <SendIcon data-icon="inline-start" />
            Send
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}
