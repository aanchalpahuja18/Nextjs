import { Bebas_Neue } from "next/font/google";


const bebasFont = Bebas_Neue({
  weight: "400",
  subsets: ["latin"]
})
export default function Home() {
  return (
    <div>
      <h1>Bebas Neue Font</h1>
      <p className={`${bebasFont.className}`}>Welcome to the Home Page</p>
    </div>
  );
}
