import { capitalize } from "@/utils";

const contentLabels = (noun: string, plural: string) => {
  const Noun = capitalize(noun);

  return {
    [`${noun}.add${Noun}`]: `Added ${noun}`,
    [`${noun}.edit${Noun}`]: `Edited ${noun}`,
    [`${noun}.publish${Noun}`]: `Published ${noun}`,
    [`${noun}.unpublish${Noun}`]: `Unpublished ${noun}`,
    [`${noun}.delete${Noun}`]: `Deleted ${noun}`,
    [`${noun}.bulkSetPublished`]: `Changed status of ${plural}`,
    [`${noun}.bulkDelete`]: `Deleted ${plural}`,
  };
};

export const ACTION_LABELS: Record<string, string> = {
  ...contentLabels("recipe", "recipes"),
  ...contentLabels("article", "articles"),
  ...contentLabels("menu", "menus"),
  ...contentLabels("category", "categories"),
  ...contentLabels("cuisine", "cuisines"),
  "comment.deleteCommentsByUser": "Deleted all comments by user",
  "comment.deleteComments": "Deleted comments",
  "report.resolveReport": "Resolved report",
  "report.reopenReport": "Reopened report",
  "report.deleteReport": "Deleted report",
  "user.setUserRole": "Changed role",
  "user.deleteUser": "Deleted user",
  "user.sendEmail": "Sent email to user",
  "user.resendVerification": "Resent verification email",
  "user.deleteStaleUnverified": "Deleted unverified users",
  "email.sendTest": "Sent test email",
  "newsletter.send": "Sent digest",
  "newsletter.sendBroadcast": "Sent broadcast",
  "media.deleteMedia": "Deleted media",
  "home.updateSections": "Updated home page",
  "navigation.updateNavigation": "Updated navigation",
  "seo.updateSeoConfig": "Updated SEO",
  "recipe.bulkAddCategory": "Added category to recipes",
  "recipe.bulkAddCuisine": "Added cuisine to recipes",
};
