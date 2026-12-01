import api from "../../../shared/utils/api";

const normalize = (c) => ({
  roomId: String(c.roomId ?? c._id),
  otherUser: c.otherParticipant,
  lastMessage: c.lastMessage,
  lastMessageAt: c.lastMessageAt,
  unreadCount: c.unreadCount,
});

export const getConversations = ({ lastMessageAt, lastId, search, type } = {}) =>
  api
    .get("/chat/conversations", {
      params: {
        limit: 20,
        ...(search && { search }),
        ...(type && { type }),
        ...(lastMessageAt && { lastMessageAt }),
        ...(lastId && { lastId }),
      },
    })
    .then((r) => ({
      conversations: r.data.data.conversations.map(normalize),
      hasMore: Boolean(r.data.data.hasMore),
      nextCursor: r.data.data.nextCursor ?? null,
    }));

export const getUnreadCount = async () =>
  api.get("/chat/unread-count").then((r) => r.data.data.unreadCount);

export const uplaodAttachment = async (file) => {
  const formData = new FormData();
  formData.append("image", file);
  const res = await api.post("/chat/upload", formData);
  return res.data.data.attachment;
};
