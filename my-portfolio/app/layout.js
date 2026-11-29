import "./globals.css";
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: "Ayush Kushwaha | Cloud & DevOps Analyst",
  description:
    "Portfolio of Ayush Kushwaha, Cloud & DevOps Analyst at HCLTech, specializing in AWS, Terraform, Ansible, Jenkins, Docker, Kubernetes, and infrastructure automation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
