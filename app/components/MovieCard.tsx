"use client";
import { useRouter } from "next/navigation";

type Props = {
  id: number;
  title: string;
  image: string;
};

export default function MovieCard({ id, title, image }: Props) {
  const router = useRouter();

  const handleClick = () => {
    router.push("/login"); // Redirect if not logged in
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-white rounded-2xl shadow-md hover:scale-105 transition-transform duration-300"
    >
      <img src={image} alt={title} className="w-full h-64 object-cover rounded-t-2xl" />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>
    </div>
  );
}
