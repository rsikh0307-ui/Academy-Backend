import React from "react";
import Navbar from "./Navbar";
import "./PublicPages.css";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="public-page">
        <div className="container">
          <h1 className="page-title">About Al Mustafa Online Academy</h1>

          <p className="page-text">
            Al Mustafa Online Academy is a dedicated Islamic educational
            institution committed to providing authentic and structured Islamic
            knowledge to students around the world through modern online
            platforms.
          </p>

          <p className="page-text">
            Our mission is to make quality Islamic education accessible to every
            household, ensuring correct Quranic recitation, sound Islamic
            understanding, and moral development under the guidance of
            qualified and experienced teachers.
          </p>

          <h2 className="section-title">Our Vision</h2>
          <p className="page-text">
            To become a trusted global online academy that nurtures students
            with authentic Islamic knowledge, discipline, and strong character.
          </p>

          <h2 className="section-title">Our Mission</h2>
          <ul className="bullet-list">
            <li>Provide authentic Quran and Islamic education</li>
            <li>Ensure structured and disciplined learning</li>
            <li>Maintain privacy and security for students</li>
            <li>Build strong teacher-student relationships</li>
            <li>Support parents with transparency and trust</li>
          </ul>

          <h2 className="section-title">Why Choose Us?</h2>
          <ul className="bullet-list">
            <li>Qualified and experienced teachers</li>
            <li>One-to-one and group online classes</li>
            <li>Structured syllabus and progress tracking</li>
            <li>Flexible timings for international students</li>
            <li>Safe, private, and secure learning environment</li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default About;