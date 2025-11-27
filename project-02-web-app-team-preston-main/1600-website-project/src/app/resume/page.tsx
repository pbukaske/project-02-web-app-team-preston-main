"use client";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import "../../../firebase";
import Image from 'next/image'
import { useState } from 'react';
import Link from "next/link";

export default function Page() {

        return (
            <main>
                <h1 className="text-[50px]">Welcome to my resume. In this page, I will describe all of my work so far in my college career.</h1>
                <h1><br /></h1>
                    <img
                src="/images/myresume.png"
                    />
        <h1 className="text-[50px]">For starters, let's begin with my time as a Wave Leader. This was my favorite campus involvement. I had tons of fun and it helped me develop my identity as a Tulane student. I guided 20 first-year students into their transition as Tulane students, facilitating discussion, building community, and aiding their off campus excursions with full time staff. I will also be a Spring Wave Leader next semester!</h1>
        <img
        src="/images/measawaveleader.jpeg"
        />
        <h1><br /></h1>
        <h1 className="text-[50px]">Alongside with being a Wave Leader, I'm also a TIDES Peer Mentor. I attend weekly TIDES classes with a cohort of 12 students, delivering presentations about wellbeing, resources, and success. Additionally, I plan events for my students, do two rounds of 1 on 1's, and attend every field trip that the TIDES offers them.</h1>
        <h1><br /></h1>
        <h1 className="text-[50px]">I additionally have a part time job with Tulane Housing & Residence Life as a Facilities Assistant. I manage university furniture, inventory, and master keys to facilitate a safe and efficient residential community for students and staff living on campus.</h1>
        <h1><br /></h1>
        <h1 className="text-[50px]">Lastly, this summer, I served as a Campus-Life Aide for Tulane Pre-College Programs. I assisted staff with three cohorts of hundreds of high schoolers, leading meetings with the students, hosting events for them, delivering tours, and overseeing their wellbeing and safety during their time on campus.</h1>
        <h1><br /></h1>
        <h1 className="text-[50px]">That's pretty much it for work experience. For campus involvements, I was also the Director of Community Engagement for Warren Hall when I lived there. I was responsible for planning and hosting events for Warren Hall, reaching out to local restaurants, and making sure people attended the events.</h1>
        <h1><br /></h1>
        <h1 className="text-[50px]">That's essentially my resume. I'm actively building it with Computer Science projects such as this and also a Java-coded adventure game where I made a text-based RPG game with mutliple levels, bosses, and leveling. </h1>
        <h1><br /></h1>
        <Link href={'/signed-in'} className="text-[50px] bg-indigo-700 hover:bg-indigo-500 text-white font-bold py-8 px-30 rounded focus:outline-none focus:shadow-outline" type="submit">
        Back To Overview
        </Link>
            </main>
        )
    }