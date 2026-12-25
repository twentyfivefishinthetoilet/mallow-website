/*
            <figure class="gallery_item">
                <img src="./assets/motherboard_diagram.png" alt="">
                <figcaption>the diagram of revision 2, ripped directly from my instagram page</figcaption>
            </figure>

            <figure class="gallery_item">
                <img src="./assets/burgerbeast.jpg" alt="random drawing b">
                <figcaption>sometimes i like to draw random ideas for "MAL-WARE!". this was one of them</figcaption>
            </figure>

            <figure class="gallery_item">
                <img src="./assets/burgerbuggy.jpg" alt="random drawing a">
                <figcaption>...this one wasn't drawn for any reason, i just thought it would be funny</figcaption>
            </figure>

            <figure class="gallery_item">
                <img src="./assets/rev1front.jpg" alt="revision 1 front">
                <figcaption>how the first revision looked. pretty janky, huh? you can tell i used autoroute for this.</figcaption>
            </figure>

            <figure class="gallery_item">
                <img src="./assets/rev2back.jpg" alt="rev2back.jpg">
                <figcaption>look at 'er! ain't she a beaut? ...painting this took a while.</figcaption>
            </figure>

            <figure class="gallery_item">
                <img src="./assets/rev2draft.jpg" alt="rev2draft.jpg">
                <figcaption>a draft of revision 2's motherboard. i saw this guy do industrial sketching on instagram and though "hey, i could do that!" one of my first attempts at it.<br>...the perspective isnt that great</figcaption>
            </figure>

            <figure class="gallery_item">
                <img src="./assets/rev3draft.jpg" alt="rev3draft.jpg">
                <figcaption>a draft of revision 3. there's a cool looking tulip on the side because i named this revision "tulip".</figcaption>
            </figure>
*/

const image_data = [
    {
        path: "./assets/burgerbeast.jpg",
        alt: "random drawing b",

        figcap: `sometimes i like to draw random ideas for "MAL-WARE!". this was one of them`,
        tags: ["drawing", "misc."]
    },
    {
        path: "./assets/burgerbuggy.jpg",
        alt: "random drawing a",

        figcap: `another random drawing for "MAL-WARE!", drawn on the same day as the burger beast one. this is my way of storyboarding... random drawings.`,
        tags: ["drawing", "misc."],
    },
    {
        path: "./assets/rev1front.jpg",
        alt: "rev1front.jpg",

        figcap: "how the first revision looked. pretty janky, huh? you can tell i used autoroute for this",
        tags: ["hardware"],
    },
    {
        path: "./assets/rev2back.jpg",
        alt: "rev2back.jpg",

        figcap: "look at 'er! ain't she a beaut? ...painting this took a while, but it was worth it.",
        tags: ["hardware"]
    },
    {
        path: "./assets/rev2draft.jpg",
        alt: "rev2draft.jpg",

        figcap: `a draft of revision 2's motherboard. i saw this guy do industrial sketching on instagram and though "hey, i could do that!" one of my first attempts at it.<br>...the perspective isnt that great`,
        tags: ["drawing", "hardware"]
    },
    {
        path: "./assets/rev3draft.jpg",
        alt: "rev3draft.jpg",

        figcap: `a draft of revision 3. there's a cool looking tulip on the side because i named this revision "tulip".`,
        tags: ["drawing", "hardware"],
    },
    {
        path: "./assets/rev0.png",
        alt: "rev0.png",

        figcap: `my first ever circuit boards ive designed. the first 2 photos are the front and back of the actual circuit board i ordered.  originally, mallow was going to run off of a raspberry pi zero. there are slots for an ILI9341 display, the pi zero pins, an accelerometer/gyro sensor, and a microphone. in the beginning, i wanted this to be a desktop pet, rather than the game console it's forming into now.`,
        tags: ["hardware"]
    },
    {
        path: "./assets/rev1.png",
        alt: "rev1.png",

        figcap: `the FPC connectors were originally for controllers, though it wasn't meant entirely for games. i described mallow as a "multi-purpose handheld device". i wanted it to be something like a Flipper Zero that could play games. `,
        tags: ["hardware"]
    },
    {
        path: "./assets/rev1_draft.png",
        alt: "rev1_draft.png",

        figcap: `this is a screenshot of my ideas for controllers and cartridges. fun fact, i actually drew this up when i was on vacation at disney world.`,
        tags: ["hardware", "drawing"]
    }
]