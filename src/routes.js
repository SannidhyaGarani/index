// Central dynamic route registry mapping all header subpages, departments, schemes, and services.
import departmentsData from "./content/departments/departments.json";
import aboutData from "./content/about/about.json";
import schemesData from "./content/schemes/schemes.json";
import servicesData from "./content/services/services.json";

const stripTrailing = (p) => p.replace(/\/+$/, "") || "/";

export const DEPARTMENT_ROUTES = departmentsData.departments.map((dept) => ({
  path: stripTrailing(dept.slug),
  slug: dept.slug,
}));

export const DIRECTORY_PATHS = ["/other", "/departments", "/all-departments"];

export const SIMPLE_ROUTES = [
  ...aboutData.pages.flatMap((p) => [
    { path: stripTrailing(p.slug), slug: p.slug },
    ...(p.aliases || []).map((a) => ({ path: stripTrailing(a), slug: p.slug })),
  ]),
  { path: "/special-school", slug: "/special-school/" },
];

export const SCHEME_ROUTES = [
  ...schemesData.directories.map((d) => ({ path: stripTrailing(d.slug), slug: d.slug })),
  ...schemesData.schemes.map((s) => ({ path: stripTrailing(s.slug), slug: s.slug })),
];

export const SERVICE_ROUTES = servicesData.pages.flatMap((p) => [
  { path: stripTrailing(p.slug), slug: p.slug },
  ...(p.aliases || []).map((a) => ({ path: stripTrailing(a), slug: p.slug })),
]);
