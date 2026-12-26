import type { z } from "zod";
import type * as schemas from "../schemas/user.schema.js";

export type createUserSchema = z.infer<typeof schemas.createUserSchema>;

export type uploadUserResumeSchema = z.infer<typeof schemas.uploadUserResumeSchema>;

export type getUserOrganizationsSchema = z.infer<typeof schemas.getUserOrganizationsSchema>;

export type getDashboardDataSchema = z.infer<typeof schemas.getDashboardDataSchema>;

export type getUserResumeSchema = z.infer<typeof schemas.getUserResumeSchema>;

export type switchContextSchema = z.infer<typeof schemas.switchContextSchema>;

export type getUserDashOverviewSchema = z.infer<typeof schemas.getUserDashOverviewSchema>;

export type getPublicReportSchema = z.infer<typeof schemas.getPublicReportSchema>;

export type getUserInvitationsSchema = z.infer<typeof schemas.getUserInvitationsSchema>;

export type getUserInvitationSchema = z.infer<typeof schemas.getUserInvitationSchema>;

export type readUserNotificationSchema = z.infer<typeof schemas.readUserNotificationSchema>;

export type getUserNotificationsSchema = z.infer<typeof schemas.getUserNotificationsSchema>;