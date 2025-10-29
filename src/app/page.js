import React from "react";
import Dummytext from "@/components/Dummytext";
import Navbar from "@/components/Navbar";
import Section2 from "@/components/Section2";
import Test from "@/components/Test";
import Gallerysection from "@/components/Gallerysection";
import { TbToolsOff } from "react-icons/tb";
import { FaBriefcaseMedical } from "react-icons/fa";
import { MdSettingsSuggest } from "react-icons/md";

function HomePage() {
  return (
    <div className="bg-[#07075a] text-white min-h-screen">
      <Test />
      <Navbar />
      <Section2 />

     <div className="flex justify-center gap-6 mt-10 flex-wrap">
  <Dummytext
    title="section 1"
    Icon={<TbToolsOff className="h-12 w-12 text-black" />}
    description="Lorem ipsum dolor sit amet consectetur adipisicing elit..."
    subTitle="Dummy text"
  />
  <Dummytext
    title="section 2"
    Icon={<FaBriefcaseMedical className="h-12 w-12 text-black" />}
    description="Lorem ipsum dolor sit amet consectetur adipisicing elit..."
    subTitle="Dummy text"
  />
  <Dummytext
    title="section 3"
    Icon={<MdSettingsSuggest className="h-12 w-12 text-black" />}
    description="Lorem ipsum dolor sit amet consectetur adipisicing elit..."
    subTitle="Dummy text"
  />
</div>


      <Gallerysection />
    </div>
  );
}

export default HomePage;


