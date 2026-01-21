import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />

      <main className="max-w-6xl mx-auto px-4">
        {children}
      </main>

      <Footer />
    </>
  );
}
