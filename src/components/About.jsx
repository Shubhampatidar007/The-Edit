import React from 'react';
import { useState } from 'react';
function About() {
  const [toggle, settoggle] = useState({
    backgroundColor: "white",
    color: "black",
    border: "2px solid black"
  });
  const Modefun = () => {
    if (toggle.color == "black") {
      settoggle({
        backgroundColor: "black",
        color: "white",
        border: "2px solid black"
      })
    } else {
      settoggle({
        backgroundColor: "white",
        color: "black",
        border: "2px solid black"
      })
    }
  }

  return (
    <div>
      <div className="container my-5" style={toggle}>
        <main className="px-3 my-5">
          <h1>The Edit...</h1>
          <p className="lead">
            The Edit is a fast and user-friendly online text utility tool
            designed to make writing easier and smarter. Whether you're a
            student, writer, or casual user, you can instantly analyze and
            transform your text with powerful features such as word counter,
            character counter, sentence counter, uppercase & lowercase
            conversion, title case formatting, and more. Simply paste your text
            and with one click, you can convert text to lowercase or uppercase,
            capitalize each word, remove extra spaces, or copy your cleaned text
            back. No login. No distractions. Just a clean, efficient tool built
            to save time and improve productivity.
          </p>
          <p className="lead">
            <a
              href="#"
              className="btn btn-lg btn-light fw-bold border-white bg-white"
            >
              Learn more
            </a>
          </p>
        </main>
      </div>
      <div className="buttons container">
        <input
          type="button"
          className="btn btn-primary mx-2"
          onClick={Modefun}
          value="Enable Dark Mode"
        />
      </div>
    </div>
  );
}

export default About;
