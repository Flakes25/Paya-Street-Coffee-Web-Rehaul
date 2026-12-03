import { getArtTone } from "../../utils/artTones";
import { getImageUrl } from "../../utils/imageLookup";

export default function TeamMemberCard({ member }) {
  const palette = getArtTone(member.tone);
  const photoUrl = getImageUrl("team", member.id);

  return (
    <article className="card h-100 border-0 shadow-sm text-center p-4">
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={`${member.firstName}, ${member.role}`}
          className="rounded-circle img-cover mx-auto mb-3"
          style={{ width: "6rem", height: "6rem" }}
          loading="lazy"
        />
      ) : (
        <div
          className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold fs-1"
          style={{
            width: "6rem",
            height: "6rem",
            backgroundColor: palette.background,
            color: palette.foreground,
          }}
          aria-hidden="true"
        >
          {member.firstName.charAt(0)}
        </div>
      )}
      <h3 className="h5 mb-1">{member.firstName}</h3>
      <p className="text-primary fw-semibold small mb-2">{member.role}</p>
      <p className="text-body-secondary small mb-0">{member.bio}</p>
    </article>
  );
}