import type {
  AnimationType,
  Invitation,
  InvitationBlock,
  InvitationTheme,
} from "@/types/invitation";
import { generateId } from "./utils";

export type InvitationAction =
  | { kind: "SET_INVITATION"; invitation: Invitation }
  | { kind: "SET_TITLE"; title: string }
  | { kind: "SET_THEME"; theme: Partial<InvitationTheme> }
  | { kind: "ADD_BLOCK"; block: InvitationBlock }
  | { kind: "REMOVE_BLOCK"; id: string }
  | { kind: "DUPLICATE_BLOCK"; id: string }
  | { kind: "MOVE_BLOCK"; id: string; direction: "up" | "down" }
  | { kind: "UPDATE_BLOCK_CONTENT"; id: string; content: InvitationBlock["content"] }
  | { kind: "UPDATE_BLOCK_ANIMATION"; id: string; animation: AnimationType };

/** Re-derives the `order` field from array position so they can never drift apart. */
function normalizeOrder(blocks: InvitationBlock[]): InvitationBlock[] {
  return blocks.map((block, index) => ({ ...block, order: index }));
}

export function invitationReducer(state: Invitation, action: InvitationAction): Invitation {
  switch (action.kind) {
    case "SET_INVITATION":
      return action.invitation;

    case "SET_TITLE":
      return { ...state, title: action.title };

    case "SET_THEME":
      return { ...state, theme: { ...state.theme, ...action.theme } };

    case "ADD_BLOCK": {
      return { ...state, blocks: normalizeOrder([...state.blocks, action.block]) };
    }

    case "REMOVE_BLOCK": {
      const blocks = state.blocks.filter((block) => block.id !== action.id);
      return { ...state, blocks: normalizeOrder(blocks) };
    }

    case "DUPLICATE_BLOCK": {
      const index = state.blocks.findIndex((block) => block.id === action.id);
      if (index === -1) return state;
      const source = state.blocks[index];
      const clonedContent =
        typeof structuredClone === "function"
          ? structuredClone(source.content)
          : (JSON.parse(JSON.stringify(source.content)) as typeof source.content);
      // Safe: content is cloned from `source`, which already matches `source.type`.
      const duplicate = {
        ...source,
        id: generateId(source.type),
        content: clonedContent,
      } as InvitationBlock;
      const blocks = [...state.blocks];
      blocks.splice(index + 1, 0, duplicate);
      return { ...state, blocks: normalizeOrder(blocks) };
    }

    case "MOVE_BLOCK": {
      const index = state.blocks.findIndex((block) => block.id === action.id);
      if (index === -1) return state;
      const targetIndex = action.direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= state.blocks.length) return state;

      const blocks = [...state.blocks];
      const [moved] = blocks.splice(index, 1);
      blocks.splice(targetIndex, 0, moved);
      return { ...state, blocks: normalizeOrder(blocks) };
    }

    case "UPDATE_BLOCK_CONTENT": {
      const blocks = state.blocks.map((block) => {
        if (block.id !== action.id) return block;
        // Safe: the caller (BlockEditor) always narrows on `block.type` before
        // constructing `action.content`, so it matches this block's own shape.
        return { ...block, content: action.content } as InvitationBlock;
      });
      return { ...state, blocks };
    }

    case "UPDATE_BLOCK_ANIMATION": {
      const blocks = state.blocks.map((block) =>
        block.id === action.id
          ? { ...block, settings: { ...block.settings, animation: action.animation } }
          : block,
      );
      return { ...state, blocks };
    }

    default:
      return state;
  }
}
