"use client";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import "../../../firebase";
import Image from 'next/image'
import { useState } from 'react';
import Link from "next/link";


export default function Page() {

        return (
            <main>
        <h1 className="text-[50px]">Welcome to my interests. In this page, I'm going to talk about exactly what the link said - my interests!</h1>
        <h1><br /></h1>
        <h1 className="text-[50px]">I have a lot of non-academic interests that I like to indulge in on my free time. I'm a massive fan of anime. My favorite anime is One Piece.</h1>
        <img
        src="/images/myfavoriteanime.webp"
        />
        <h1 className="text-[50px]">I'm also extremely into Five Nights at Freddy's and its lore. Can't wait for the movie to release this week!</h1>
        <img
        src="/images/myfavoritelore.webp"
        />
        <h1 className="text-[50px]">I really enjoy watching Everybody Hates Chris with my family. I think its such a hilarious and entertaining show, I totally recommend you guys watch it</h1>
        <img
        src="/images/myfavoriteshow.webp"
        />
        <h1 className="text-[50px]">Some of my fondest memories in my early childhood have been on my 3ds. I absolutely love this console.</h1>
        <img
        src="/images/myfavoriteconsole.webp"
        />
        <h1 className="text-[50px]">My favorite ever video game is Pokemon HeartGold. I love pokemon, and this game really stood out to me with the multiple regions to explore and walkability with your Pokemon.</h1>
        <img
        src="/images/myfavoritevideogame.webp"
        />
        <h1 className="text-[50px]">To whoever's reading this, I hope we have something in common. With that being said, those are my main interests.</h1>
        <h1><br /></h1>
        <Link href={'/signed-in'} className="text-[50px] bg-indigo-700 hover:bg-indigo-500 text-white font-bold py-8 px-30 rounded focus:outline-none focus:shadow-outline" type="submit">
        Back To Overview
        </Link>
        </main>
        )
    }