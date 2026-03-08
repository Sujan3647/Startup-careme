"use client"
import Hero from "./_components/Hero";
import CategorySearch from "./_components/CategorySearch";
import DoctorList from "./_components/DoctorList";
import SessionPlans from "./_components/SessionPlans";
import GlobalApi from "./_services/GlobalApi";
import { useEffect, useState } from "react";

export default function Home() {
  const [doctorList, setDoctorList] = useState([]);

  useEffect(() => {
    GlobalApi.getDoctorList().then((resp) => {
      setDoctorList(resp.data);
    });
  }, []);

  return (
    <div>
      <Hero />
      <CategorySearch />
      <DoctorList doctorList={doctorList} />
      <SessionPlans />
    </div>
  );
}
