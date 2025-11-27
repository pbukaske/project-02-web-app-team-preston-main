"use client";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import "../../../firebase";
import Image from 'next/image'
import Link from "next/link";
import { useState, useEffect } from 'react';



export default function Page() {
    const[info, setInfo] = useState("0");
    const auth = getAuth();
    useEffect(() => {
    onAuthStateChanged(auth, (user) => {
        if(user) {
            const uid = user.uid;
            setInfo(user.email);
        }
        else{ 
            //user is signed in
        }
    })
    },[info, auth]);
    return (
        <main>
        <div>
        <h1 className="text-[50px]">HELLO {info}</h1>
        <h1><br /></h1>
        <h1 className="text-[50px]">This is a project for my CMPS 1600 class </h1>
        <h1><br /></h1>
        <h1 className="text-[50px]">This website is all about me! For starters, my name is Preston Bukaske, I'm a sophomore at Tulane University. I study Homeland Security with a Coordinate Major in Computer Science. </h1>
        </div>
        <img
        src="/images/pictureofme.jpeg"
        />
        <h1 className="text-[50px]">That was a picture of me. But that's not all there is to this website. If you want to see where I'm from, my resume, my interests, these links below will show everything. Click the links below to see everything me! Whether it's my work, my interests, or my origins, everything is here.</h1>
        <h1><br /></h1>
        <Link href={'/resume'} className="text-[50px] bg-indigo-500 hover:bg-indigo-200 text-white font-bold py-8 px-30 rounded focus:outline-none focus:shadow-outline" type="submit">
        My Resume!
        </Link>
        <h1><br /></h1>
        <Link href={'/interests'} className="text-[50px] bg-indigo-600 hover:bg-indigo-400 text-white font-bold py-8 px-30 rounded focus:outline-none focus:shadow-outline" type="submit">
        My Interests!
        </Link>
        <h1><br /></h1>
        <Link href={'/origins'} className="text-[50px] bg-indigo-700 hover:bg-indigo-500 text-white font-bold py-8 px-30 rounded focus:outline-none focus:shadow-outline" type="submit">
        My Origins!
        </Link>
        <h1><br /></h1>
        <h1 className="text-[50px]">So yeah that's me. I hope you guys enjoyed this. </h1>
        </main>

    )
}
