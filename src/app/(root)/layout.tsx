import Footer from "@/components/widgetes/Footer";
import Header from "@/components/widgetes/Header";

type Props = { children: React.ReactNode };

export default function layout({ children }: Props) {
  return (
    <div className="max-w-[1920px] mx-auto  relative">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
