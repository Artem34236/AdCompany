type Props = {
    img: string;
    title: string;
    subtitle: string;
};

export default function PortfolioCard({ title, img, subtitle}: Props) {
  return (
    <div className="max-w-[375px] rounded-[18px] overflow-hidden relative min-h-[88px] mx-auto w-full">
      <div>
        <img src={img} className="w-full max-w-[375px] lg:h-[360px] h-[325px]" alt="cardImage" />
      </div>
      <div className="bg-[#E6E6E6] flex flex-col justify-center lg:h-[90px] h-[60px] items-center p-5 gap-1 w-full">
        <h4 className="lg:text-[18px] text-[14px] uppercase">{title}</h4>
        <p className="text-[#999999] lg:text-[14px] text-[12px]">{subtitle}</p>
      </div>
    </div>
  );
}
