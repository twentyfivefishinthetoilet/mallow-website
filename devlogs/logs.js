const devlogs = [
    {
        id: 1,
        title: "funny joke",
        date: "12/18/26 @ 6:15 AM",
        revision: 3,

        tags: ["misc."],

        content: `
            why don't scientists trust atoms?
        `
    },
    {
        id: 2,
        title: "funny joke (pt. 2)",
        date: "12/18/26 @ 6:16 AM",
        revision: 3,

        tags: ["misc."],

        content: `
            because they make up everything
        `
    },

    // real devlogs from stardance start here
    {
        id: 3,
        title: "DEVLOG 1: programming day 1",
        date: "[mid august]",
        revision: 2,

        tags: ["hardware", "software"],

        content: `
            **today i crossed off a little from my roadmap today:**
            <br>
            // TODO:<br>
            // FLASH MEMORY [] - https://www.pjrc.com/teensy/W25Q128FV.pdf<br>
            // ESP_LCD [x]<br>
            // DRAW FUNCTIONS/VISUALS [-]<br>
            // LUA INTEGRATION []<br>
            // BUTTONS [x]<br>

            *~~this is at the top of every main.c file i have on my github page.~~*
            <br><br>
            you can find today's work here on my github page.
            <br><br>
            some things i learned today:

            -   how to make header files. this one was actually kind of fun. i liked
                writing the descriptions for the functions and seeing them show up when i
                hover over the function in vscode. it's a good way of organizing
                different functions. i was originally going to use a struct or something
                to hold all of the functions, like how a class would, but header files
                seemed like the better choice.
            -   how to use pointers. not fun at all, but it had to be done. learned from this video the most:
                https://www.youtube.com/watch?v=2ybLD6_2gKM&t=438s . i used that for my get_button_press function


            those are the major things i learned.
            <br><br>
            tomorrow i plan on using littlefs for the flash memory so i don't need to set raw memory addresses and break stuff.
            <br><br>
            i wrote this kind of program before, so that's why i was able to do this on the faster side. tomorrow will probably be a much slower day since im learning something completely new (littlefs).
            <br><br>
            i really hope stardance allows me to timelapse my drawing process, that would be an easy day off…….👀
            <br><br>
            the first image shows my wiring, the second shows the program actually running. i dont know why i chose that gross color, let's just pretend i did yellow for a star for stardance
        `,

        image_paths: ["assets/revision2/devlog1.webp"]
    },
    {
        id: 4,
        title: "DEVLOG 2: &lt;no title&gt;",
        date: "[mid august]",
        revision: 2,

        tags: ["hardware", "software"],

        content: `
        **there's gonna be two parts of this devlog: the hardware and software.**
        <br><br>
        regarding the software, i just ran the draw_rect_filled function from my draw_functions.h header that i worked on yesterday and alternated the colors (see the gif)
        <br><br>
        hardware is where everything started to fall apart. the good news is that the esp32 s3 works fine: no shorts, no errors when plugging it in. the main issues are the screen and the speaker.
        <br><br>
        the screen is a cheap one i got off of aliexpress. it had an unusual pinout, or at least not the standard miso, mosi, etc that im used to. for anyone curious, it's an i80 parallel spi interface. the pinout can be found here
        <br><br>
        for the audio module, i already know that's not gonna work. it was only during my debugging session last night that i realized this: GPIO37 is reserved for PSRAM, and i connected my audio module to pins GPIO35-39.
        <br><br>
        what this means for future revisions: revision 2.2 is going to be a debugging board. there's going to be a through hole for every component's pins so i can cut traces and wire to another gpio/pin if i wanted to. that's what i did with mallow rev 1.4.
        <br><br>
        im going to start mallow revision 2.2 tonight!
        <br><br>
        edit: the gif didnt work, just take my word for it 😭
        `,

        image_paths: ["assets/revision2/devlog2a.webp", "assets/revision2/devlog2b.webp"]
    },
    {
        id: 5,
        title: "DEVLOG 3: &lt;no title&gt;",
        date: "[mid august]",
        revision: 2,

        tags: ["software"],

        content: `
            **programming update**: implemented most of the flash memory into my program, as well as some (SOME) lua.
            <br><br>
            flash memory took the longest. reading through documentation is boring but informative. i got a better understanding of how SPI works, and if not that, how the chip itself works. they have these diagrams of the MISO, MOSI, CS, and SCK lines which shows how data gets transferred. i attached a picture of one of those diagrams below.
            <br><br>
            regarding lua: it didn't take that long because i've experimented with it before in mallow revision 1.4. lua is interesting since, using the lua VM in C at least, it's stack-based, using pop and push functions. it reminds me of the time i tried learning assembly.
            <br><br>
            i need to try to push an actual file so i dont need to write down files like this…
            <br><br>
            // i'll probably need to store the length of the script somewhere.<br>
            // a script struct is probably going to be used for organization <br>
            const char *script = "local counter = 0\n"<br>
                                "function update() end\n"<br>
                                "function render()\n"<br>
                                "if counter >= 0.5 then\n"<br>
                                "draw_rect_filled(5, 5, 310, 230, 0xf81f)\n"<br>
                                "display_fb()\n"<br>
                                "counter = 0\n"<br>
                                "end\n"<br>
                                "counter = counter + delta_time\n"<br>
                                "end\n";
            <br><br>
            …it works for now, but it's gonna get messy if i were to push an actual game file. i need to also figure out how to push image data to flash.
            <br><br>
            here's an example of popping stuff in lua (from my program on 8/19/26:
            <br><br>
                // get and call update<br>
                lua_getglobal(L, "update");<br>
                if (lua_isfunction(L, -1)){<br>
                if (lua_pcall(L, 0, 0, 0) != LUA_OK){<br>
                    printf("ERR CALLING UPDATE: %s\n", lua_tostring(L, -1));<br>
                    lua_pop(L, 1);<br>
                }<br>
                }<br>
                else {<br>
                lua_pop(L, 1);<br>
                }
            <br><br>
            when you get the function, it pushes it to the top of the stack. then it checks if what you got was a function, as well as actually calling the code inside the function. if something goes wrong, it print’s the error. either way, it pops the function from the stack since we dont need it any more for that while loop cycle. this is the same process for render.
            <br><br>
            if anyone actually decided to read through all of this, tell me about your own project. idk if im yapping into the void or not.
            <br><br>
            i cant wait for my pcbs to come in, programming gets boring sometimes 🥹
        `,

        image_paths: ["assets/revision2/devlog3.webp"]
    },
    {
        id: 6,
        title: "DEVLOG 4: &lt;no title&gt;",
        date: "8/23/26",
        revision: 2,

        tags: ["software"],

        content: `
        **programming update (8/23/26)**: added a workflow closer to mallow revision 1.4's
        <br><br>
        i added an sd card slot to the flash spi line for uploading lua files easier. before, it was just a small const char* script = "print(\"hi\")"; expression. it works, but it gets messy for long scripts. now, a main.lua file can be stored on the sd card and flashed to memory with ease.
        <br><br>
        rant about the sd card and sending lua files to flash
        <br><br>
        one thing that's cool about the sd card system is that once it's mounted, you can use plain old fopen expressions like you would on a computer. to load the lua file onto flash memory, i used fseek to get the length of the file. i then used that length to malloc that file size + 1 byte for the string null terminator. then it sends the fseek pointer back to the start of the file, iterates through each character, and loads that into a buffer. the buffer is sent to flash with my flash_write_script function from last time (just check my github page. you'll see it at programs/08_23_26.)
        <br><br>
        something that is worth mentioning that i forgot about is that multiple devices can have the same spi line, just different CS pins. there's 3 hosts for the esp32 s3: SPI1_HOST for internal ram and SPI2/SPI3_HOST for external devices.
        <br><br>
        another thing i love about this sd card is that i can just easily edit the main.lua file on the sd card and pop it back into the card slot. it's way easier than reflashing the esp32 s3 just to get a new rectangle on the screen.
        <br><br>
        tomorrow im gonna work on trying to make a makeshift file system for loading up image files into flash and displaying them on screen via lua.,
        `,
        image_paths: ["assets/revision2/devlog4a.webp", "assets/revision2/devlog4b.webp"]
    },
    {
        id: 7,
        title: "DEVLOG 5: &lt;no title&gt;",
        date: "[late august]",
        revision: 2,

        tags: ["software"],

        content: `
            **a little bit of this, a little bit of that: yet another programming update (except i locked in today)**
            <br><br>
            today was a long day. after almost 4 hours, i finally got images working. a quick way to describe what i did was making a little file system to work with. i also quickly added a few lines of code that checks if a flash_update.txt file exists before flashing the program. if it doesn’t, it’ll just read from the cartridge. this is so it doesn’t wear out the flash chip and so i dont have to wait 3 minutes for it to load.
            <br><br>
            hopefully by the next time i upload another devlog, i'll have audio and images working better. right now, i need to go into the esp-idf code and tell the code what files to flash (instead of it flashing everything inside of the images directory automatically). loading audio into flash memory will probably be interesting, i never even thought about it before.
            <br><br>
            i attached a video of carbuncle from puyo puyo dancing. the raw binary files of the frames are on my github if, for some odd reason, anyone wants them.
            <br><br>
            <video style="width=75%" width=1088 height=1936 controls><source src="assets/devlog5.mp4" type="video/mp4">failed to load video</video>
        `,
    },
]