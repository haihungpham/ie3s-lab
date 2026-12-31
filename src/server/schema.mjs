/* What can be edited, and with which kind of field. Used by the admin page and checked again by the server before anything is saved.
   A top-level field of a content file that is not listed here is kept as it is. */
const f = (type, name, label, more = {}) => ({ type, name, label, ...more }), no = { required: false };
const show = f("boolean", "show", "Show on the website", { ...no, default: true });
const order = f("number", "order", "Order", { ...no, default: 1000, int: true, hint: "Smaller comes first" });
const web = { pattern: ["^https?://.+", "start with https://"] };
const lines = (name, label, more = {}) => f("list", name, label, { ...no, hint: "One on each line", ...more });
const page = (name, label, fields) => f("object", name, label, { collapsed: true, fields: [f("string", "title", "Page title"), f("text", "lead", "Introduction"), ...fields] });
const closing = [f("string", "cta_title", "Green band: title"), f("text", "cta_text", "Green band: text")];
const picture = "Only pictures the lab may publish. Without one, the lab logo is shown.";

const schema = [
  { name: "news", label: "News", one: "News item", folder: "src/content/news", images: "public/images/news", fields: [
    show, f("string", "title", "Title"), f("date", "date", "Date"), f("text", "summary", "Summary", { hint: "One or two sentences" }),
    f("select", "category", "Category", { ...no, options: ["Achievements", "Events", "Research", "Technology", "Lab News"] }),
    f("image", "image", "Picture", { ...no, hint: "Lying, 2100 x 900 or similar. " + picture }),
    f("relation", "author", "Lead researcher", { ...no, collection: "people" }), f("relation", "projects", "Related projects", { ...no, collection: "projects", multiple: true }),
    lines("tags", "Topics"), f("markdown", "body", "Full story") ] },
  { name: "people", label: "People", one: "Person", about: "List only people who agreed to appear on the website.", folder: "src/content/people", images: "public/images/people", fields: [
    show, f("string", "name", "Name"), f("string", "role", "Role"),
    f("select", "category", "Group", { hint: "The part of the Team page that shows this person", default: "Researcher", options: [{ value: "Leadership", label: "Principal investigators" }, { value: "Researcher", label: "Researchers" }, { value: "Lab Management", label: "Lab management" }, { value: "Research Assistants", label: "Research assistants" }, "Students", { value: "Collaborator", label: "Collaborators" }, "Alumni"] }),
    f("select", "collaborator_type", "Collaborator from", { ...no, hint: "Only for collaborators", options: [{ value: "Academy (Internal)", label: "Within VinUniversity" }, { value: "Academy (External)", label: "Other universities and institutes" }, "Industry"] }),
    f("string", "affiliation", "Institution", no), f("text", "bio", "Short text"),
    f("image", "cover_image", "Portrait", { ...no, hint: "Upright, about 800 x 1000, face in the middle" }),
    f("string", "email", "Email", { ...no, pattern: ["^[^\\s@]+@[^\\s@]+$", "not an email address"] }), f("string", "education", "Education", no), f("date", "join_date", "In the lab since", no),
    f("string", "scholar_url", "Google Scholar page", { ...no, ...web }), f("relation", "projects", "Projects", { ...no, collection: "projects", multiple: true }),
    f("string", "department", "Department", { ...no, hint: "This and the next three are shown for principal investigators" }), f("string", "office", "Office", no), f("string", "phone", "Phone", no),
    f("list", "experience", "Professional experience", { ...no, label_singular: "Position", summary: "{{fields.period}}: {{fields.role}}", fields: [f("string", "period", "Years"), f("string", "role", "Position"), f("string", "place", "Where")] }), order ] },
  { name: "projects", label: "Projects", one: "Project", about: "Leave out what a sponsor or partner has not agreed to show.", folder: "src/content/projects", images: "public/images/projects", fields: [
    show, f("string", "title", "Title"), f("string", "shortTitle", "Short name", { ...no, hint: "Shown on the Team page" }), f("text", "summary", "Summary"),
    f("select", "status", "Status", { options: ["ongoing", "planned", "completed"], default: "ongoing" }), f("string", "category", "Domain", { hint: "Projects with the same domain are shown as related" }),
    f("string", "year", "Year", no), f("string", "duration", "Duration", no), f("number", "trl", "Readiness level (TRL)", { ...no, min: 1, max: 9, int: true }), f("string", "funding", "Funding", no),
    f("image", "coverImage", "Cover picture", { ...no, hint: "Lying, 1600 x 900. " + picture }), f("image", "heroImage", "Picture on the project page", { ...no, hint: "1600 x 1200. " + picture }),
    f("object", "lead", "Lead", { hint: "For more than one, put commas between names, and between roles", fields: [f("string", "name", "Name"), f("string", "role", "Role", no)] }),
    f("list", "team", "Team", { ...no, label_singular: "Member", summary: "{{fields.name}}: {{fields.role}}", fields: [f("string", "name", "Name"), f("string", "role", "Role", no), f("image", "avatar", "Portrait", no)] }),
    f("text", "problem", "The challenge"), f("list", "challengeLabels", "Challenge, short points", { ...no, label_singular: "Point", fields: [f("string", "text", "Text"), f("hidden", "color")] }),
    f("text", "solution", "The solution", no), lines("solutionNodes", "Solution, short points"), lines("objectives", "Objectives"),
    f("list", "outputs", "Key deliverables", { ...no, label_singular: "Deliverable", summary: "{{fields.label}} ({{fields.status}})", fields: [f("string", "label", "Text"), f("select", "status", "Status", { default: "planned", options: [{ value: "done", label: "Completed" }, { value: "ongoing", label: "Ongoing" }, { value: "planned", label: "Planned" }] })] }),
    lines("partners", "Partners"), lines("tags", "Topics", { hint: "One on each line. A topic that two or more projects share becomes a filter." }),
    f("object", "links", "Links", { ...no, collapsed: true, fields: [["projectPage", "Project page"], ["dataset", "Dataset"], ["publication", "Publication"], ["demo", "Demo"], ["github", "GitHub"]].map(([n, l]) => f("string", n, l, { ...no, ...web })) }), order ] },
  { name: "publications", label: "Publications", one: "Publication", folder: "src/content/publications", images: "public/images/publications", fields: [
    show, f("string", "title", "Title"), f("text", "authors", "Authors", { hint: "As printed in the paper, with commas between names" }), f("string", "venue", "Journal or conference"), f("number", "year", "Year", { min: 1990, max: 2100, int: true }),
    f("string", "doi", "Link to the paper", { ...no, ...web, hint: "The DOI link if there is one: https://doi.org/..." }), f("string", "code", "Link to the code", { ...no, ...web }),
    f("image", "image", "Picture", { ...no, hint: picture }), f("text", "abstract", "Abstract", no), lines("tags", "Topics"), order ] },
  { name: "courses", label: "Courses", one: "Course", folder: "src/content/courses", images: "public/images/courses", fields: [
    show, f("string", "title", "Title"), f("string", "level", "Level"), f("string", "semester", "When"), f("string", "instructor", "Lead instructor"), f("text", "description", "Text"),
    f("image", "image", "Picture", { ...no, hint: picture }), lines("outcomes", "What you will learn"), f("string", "syllabusUrl", "Link to the syllabus", { ...no, ...web }), order ] },
  { name: "positions", label: "Positions", one: "Position", folder: "src/content/positions", images: "public/images/positions", fields: [
    show, f("string", "title", "Title"), f("string", "type", "Kind of position"), f("string", "deadline", "Deadline"), f("text", "summary", "Text"),
    f("image", "image", "Picture", { ...no, hint: picture }), lines("requirements", "Requirements"), order ] },
  { name: "partners", label: "Partners", one: "Partner", about: "Show a logo only after the partner has agreed.", folder: "src/content/partners", images: "public/images/partners", fields: [
    show, f("string", "name", "Name"), f("image", "logo", "Logo"), f("string", "website", "Website", web), order ] },
  { name: "website", label: "Pages & settings", one: "Page", folder: "src/content/website", images: "public/images/pages", files: [
    { id: "pages", label: "Page texts", fields: [
      page("home", "Home", [f("list", "areas", "Research areas", { label_singular: "Area", fields: [f("string", "title", "Title"), f("text", "text", "Text")] }), ...closing]),
      f("object", "about", "About", { collapsed: true, fields: [f("string", "title", "Page title"), f("string", "heading", "Heading"), lines("story", "Story", { required: true, hint: "One paragraph on each line" }), f("image", "picture", "Picture", { ...no, hint: picture }), f("string", "picture_text", "What the picture shows", { ...no, hint: "Read aloud to blind visitors" }),
        f("list", "capabilities", "What we do", { label_singular: "Item", fields: [f("string", "title", "Title"), f("text", "text", "Text")] }), f("string", "cta_title", "Green band: title")] }),
      page("team", "Team", [f("text", "within", "Collaborators within VinUniversity"), f("text", "universities", "Collaborators at other universities"), f("text", "industry", "Collaborators from industry")]),
      page("projects", "Projects", closing), page("publications", "Publications", [f("text", "empty", "Shown while the list is empty")]), page("news", "News", []),
      page("courses", "Courses", [f("string", "seminar_title", "Seminar: title"), f("text", "seminar_text", "Seminar: text"), f("list", "speakers", "Scheduled speakers", { ...no, label_singular: "Speaker", summary: "{{fields.date}}: {{fields.name}}", fields: [f("string", "date", "Date"), f("string", "name", "Name"), f("string", "topic", "Topic")] })]),
      page("positions", "Positions", closing),
      page("involved", "Get involved", [f("list", "options", "Ways to get involved", { label_singular: "Option", fields: [f("string", "title", "Title"), f("string", "text", "Text"), f("string", "button", "Link text"), f("string", "link", "Leads to", { pattern: ["^(/|#|https?://)", "start with / or https://"] })] }),
        f("string", "inquiry_title", "Form: title"), f("text", "inquiry_text", "Form: text"), f("string", "visit_title", "Visit: title"), f("text", "visit_address", "Visit: address")]),
      page("contact", "Contact", closing) ] },
    { id: "site", label: "Settings", fields: [
      f("string", "name", "Short name"), f("string", "fullName", "Full name"), f("text", "vision", "Vision"), f("text", "mission", "Mission", { hint: "Shown at the top of the About page" }), f("text", "footer", "Text at the bottom of every page"),
      f("object", "contact", "Contact", { collapsed: false, fields: [f("string", "email", "Email", { pattern: ["^[^\\s@]+@[^\\s@]+$", "not an email address"] }), f("string", "phone", "Phone", no), f("string", "address", "Address")] }),
      f("object", "socials", "Social media", { collapsed: false, fields: [["linkedin", "LinkedIn"], ["github", "GitHub"], ["twitter", "Twitter"]].map(([n, l]) => f("string", n, l, { ...no, ...web })) }),
      f("object", "search", "Search engines", { collapsed: false, fields: [f("string", "title", "Title"), f("text", "description", "Description")] }) ] } ] },
];
export default schema;
