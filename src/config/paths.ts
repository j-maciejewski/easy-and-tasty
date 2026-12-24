export enum Path {
  // App
  HOME = "/",
  ARTICLES = "/articles",
  ALL_RECIPES = "/all-recipes",
  CUISINES = "/cuisines",
  CATEGORIES = "/categories",
  INGREDIENTS = "/ingredients",
  MENUS = "/menus",
  RECIPE = "/recipe",
  ACCOUNT = "/account",
  CONTACT = "/contact",
  FAQ = "/faq",
  PRIVACY_POLICY = "/privacy-policy",
  // An article, so its text stays editable in the dashboard
  KITCHEN_CONVERSIONS = "/kitchen-conversions",

  // Auth
  LOGIN = "/login",
  SIGN_UP = "/sign-up",
  RESET_PASSWORD = "/reset-password",
  VERIFY_EMAIL = "/verify-email",
  POST_LOGIN = "/post-login",

  // Dashboard
  DASHBOARD = "/dashboard",
  DASHBOARD_RECIPES = "/dashboard/recipes",
  DASHBOARD_CUISINES = "/dashboard/cuisines",
  DASHBOARD_CATEGORIES = "/dashboard/categories",
  DASHBOARD_USERS = "/dashboard/users",
  DASHBOARD_EMAILS = "/dashboard/emails",
  DASHBOARD_ARTICLES = "/dashboard/articles",
  DASHBOARD_MENUS = "/dashboard/menus",
  DASHBOARD_NAVIGATION = "/dashboard/navigation",
  DASHBOARD_HOME_SECTIONS = "/dashboard/home-sections",
  DASHBOARD_SEO = "/dashboard/seo",
  DASHBOARD_COMMENTS = "/dashboard/comments",
  DASHBOARD_REPORTS = "/dashboard/reports",
  DASHBOARD_MEDIA = "/dashboard/media",
  DASHBOARD_BROKEN_CONTENT = "/dashboard/broken-content",
  DASHBOARD_TRACKING = "/dashboard/tracking",
  DASHBOARD_EMAIL_TEMPLATES = "/dashboard/emails/templates",
  DASHBOARD_AUDIT = "/dashboard/audit",
  DASHBOARD_NEWSLETTER = "/dashboard/emails/newsletter",
}

export const getDashboardRecipePath = (id: number | "new") =>
  `${Path.DASHBOARD_RECIPES}/${id}`;

export const getDashboardArticlePath = (id: number | "new") =>
  `${Path.DASHBOARD_ARTICLES}/${id}`;

export const getDashboardMenuPath = (id: number | "new") =>
  `${Path.DASHBOARD_MENUS}/${id}`;

export const getDashboardRecipeStatsPath = (id: number) =>
  `${getDashboardRecipePath(id)}/stats`;

export const getDashboardArticleStatsPath = (id: number) =>
  `${getDashboardArticlePath(id)}/stats`;
