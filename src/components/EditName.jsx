import { useState } from "react";
import { HiOutlinePencil } from "react-icons/hi2";
import { useUpdatePlayer } from "../hooks/usePlayer";
import Avatar from "./Avatar";
import Button from "./Button";

// Your own row in the contestants list, where you can change your name
export default function EditName({ player, sessionId }) {
  const { updatePlayer, isUpdating } = useUpdatePlayer(sessionId);
  const [name, setName] = useState(player.nickname);

  const newName = name.trim();
  const hasChanged = newName !== "" && newName !== player.nickname;

  function handleSubmit(e) {
    e.preventDefault();
    if (!hasChanged) return;
    updatePlayer({ id: player.id, updates: { nickname: newName } });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-tile border-2 border-spotlight bg-backstage"
    >
      <div className="flex justify-between bg-spotlight px-4 pt-1 pb-1.5 font-display text-xs text-studio">
        <span>YOUR NAMEPLATE</span>
        <span>YOU</span>
      </div>
      <div className="flex items-center gap-3 px-3.5 py-3">
        <Avatar name={player.nickname} />
        <label className="relative min-w-0 flex-1">
          <input
            aria-label="Your display name"
            autoComplete="off"
            value={name}
            disabled={isUpdating}
            onChange={(e) => setName(e.target.value)}
            className="h-11 w-full rounded-chip bg-stage pr-10 pl-3 text-lg font-extrabold text-cue disabled:opacity-60"
          />
          <HiOutlinePencil
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-muted"
          />
        </label>
        {hasChanged && (
          <Button type="submit" size="sm" disabled={isUpdating}>
            {isUpdating ? "Saving..." : "Save"}
          </Button>
        )}
      </div>
    </form>
  );
}
