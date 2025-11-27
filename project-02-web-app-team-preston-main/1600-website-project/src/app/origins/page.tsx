"use client";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import "../../../firebase";
import Image from 'next/image'
import { useState } from 'react';
import Link from "next/link";


export default function Page() {

        return (
            <main>
        <h1 className="text-[50px]">Welcome to my origins. In this page, I'm going to explain where I'm from and how I got here. </h1>
        <h1><br /></h1>
        <h1 className="text-[50px]"> I'm from Reserve, Louisiana right in St. John The Baptist Parish.</h1>
        <h1><br /></h1>
        <img
        src="/images/myparish.webp"
        />
        <h1 className="text-[50px]">I lived in Louisiana my whole life. I almost rarely left the state. Pretty much all of my family is here, and I love this state, its food, and its culture.</h1>
        <img
        src="/images/mystate.webp"
        />
        <h1 className="text-[50px]">One unique thing about me is that I was online schooled for around 8 years. I went to Universtiy View Academy in Baton Rouge, where most of my school work and achievements were done behind a computer screen. I even did a commercial for it, hence why I'm in one of those pictures.</h1>
        <img
        src="/images/myhighschool.webp"
        />
        <h1 className="text-[50px]">And yeah I worked really hard in high school, and my achievements allowed me to get into Tulane, where I'm currently attending. It's been quite the journey, and I'm glad I dediced to come here.</h1>
        <img
        src="/images/mycollege.webp"
        />
        <h1><br /></h1>
        <h1 className="text-[50px]">That's pretty much how I got here creating this project.</h1>
        <h1><br /></h1>
        <Link href={'/signed-in'} className="text-[50px] bg-indigo-700 hover:bg-indigo-500 text-white font-bold py-8 px-30 rounded focus:outline-none focus:shadow-outline" type="submit">
        Back To Overview
        </Link>
        </main>
        )
    }