import Image from "next/image";
import Link from "next/link";
import Prova from "@/components/Prova";
import Iscrizione from "@/components/Iscrizione";

export default function Home() {
  return (
    <>
      <h1 className="bg-green-500 ">Ciao a tutti!</h1>
      <Link
        href={"Contatti"}
        className="inline-block mt-3 bg-amber-500 p-2 rounded-lg shadow-lg "
      >
        Bottone
      </Link>

      <Prova></Prova>
      <Iscrizione></Iscrizione>
    </>
  );
}
