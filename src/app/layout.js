
import "./globals.css";


export const metadata = {
  title: "Syed Mohammad Abbas Rizvi Prtoflio",
  description: "A portfolio of Syed Mohammad Abbas Rizvi, showcasing projects and skills in web development and problem solving skills with C++ .",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
