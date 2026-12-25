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
            <video style="width=75%; border-radius: 15px;" width=1088 height=1936 controls><source src="assets/revision2/devlog5.mp4" type="video/mp4">failed to load video</video>
        `,
    },
    {
        id: 8,
        title: "DEVLOG 6: a flop",
        date: "[late august]",
        revision: 2,

        tags: ["hardware"],

        content: `
            **the debug board was... a flop** :frown-wx: 
            <br>
            let's get the bad out of the way first:
            - **the screen won't work and the wires heat up.** i don't know why, i followed the pinout and checked for shorts on the circuit board. only the backlight goes on. i think i might try another raw screen, but plan for another failure and have a slot for a pre-built module. 
            - **no audio.** i followed the schematic of a pre-built module and, when testing, i couldn't figure out why audio wouldn't come out of the speaker. there are no shorts on the amp, all the pins i used to wire it up are valid. maybe it's a programming issue, or everything i just listed into one. all i know is that i might use another pre-built module for the sake of shipping my project in time. the final version will have an embedded screen and amp, im just starting to get on a strict time frame with only a month left of this challenge. 

            okay, those are the failures. im happy to announce that the buttons and gpio expander work fine! i didn't test out the flash memory yet, as well as the micro sd card slot. a few issues with the pin configuration for the controller (image 4), but so far it's working good. 
            <br>
            in short: im going to shoot my shot with another raw screen, but if that doesn't work, im using a pre-built module, as well as the same for the amp. we'll see if the micro sd card works tomorrow when i get the slot in, as well as flash.
            <br>
            im almost finished with the breadboard mallow configuration, it's just the pcb that's driving me nuts.
            <br>
            ps: the esp32 s3 module on the main board is a temp solution. im getting another s3 wroom 1u, the one without the antenna. 
            <br>
            as always, thanks for reading. i hope to come back with good news next devlog

            <video style="width=75%; border-radius: 15px;" width=1088 height=1936 controls><source src="assets/revision2/devlog6a.mp4" type="video/mp4">failed to load video</video>
        `,

        image_paths: ["assets/revision2/devlog6b.webp", "assets/revision2/devlog6c.webp"]
    },
    {
        id: 9,
        title: "DEVLOG 7: \"final\" board",
        date: "[late august]",
        revision: 2,

        tags: ["hardware"],

        content: `
            **the final circuit board** ... for revision 2 (**edit: LIE!!!!**)

            **CHANGES:**
            \+ micro sd card wiring 
            \+ new screen! instead of using the i80 parallel bus, im using a screen in spi mode. there's two fpc connectors: one for the screen, one for touch controls :eyes-hdr: 
            \+ controller layout and wiring 
            \+ new game cartridge

            **OTHER:**
            \+ i made a shell for mallow to show an example of how i want the project to look fully assembled. 
            \+ PCB ART!!!!!! check the slack art channel if you wanna see it
            \+ while i wait for these circuit boards to come in, im going to rewrite my program to suit the pcb wiring rather than the breadboard wiring. 
            \+ i really hope this screen works, because if it doesnt, i dont have a backup plan :face-with-bags-under-eyes:  
            \+ my mallow neocities website is under construction. i forgot i had that on my circuit board. 
        `,

        image_paths: ["assets/revision2/devlog7a.webp", "assets/revision2/devlog7b.webp", "assets/revision2/devlog7c.webp", "assets/revision2/devlog7d.webp"]
    },
    {
        id: 10,
        title: "DEVLOG 8: &lt;no title&gt;",
        date: "[sometime in september]",
        revision: 2,

        tags: ["software"],

        content: `
            while i wait for my circuit boards, im stuck programming and designing the shell for mallow. this is gonna be a short update because it's not much of an update at all, rather a todo list. 
            <br>

            **the first screenshot: my todo list**
            the \`x\` means it's done already, the \`-\` means it's halfway done, and nothing at all means that i have yet to start that. in short, i have to complete some draw functions, lua(?), flash memory, and the sd card (all in the respective order of easy to hard :face-with-bags-under-eyes: ) 
            <br>

            **the second screenshot: ifdefs**
            i got inspiration from the TFT_eSPI UserSetup.h file where you uncomment the settings you want. in this case, im just gonna swap back and forth. ifdef just checks if the macro is defined, so \`BREADBOARD\` or \`PCB\` doesnt hold a value. 
            <br>

            **the third screenshot: new way of handling flash**
            i connected the CS pins to an mcp23017 since CS is just high or low values. little did i know, this would make using spi lines harder than it already is :tearing_up-wx: 

            flash is easy: set the mcp pin to output, add helper functions to drive the CS pin high or low, call it before every spi transaction. 

            sd cards on the other hand are along the same line now that i think about it. i just say it's a pain because i need to do exactly what i did for the flash memory again, except for sd card commands. time to read through more documentation :face-with-bags-under-eyes: 
            <br>

            **other:**
            \+ i think i mentioned this somewhere in my code, but it wouldnt be a shame if the sd card slot doesnt work. i just need it to read from flash memory. i can always flash the game cartridges on my breadboard system.
            \+ i used carbon for my fancy code screenshots (https://carbon.now.sh)
        `,

        image_paths: ["assets/revision2/devlog8a.webp", "assets/revision2/devlog8b.webp", "assets/revision2/devlog8c.webp"]
    },
    {
        id: 11,
        title: "DEVLOG 9: &lt;no title&gt;",
        date: "[early october]",
        revision: 2,

        tags: ["hardware"],

        content: `
            **revision 2.3 update**
            <br>

            well, i mean, it works! the video shows it running a game cartridge, the second image shows it recognizing that there's no cartridge in the slot (i threw that screen together in krita in under a minute). seems like everything is working great until you look at the mess of tape and jumpers on the back.
            <br>

            for some reason, the screen wasnt receiving power, and to this day, i still dont know why. the only way i was able to get it to work was by soldering a wire from the voltage regulator output to the screen's LED_A (anode) pin and the general power pin. 
            <br>

            in the new, and TRULY final circuit board, i tried to make thicker wires. who knows, maybe it was a manufacturing issue, maybe it was some math i dont understand. whatever it was, i hope it works. if it doesnt, i added bare pads for be to easily connect a jumper wire again. 
            <br>

            i also added an fpc slot for the touch controls cable too. 
            <br>

            in the meantime, im going to finish up the programming and prototype a basic game for it in raylib. thanks for reading :nod2: 
        
            <video style="width=75%; border-radius: 15px;" width=1088 height=1936 controls><source src="assets/revision2/devlog9a.mp4" type="video/mp4">failed to load video</video>
        `,

        image_paths: ["assets/revision2/devlog9b.webp", "assets/revision2/devlog9c.webp"]
    },

    {
        id: 12,
        title: "DEVLOG 10: chassis + power pak",
        date: ["mid october"],
        revision: 2, 

        tags: ["hardware"],

        content: `
            **chassis for mallow + POWER PAK (power supply)**
            <br>

            the chassis took a bit more than the 5:30 i logged, but i would rather tank some hours than keep turning on lapse every few runs to the 3d printer. 
            <br>

            back to the model: all of these parts can be disassembled: the controller, the motherboard, and game cartridge. the POWER PAK snaps onto the back. (chose the name POWER PAK because it sounds like something out of the 80s)
            <br>

            all i need are the electronics (that should ship soon :msn-fingers-crossed: ) then i can ship 
        `,

        image_paths: ["assets/revision2/devlog10a.webp", "assets/revision2/devlog10b.webp", "assets/revision2/devlog10c.webp", "assets/revision2/devlog10d.webp"]
    },

    {
        id: 13,
        title: "DEVLOG 11: final rev2 update",
        date: "[late october]",
        revision: 2,

        tags: ["misc.", "hardware"],

        content: `
        **final update before shipping**

        mallow has finally been assembled and tested, and everything i programmed it to do is working fine. it can run different cartridges, all the buttons work fine, and the POWER PAK on the back works... decently. look, it's not the prettiest, but it gets the job done. 
        <br>

        im gonna upload everything to github shortly, throw together a demonstration video, and then i should be ready to ship!

        <video style="width=75%; border-radius: 15px;" width=1088 height=1936 controls><source src="assets/revision2/devlog11a.mp4" type="video/mp4">failed to load video</video>
        `
    },

    {
        id: 14,
        title: "DEVLOG 1: revision 3.0",
        date: "12/25/26",
        revision: 3,

        tags: ["hardware", "misc."],

        content: `
            first off, merry christmas! i realized i never really made an official log explaining how revision 3 is going, and it's a bit hard since im now on my own to do so.
            
            i didn't expect the first board to work (this is my first time working with the rp2354b), but it still stings when you waited all this time and then realized you wired something wrong.
            i didn't pay much attention to the price, since i just got christmas money early, but after blowing nearly 100 bucks on components for one revision, i knew some changes had to be made.

            revision 3.0 has a Raspberry Pi Radio Module 2, some niche rotary encoder, and external flash memory... i don't need those!! i can replace the radio module with an ESP32-C3-MINI-1(?) to
            communicate to the controller over ESP-NOW or BLE (still didn't decide yet, whichever one is easier.) i can probably find a cheaper rotary enocder for the volume knob, and i flat out
            don't need external flash at all, as the rp2354b holds 2mb of flash memory built in. i also chose some cheaper options for the controller gyroscope, amp, small things like that.

            as for the screen... im not sure what im going to do. my best bet is going to be buying them in bulk from the manufacturer. 

            ok, costs and stuff out of the way, i also wired everything wrong. i probably fried the chip, given i couldn't get any power from the 1v1 line and somehow stepped up a 5 volt
            input to 9. seriously, aren't regulators supposed to... regulate it? revision 3.1 will just focus on wiring up the board correctly this time, as well as cutting back on costs and 
            keeping the same quality. 

            ps. in the image, ignore the flux, im a messy solder-er. 
        `,

        image_paths: ["assets/revision3/devlog1.jpg"]
    }
]