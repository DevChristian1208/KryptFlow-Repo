"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useChannel } from "@/app/Context/ChannelContext";
import { useServer } from "@/app/Context/ServerContext";
import { useDirect } from "@/app/Context/DirectContext";
import { useUser } from "@/app/Context/UserContext";
import { useToast } from "@/app/Context/ToastContext";
import { usePresence } from "@/app/Context/PresenceContext";
import { useNotifications } from "@/app/Context/NotificationContext";
import { useProfileDialog } from "@/app/Context/ProfileDialogContext";
import MembersModal from "./MembersModal";
import MessageList from "./MessageList";
import MessageComposer from "./MessageComposer";
import { HOME_SERVER_ID } from "@/app/lib/homeServer";
import { Lock, LockOpen, Hash, Users, Search, X } from "lucide-react";

// Fester, schlüsselunabhängiger Einstieg für neue Mitglieder: ältere
// Nachrichten im HomeServer werden erst lesbar, wenn ein Mitglied mit
// Channel-Schlüssel online ist — ohne diese Karte sähe #willkommen für
// Neuankömmlinge zunächst leer aus.
function HomeWelcomeCard({ isGuest }: { isGuest: boolean }) {
  return (
    <div className="mb-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 sm:p-5">
      <h3 className="text-base sm:text-lg font-semibold text-[var(--foreground)]">
        👋 Willkommen bei Cryptflow
      </h3>
      <p className="text-sm text-[var(--foreground-secondary)] mt-1">
        Ende-zu-Ende-verschlüsselter Team-Chat mit Servern, Channels und
        Direktnachrichten.
      </p>
      <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)]">
        <li>
          🔒 Nachrichten &amp; Dateien werden im Browser mit AES-256-GCM
          verschlüsselt – der Server sieht nur Ciphertext.
        </li>
        <li>
          {isGuest
            ? "💬 Mit einem kostenlosen Konto kannst du eigene Server erstellen und Direktnachrichten schreiben."
            : "💬 Probier's aus: Eigenen Server über „+“ erstellen oder jemandem eine DM schreiben."}
        </li>
      </ul>
    </div>
  );
}

function EncryptionBadge({
  detail,
  encrypted = true,
}: {
  detail: string;
  encrypted?: boolean;
}) {
  return (
    <div
      className={`mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
        encrypted
          ? "bg-[color-mix(in_srgb,var(--success)_12%,transparent)] text-[var(--success)]"
          : "bg-[var(--border-subtle)] text-[var(--foreground-secondary)]"
      }`}
    >
      {encrypted ? <Lock size={12} /> : <LockOpen size={12} />}
      {detail}
    </div>
  );
}

function PresenceDot({ online }: { online: boolean }) {
  if (!online) return null;
  return (
    <span
      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[var(--success)] ring-2 ring-[var(--surface-elevated)]"
      aria-label="Online"
    />
  );
}

export default function ChatWindow() {
  const {
    activeChannel,
    channelMembers: members,
    messages: channelMessages,
    sendMessage,
    editMessage,
    deleteMessage,
    toggleReaction,
    subscribeThread,
    sendThreadReply,
    deleteThreadReply,
    reactionsByMessage: channelReactions,
    pollVotesByMessage,
    votePoll,
    threadCountByMessage: channelThreadCounts,
    threadMessagesByParent: channelThreadMessages,
    pinnedMessageIds,
    pinMessage,
    unpinMessage,
    getMessageEditHistory,
    typingUserIds,
    notifyTyping,
  } = useChannel();

  const { activeServer } = useServer();

  const {
    activeDMUser,
    activeDMUserId,
    dmMessages,
    sendDirectMessage,
    editDirectMessage,
    deleteDirectMessage,
    toggleDirectReaction,
    subscribeDirectThread,
    sendDirectThreadReply,
    deleteDirectThreadReply,
    reactionsByMessage: dmReactions,
    threadCountByMessage: dmThreadCounts,
    threadMessagesByParent: dmThreadMessages,
    startDMWith,
    isBlocked,
  } = useDirect();

  const { user: me } = useUser();
  const { openProfile } = useProfileDialog();
  const { showToast } = useToast();
  const { onlineUids } = usePresence();
  const { unreadMentionsByChannel, markChannelMentionsRead } = useNotifications();

  const [membersOpen, setMembersOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pendingForceScrollRef = useRef(false);

  useEffect(() => {
    if (activeChannel?.id && unreadMentionsByChannel[activeChannel.id]) {
      markChannelMentionsRead(activeChannel.id);
    }
  }, [activeChannel?.id, unreadMentionsByChannel, markChannelMentionsRead]);

  const topAvatars = useMemo(() => members.slice(0, 4), [members]);

  function scrollToBottom(force: boolean) {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (force || distanceFromBottom < 150) {
      el.scrollTop = el.scrollHeight;
    }
  }

  useEffect(() => {
    // Liste ist beim Konversationswechsel kurz leer (füllt sich erst
    // asynchron nach der Entschlüsselung) — ein sofortiges scrollToBottom
    // liefe ins Leere, deshalb vormerken und beim nächsten Anwachsen erzwingen.
    pendingForceScrollRef.current = true;
    scrollToBottom(true);
    setSearchOpen(false);
    setSearchQuery("");
  }, [activeDMUserId, activeChannel?.id]);

  useEffect(() => {
    const force = pendingForceScrollRef.current;
    pendingForceScrollRef.current = false;
    scrollToBottom(force);
  }, [dmMessages.length, channelMessages.length]);

  const q = searchQuery.trim().toLowerCase();
  const filteredDmMessages = useMemo(
    () => (q ? dmMessages.filter((m) => m.text.toLowerCase().includes(q)) : dmMessages),
    [dmMessages, q]
  );
  const filteredChannelMessages = useMemo(
    () =>
      q ? channelMessages.filter((m) => m.text.toLowerCase().includes(q)) : channelMessages,
    [channelMessages, q]
  );

  if (activeDMUserId && activeDMUser) {
    return (
      <div className="panel-surface flex-1 min-h-0 h-full flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4 border-b border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => openProfile(activeDMUserId)}
            className="flex items-center gap-3 min-w-0 text-left hover:opacity-80 transition"
          >
            <div className="relative shrink-0">
              <Image
                src={activeDMUser.avatar || "/avatar1.png"}
                alt={activeDMUser.name}
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover"
              />
              <PresenceDot online={!!onlineUids[activeDMUserId]} />
            </div>
            <div className="min-w-0">
              <div className="text-base sm:text-lg md:text-xl font-bold leading-tight text-[var(--foreground)] truncate">
                {activeDMUser.name}
              </div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="btn-icon w-8 h-8 shrink-0 text-[var(--foreground-secondary)]"
            aria-label="Nachrichten durchsuchen"
            title="Nachrichten durchsuchen"
          >
            <Search size={16} />
          </button>
        </div>

        {searchOpen && (
          <div className="px-3 sm:px-6 py-2 border-b border-[var(--border-subtle)]">
            <div className="input-pill">
              <Search size={14} className="text-[var(--foreground-secondary)]" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                type="text"
                placeholder="In diesem Chat suchen…"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="btn-icon w-6 h-6 shrink-0 text-[var(--foreground-secondary)]"
                  aria-label="Suche leeren"
                >
                  <X size={12} />
                </button>
              )}
            </div>
            {q && (
              <p className="text-[11px] text-[var(--foreground-secondary)] mt-1">
                {filteredDmMessages.length} Treffer
              </p>
            )}
          </div>
        )}

        <div
          ref={scrollRef}
          className="flex-1 min-h-0 overflow-y-auto px-2 sm:px-4 md:px-6 py-3 md:py-4"
        >
          <div className="mx-auto w-full max-w-3xl">
            <div className="flex flex-col items-center text-center pb-6 mb-4 border-b border-[var(--border-subtle)]">
              <button type="button" onClick={() => openProfile(activeDMUserId)}>
                <Image
                  src={activeDMUser.avatar || "/avatar1.png"}
                  alt={activeDMUser.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full object-cover mb-3 hover:opacity-80 transition"
                />
              </button>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                {activeDMUser.name}
              </h2>
              <p className="text-sm text-[var(--foreground-secondary)] mt-1 max-w-md">
                Das ist der Anfang deiner Unterhaltung mit {activeDMUser.name}.
              </p>
              <EncryptionBadge detail="Ende-zu-Ende-verschlüsselt · AES-256-GCM" />
            </div>

            <MessageList
              key={`dm-${activeDMUserId}`}
              saveContext={{ kind: "dm", otherUid: activeDMUserId }}
              messages={filteredDmMessages}
              reactionsByMessage={dmReactions}
              threadCountByMessage={dmThreadCounts}
              threadMessagesByParent={dmThreadMessages}
              members={[activeDMUser]}
              onToggleReaction={toggleDirectReaction}
              onEditMessage={editDirectMessage}
              onDeleteMessage={deleteDirectMessage}
              onSubscribeThread={subscribeDirectThread}
              onSendThreadReply={sendDirectThreadReply}
              onDeleteThreadReply={deleteDirectThreadReply}
            />
          </div>
        </div>

        <div className="px-2 sm:px-4 md:px-6 pb-4 sm:pb-5 pt-2 border-t border-[var(--border-subtle)]">
          <div className="mx-auto w-full max-w-3xl">
            {isBlocked(activeDMUserId) ? (
              <p className="text-sm text-[var(--foreground-secondary)] text-center py-2">
                Du hast {activeDMUser.name} blockiert. Entblocke die Person, um wieder
                Nachrichten zu senden.
              </p>
            ) : (
              <MessageComposer
                placeholder={`Nachricht an ${activeDMUser.name}`}
                members={[activeDMUser]}
                onSend={async (text) => await sendDirectMessage(text)}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  if (activeChannel) {
    return (
      <>
        <div className="panel-surface flex-1 min-h-0 h-full flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-3 sm:px-6 py-3 sm:py-4 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-lg sm:text-xl md:text-2xl font-extrabold leading-tight text-[var(--foreground)]">
                # {activeChannel.name}
              </span>
              {activeChannel.description ? (
                <span className="hidden xs:inline text-[11px] sm:text-xs md:text-sm text-[var(--foreground-secondary)]">
                  – {activeChannel.description}
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                className="btn-icon w-8 h-8 text-[var(--foreground-secondary)]"
                aria-label="Nachrichten durchsuchen"
                title="Nachrichten durchsuchen"
              >
                <Search size={16} />
              </button>
              {me?.isGuest ? (
                <div
                  className="flex items-center gap-2 bg-[var(--border-subtle)] px-2.5 sm:px-3 py-2 rounded-full shrink-0 cursor-default"
                  title="Als Gast siehst du nur die Anzahl, keine Namen"
                >
                  <Users size={16} className="text-[var(--foreground-secondary)]" />
                  <span className="hidden sm:inline text-xs md:text-sm text-[var(--foreground)]">
                    {members.length} Mitglieder
                  </span>
                </div>
              ) : (
                <button
                  onClick={() => setMembersOpen(true)}
                  className="flex items-center gap-2 bg-[var(--border-subtle)] hover:bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)] transition px-2.5 sm:px-3 py-2 rounded-full shrink-0"
                  aria-label="Mitglieder anzeigen"
                >
                  <Users size={16} className="sm:hidden text-[var(--foreground-secondary)]" />
                  <div className="hidden sm:flex -space-x-2">
                    {topAvatars.map((m) => (
                      <div key={m.id} className="relative">
                        <Image
                          src={m.avatar || "/avatar1.png"}
                          alt={m.name}
                          width={24}
                          height={24}
                          className="w-6 h-6 rounded-full object-cover border-2 border-[var(--surface-elevated)]"
                        />
                        <PresenceDot online={!!onlineUids[m.id]} />
                      </div>
                    ))}
                  </div>
                  <span className="hidden sm:inline text-xs md:text-sm text-[var(--foreground)]">
                    {members.length} Mitglieder
                  </span>
                </button>
              )}
            </div>
          </div>

          {searchOpen && (
            <div className="px-3 sm:px-6 py-2 border-b border-[var(--border-subtle)]">
              <div className="input-pill">
                <Search size={14} className="text-[var(--foreground-secondary)]" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  type="text"
                  placeholder="In diesem Channel suchen…"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="btn-icon w-6 h-6 shrink-0 text-[var(--foreground-secondary)]"
                    aria-label="Suche leeren"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
              {q && (
                <p className="text-[11px] text-[var(--foreground-secondary)] mt-1">
                  {filteredChannelMessages.length} Treffer
                </p>
              )}
            </div>
          )}

          <div
            ref={scrollRef}
            className="flex-1 min-h-0 overflow-y-auto px-2 sm:px-4 md:px-6 py-3 md:py-4"
          >
            <div className="mx-auto w-full max-w-3xl">
              <div className="flex flex-col items-center text-center pb-6 mb-4 border-b border-[var(--border-subtle)]">
                <div className="w-16 h-16 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center mb-3">
                  <Hash size={28} className="text-[var(--foreground-secondary)]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                  #{activeChannel.name}
                </h2>
                <p className="text-sm text-[var(--foreground-secondary)] mt-1 max-w-md">
                  Willkommen! Das ist der Anfang von #{activeChannel.name}.
                </p>
                {activeChannel.guestsAllowed ? (
                  <EncryptionBadge
                    detail="Nicht verschlüsselt · für Gäste geöffnet"
                    encrypted={false}
                  />
                ) : (
                  <EncryptionBadge detail="Ende-zu-Ende-verschlüsselt · AES-256-GCM" />
                )}
              </div>

              {activeServer?.id === HOME_SERVER_ID && activeChannel.name === "willkommen" && (
                <HomeWelcomeCard isGuest={!!me?.isGuest} />
              )}

              <MessageList
                key={`channel-${activeChannel.id}`}
                saveContext={{ kind: "channel", channelId: activeChannel.id }}
                messages={filteredChannelMessages}
                reactionsByMessage={channelReactions}
                threadCountByMessage={channelThreadCounts}
                threadMessagesByParent={channelThreadMessages}
                members={members}
                onToggleReaction={toggleReaction}
                onEditMessage={editMessage}
                onDeleteMessage={deleteMessage}
                onSubscribeThread={subscribeThread}
                onSendThreadReply={sendThreadReply}
                onDeleteThreadReply={deleteThreadReply}
                pinnedMessageIds={pinnedMessageIds}
                canPin={activeServer?.myRole === "owner" || activeServer?.myRole === "admin"}
                onPinMessage={pinMessage}
                onUnpinMessage={unpinMessage}
                onGetEditHistory={getMessageEditHistory}
                pollVotesByMessage={pollVotesByMessage}
                onVotePoll={votePoll}
              />
            </div>
          </div>

          {typingUserIds.length > 0 && (
            <p className="px-4 sm:px-6 text-xs text-[var(--foreground-secondary)] italic">
              {typingUserIds
                .map((uid) => members.find((m) => m.id === uid)?.name || "Jemand")
                .join(", ")}{" "}
              {typingUserIds.length === 1 ? "schreibt…" : "schreiben…"}
            </p>
          )}

          <div className="px-2 sm:px-4 md:px-6 pb-4 sm:pb-5 pt-2 border-t border-[var(--border-subtle)]">
            <div className="mx-auto w-full max-w-3xl">
              {me?.isGuest && !activeChannel.guestsAllowed ? (
                <p className="text-sm text-[var(--foreground-secondary)] text-center py-2">
                  Melde dich an, um den vollen Funktionsumfang von Cryptflow nutzen zu können.
                </p>
              ) : activeChannel.announcementOnly &&
              activeServer?.myRole !== "owner" &&
              activeServer?.myRole !== "admin" ? (
                <p className="text-sm text-[var(--foreground-secondary)] text-center py-2">
                  Nur Owner/Admin können in diesem Ankündigungs-Channel schreiben.
                </p>
              ) : (
                <MessageComposer
                  placeholder={`Nachricht an #${activeChannel.name}`}
                  members={members}
                  onTyping={notifyTyping}
                  enablePolls
                  onSend={async (text, mentionedUids) =>
                    await sendMessage(text, mentionedUids)
                  }
                />
              )}
            </div>
          </div>
        </div>

        <MembersModal
          isOpen={membersOpen}
          onClose={() => setMembersOpen(false)}
          channelId={activeChannel.id}
          members={members}
          channelName={activeChannel.name}
          onStartDM={(userId) => {
            if (me?.isGuest) {
              showToast(
                "Direktnachrichten sind nur für registrierte Nutzer verfügbar. Bitte registriere dich.",
                "info"
              );
              return;
            }
            startDMWith(userId);
            setMembersOpen(false);
          }}
        />
      </>
    );
  }

  return (
    <div className="panel-surface flex-1 h-full p-8 sm:p-10 flex items-center justify-center text-center overflow-hidden">
      <div>
        <Image
          src="/Logo.svg"
          alt="Cryptflow Logo"
          width={90}
          height={90}
          className="mx-auto mb-5 sm:mb-6"
        />
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--foreground)] leading-tight">
          Willkommen bei <span className="text-[var(--accent)]">Cryptflow</span>!
        </h1>
        <p className="text-[var(--foreground-secondary)] mt-2 sm:mt-3 text-sm sm:text-base">
          Wähle links einen Channel oder starte einen Direktchat.
        </p>
      </div>
    </div>
  );
}
