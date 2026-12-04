const PRINCIPALS = [
  {
    initials: "JL",
    name: "Jason Li",
    title: "Chief Executive Officer",
    image: "/images/leadership/leader-ceo.jpg",
    bio: "Jason has over 15 years of experience in Southern California real estate development. He oversees the firm's strategic direction, land acquisitions, and joint-venture partnerships, ensuring that every project aligns with the group's integrated vision.",
  },
  {
    initials: "JY",
    name: "Jeremy Yeh",
    title: "Director of Construction",
    image: "/images/leadership/leader-dir.jpg",
    bio: "Jeremy leads our construction teams. A licensed general contractor and structural specialist, he ensures that projects under construction comply with the up-to-date code sections and are delivered on schedule and within clients' budgets.",
  },
  {
    initials: "SS",
    name: "Steven Shi",
    title: "Director of Architecture",
    image: "",
    bio: "Steven leads our design teams. A design and construction specialist, he ensures that design concepts transition seamlessly into quality, buildable structures.",
  },
  {
    initials: "MS",
    name: "Mars Song",
    title: "Senior Project Manager",
    image: "",
    bio: "Mars manages and oversees our complex building projects from preconstruction through closeout, managing schedules and coordinating among our clients, government agencies, subcontractors, and junior project staff.",
  },
];

export default function LeadershipProfile() {
  return (
    <div>
      <p className="text-gray-600 text-sm leading-relaxed max-w-3xl mb-10">
        TianCheng Development Group is led by a team that has taken projects from land to lease-up across
        design, entitlement, and construction.
      </p>

      <div className="space-y-12">
        {PRINCIPALS.map((principal) => (
          <div key={principal.title}>
            <div className="flex items-start gap-6 mb-4">
              <div
                className="w-28 h-28 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center shrink-0 overflow-hidden relative"
                role="img"
                aria-label={`${principal.title} profile photo`}
              >
                {principal.image ? (
                  <img
                    src={principal.image}
                    alt={principal.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xl font-bold text-gray-500">{principal.initials}</span>
                )}
              </div>
              <div className="pt-2">
                <h2 className="text-2xl font-bold text-gray-900">{principal.name}</h2>
                <p className="italic text-gray-600 text-sm mt-1">{principal.title}</p>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed max-w-3xl">{principal.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
