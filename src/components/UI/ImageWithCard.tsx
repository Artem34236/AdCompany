type Props = {
  mainImg: string;
  secondImg: string;
  title: string;
  description: string;
  className?:string
};

export default function ImageWithCard({
  mainImg,
  secondImg,
  description,
  title,
  className
}: Props) {
  return (
    <div className={"max-w-[374px] max-h-[488px] rounded-lg overflow-hidden relative" + " " + (className ? className : "")}>
      <img className="w-full h-full" src={mainImg} alt="mainImg" />
      <div className="bg-[#FFFFFF] absolute bottom-0 right-0 p-6 max-w-[270px] rounded-lg h-[265px] flex flex-col justify-end">
        <img className="mb-[22px] max-w-[62px]" src={secondImg} alt="secondImg" />
        <h5 className="text-[16px] mb-2.5 max-w-[210px] uppercase">{title}</h5>
        <p className="text-[#d9d9d9] max-w-[200px]">{description}</p>
      </div>
    </div>
  );
}
