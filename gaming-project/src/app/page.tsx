import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      Home Page of games project <br /> <br />
      <Link href="/games" className="bg-red-700 text-white p-2 rounded-md">Games Page</Link>
    </div>
  );
}
