/**
 * Mail Utility: Secure Nodemailer Configuration
 * 
 * This module provides a server-side only email transporter for the CodeFacts application.
 * 
 * SECURITY NOTES:
 * ✓ All SMTP credentials are loaded from environment variables (.env.local)
 * ✓ This module is server-side only - never exported to client components
 * ✓ Credentials are never logged or exposed in responses
 * ✓ Environment validation ensures credentials are present before sending emails
 * ✓ Office365 SMTP configuration used for production reliability
 * ✓ No NEXT_PUBLIC_ prefix used (keeps secrets server-side)
 * 
 * Environment Variables Required:
 * - SMTP_HOST: Office365 SMTP server (smtp.office365.com)
 * - SMTP_PORT: Office365 SMTP port (587 - uses STARTTLS, not TLS)
 * - SMTP_USER: Office365 email address for authentication
 * - SMTP_PASSWORD: Office365 password or app-specific password
 * - CONTACT_RECIPIENT: Email address to receive contact form submissions
 * - CAREERS_RECIPIENT (optional): Email address for job applications (falls back to CONTACT_RECIPIENT)
 * 
 * Usage:
 * import { getMailTransporter, validateMailConfig } from "@/lib/mail";
 * 
 * // In your API route (server-side only):
 * export async function POST(req: Request) {
 *   try {
 *     validateMailConfig();
 *     const transporter = getMailTransporter();
 *     await transporter.sendMail({...});
 *   } catch (error) {
 *     // Handle error
 *   }
 * }
 */

import nodemailer, { type Transporter } from "nodemailer";

/**
 * Interface for mail configuration validation
 */
interface MailConfig {
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpPassword: string;
  contactRecipient: string;
  careersRecipient?: string;
}

/**
 * Cached transporter instance (singleton pattern)
 * This prevents creating multiple transporter instances and improves performance
 */
let _transporter: Transporter | null = null;

/**
 * Validates all required environment variables for email sending
 * Throws descriptive errors if any required configuration is missing
 * 
 * @throws Error if required environment variables are missing or invalid
 */
export function validateMailConfig(): MailConfig {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPortStr = process.env.SMTP_PORT?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPassword = process.env.SMTP_PASSWORD?.trim();
  const contactRecipient = process.env.CONTACT_RECIPIENT?.trim();
  const careersRecipient = process.env.CAREERS_RECIPIENT?.trim();

  // Validate SMTP_HOST
  if (!smtpHost) {
    throw new Error(
      "Missing environment variable: SMTP_HOST. " +
      "Please configure your .env.local file with Office365 SMTP settings."
    );
  }

  // Validate SMTP_PORT and convert to number
  if (!smtpPortStr) {
    throw new Error(
      "Missing environment variable: SMTP_PORT. " +
      "For Office365, use port 587 with STARTTLS."
    );
  }

  let smtpPort: number;
  try {
    smtpPort = Number(smtpPortStr);
    if (isNaN(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
      throw new Error("Invalid port number");
    }
  } catch {
    throw new Error(
      `Invalid environment variable: SMTP_PORT must be a number between 1-65535, got "${smtpPortStr}"`
    );
  }

  // Validate SMTP_USER
  if (!smtpUser) {
    throw new Error(
      "Missing environment variable: SMTP_USER. " +
      "Please provide your Office365 email address."
    );
  }
  if (!smtpUser.includes("@")) {
    throw new Error(
      "Invalid environment variable: SMTP_USER must be a valid email address."
    );
  }

  // Validate SMTP_PASSWORD
  if (!smtpPassword) {
    throw new Error(
      "Missing environment variable: SMTP_PASSWORD. " +
      "For Office365, you may need to use an app-specific password."
    );
  }
  if (smtpPassword.length < 6) {
    throw new Error(
      "Invalid environment variable: SMTP_PASSWORD seems too short. " +
      "For Office365, app-specific passwords are typically 16 characters."
    );
  }

  // Validate CONTACT_RECIPIENT
  if (!contactRecipient) {
    throw new Error(
      "Missing environment variable: CONTACT_RECIPIENT. " +
      "Please specify where to send contact form submissions."
    );
  }
  if (!contactRecipient.includes("@")) {
    throw new Error(
      "Invalid environment variable: CONTACT_RECIPIENT must be a valid email address."
    );
  }

  return {
    smtpHost,
    smtpPort,
    smtpUser,
    smtpPassword,
    contactRecipient,
    careersRecipient,
  };
}

/**
 * Gets or creates a Nodemailer transporter instance
 * Uses singleton pattern to reuse the same transporter for multiple sends
 * 
 * IMPORTANT: This function must only be called from server-side code (API routes, Server Actions)
 * Never export this to client components.
 * 
 * @returns Nodemailer Transporter instance configured for Office365 SMTP
 * @throws Error if environment variables are not configured
 */
export function getMailTransporter(): Transporter {
  if (_transporter) {
    return _transporter;
  }

  const config = validateMailConfig();

  // Create transporter with Office365 SMTP configuration
  // - host: Office365 SMTP server
  // - port: 587 (STARTTLS - upgrade from unencrypted to encrypted)
  // - secure: false (because we use STARTTLS on port 587, not TLS on port 465)
  // - auth: SMTP authentication credentials
  _transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: false, // Use STARTTLS (port 587), not TLS (port 465)
    auth: {
      user: config.smtpUser,
      pass: config.smtpPassword,
    },
  });

  return _transporter;
}

/**
 * Gets the contact form recipient email address
 * Useful for all routes that need to know where to send contact emails
 * 
 * @returns Contact recipient email address
 * @throws Error if not configured in environment
 */
export function getContactRecipient(): string {
  const config = validateMailConfig();
  return config.contactRecipient;
}

/**
 * Gets the careers/jobs recipient email address
 * Falls back to contact recipient if not specifically configured
 * 
 * @returns Careers recipient email address
 * @throws Error if neither CAREERS_RECIPIENT nor CONTACT_RECIPIENT is configured
 */
export function getCareersRecipient(): string {
  const config = validateMailConfig();
  return config.careersRecipient || config.contactRecipient;
}

/**
 * Gets the SMTP user email (from/sender address)
 * This is the email used in the "from" field of outgoing emails
 * 
 * @returns SMTP user email address
 * @throws Error if not configured in environment
 */
export function getSmtpUser(): string {
  const config = validateMailConfig();
  return config.smtpUser;
}
