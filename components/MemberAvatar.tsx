// Static placeholder for FE-30's own member-avatar circle (first letter, their own photo once
// that ticket builds it). FE-30 isn't built yet, so this only needs drawing once, here, as a
// plain circle — see FE-08 ticket text.
export default function MemberAvatar({ initial, size = 32 }: { initial: string; size?: number }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "var(--mint)",
        color: "var(--mintink)",
        display: "grid",
        placeItems: "center",
        fontSize: size * 0.42,
        fontWeight: 650,
        flex: "none",
      }}
    >
      {initial}
    </div>
  );
}
