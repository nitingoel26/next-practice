import Image from "next/image";
import Link from "next/link";
import HomeImg from "public/home.jpg";
export default function Home() {
  return (
    <div>
      Home Page
      <Image
        src={HomeImg}
        alt="car-factory"
        fill
        style={{
          objectFit: "cover",
        }}
      />
    </div>
  );
}
