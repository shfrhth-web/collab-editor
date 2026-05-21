import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";

export const ydoc = new Y.Doc();

const ROOM_NAME = "my-editor";

export const provider =
  typeof window !== "undefined"
    ? new WebsocketProvider(
        "ws://10.99.236.9:1235", // ✅ FORCE LOCAL
        ROOM_NAME,
        ydoc
      )
    : null;

if (provider) {
  provider.on("status", (event: { status: string }) => {
    console.log("WS:", event.status);
  });
}