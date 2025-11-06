type Props = {
  svg?: string;
  title: string;
  description: string;
};

export default function TransparentCard({ svg, title, description }: Props) {
  return (
    <div className="max-w-[250px] md:mx-auto">
      <div className="p-2.5 border-x-3 border-[#42980C] w-max mb-5 mx-auto">
        <img src={svg} alt="CardImage" />
      </div>
      <div>
        <h5 className="text-[16px] text-white mb-3">{title}</h5>
        <p className="text-[14px] text-white leading-7">{description}</p>
      </div>
    </div>
  );
}
