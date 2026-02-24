import React, { useState } from 'react';

//importing all the MUI needs 
import TextField from  "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

// import Context hook so this page can update the shared header title
import { useUser } from "../context/UserContext";

// Home page component
// This page is structured as a single file since no big need to reuse data elsewhere, pretty static

const Home = () => {

    // data is defined inside the home component because it is only used here
    const events = [
        { date: 'Feb 7:', desc: 'Employee Hack-a-thon' }, 
        { date: 'Mar 7:', desc: 'Food Bank Volunteering' }, 
        { date: 'Apr 4:', desc: 'Company Retreat' }
    ];

    // pull the global setName function from Context
    const { setName } = useUser();

    // local state controls what the user types in the textbox
    const [inputValue, setInputValue] = useState("");

    // when button is clicked, update the shared Context state
    const handleUpdateTitle = () => {
        setName(inputValue.trim());
    };

    return (
        // <main> - primary content of this page.
        <main style={{ padding: "20px" }}>

            {/* CORE VALUE SECTION */}

            <section className="main-containers">
                <h2>Remember to live out our values</h2>
                <ol>
                    <li>Relentless Learning and Growth</li>
                    <li>Creative Problem Solving</li>
                    <li>Curiosity-Driven Exploration</li>
                </ol>
            </section>


            {/* UPCOMING EVENTS SECTION */}
            {/* map() iterates over the events array and creates one <li> */}
            <section className="main-containers">
                <h2>Upcoming Events</h2>
                <ul>
                    {events.map((event, index) => (
                        // key is required so React can efficiently track which list items change during re-renders
                        <li key={index}>
                            {/* Bold only the date */}
                            <strong>{event.date}</strong> {event.desc}
                        </li>
                    ))}
                </ul>
            </section>


            {/* LATEST EVENT SECTION */}

            <section className="main-containers">
                <h2>Latest Event</h2>
                <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Omnis animi laudantium eos atque sed debitis eum deleniti
                    cumque saepe aut voluptatibus.
                </p>

                {/* images displayed side by side using width styling */}
                <img
                    src="https://plus.unsplash.com/premium_photo-1709247069711-068d383b8497?q=80&w=2970&auto=format&fit=crop"
                    style={{ width: "35%", marginRight: "10px" }}
                    alt="Kickball outing"
                />

                <img
                    src="https://plus.unsplash.com/premium_photo-1661429511577-b165fc04718f?q=80&w=2971&auto=format&fit=crop"
                    style={{ width: "35%" }}
                    alt="Happy Hour"
                />
            </section>

            {/* NAME INPUT SECTION */}
            {/* Allows user to update the header title using Context */}

            <section className="main-containers" style={{ marginTop: "40px" }}>
                <h2>What is your Name?</h2>

                {/* box used for layout of input + button to put them together  */}
                <Box sx={{ display: "flex", gap: 2 }}>

                    {/* Controlled MUI TextField */}
                    <TextField
                        label="Enter your name"
                        variant="outlined"
                        fullWidth
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                    />

                    {/* Button updates the global Context state, helps keep the name when we switch tabs too */}
                    <Button
                        variant="contained"
                        onClick={handleUpdateTitle}
                    >
                        Update Header
                    </Button>
                </Box>
            </section>
        </main>
    );
};

export default Home;