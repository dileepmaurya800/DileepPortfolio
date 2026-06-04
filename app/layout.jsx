import "./globals.css";

export const metadata = {
  title: "Video game digital marketing agency",
  description: "We are a Video game digital marketing agency.",
};

export const viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main id="app">{children}</main>
      </body>
    </html>
  );
}
