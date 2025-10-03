import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header/Header";
import Footer from "./_components/Footer/Footer";
import Head from "next/head";

const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "Athena Sols | Digital Transformation Experts",
  description:
    "Athena Sols offers a wide range of digital services including Web Development, Chatbot Development, Custom Software Development, and more. Empower your business with our cutting-edge solutions.",
};
<Head>
  <title>{metadata.title}</title>
  <meta name="description" content={metadata.description} key="desc" />
  <meta
    name="keywords"
    content="web development, chatbot development, custom software development, digital transformation, convert wordpress to reactjs, convert wordpress to nextjs, reactjs to wordpress, nextjs to wordpress, psd to reactjs, psd to nextjs, figma to reactjs, figma to nextjs, Athena Sols"
  />
  <meta name="author" content="Athena Sols" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</Head>;
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
