import type { NextApiRequest, NextApiResponse } from "next";
import type { Message } from "@/lib/types";

const globalAny = global as typeof global & {
  __messagesStore?: Record<string, Message[]>;
};

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  const { roomId } = req.query;
  if (!roomId || typeof roomId !== "string") {
    res.status(400).json({ message: "Invalid room id" });
    return;
  }

  const store = globalAny.__messagesStore || {};
  const messages = store[roomId] || [];
  res.status(200).json(messages);
}
